import {ease,mix,phase} from "./map-motion.js";

// links are references into model.links, not index positions in a filtered list.
// Keep common links in a single stroke, even when retargeting a moving scene.
function split_lines(from,to)
{
	const next=to[0],unused=new Set(next?.segments);
	const groups=[];
	function add(segments,a,b)
	{
		if(segments.length) groups.push({segments,width:a.width,opacity:a.opacity,
			fromWidth:a.width,toWidth:b.width,fromAlpha:a.opacity,toAlpha:b.opacity});
	}
	for(const batch of from)
	{
		const same=[],gone=[];
		for(const link of batch.segments) (unused.delete(link)?same:gone).push(link);
		add(same,batch,next);
		add(gone,batch,{opacity:0,width:batch.width});
	}
	if(unused.size) add([...unused],{opacity:0,width:next.width},next);
	return groups;
}

function caption_track(a,b)
{
	const old=a||b,next=b||a;
	const {obj,text}=old.content;
	const follows=a&&b&&Math.hypot(a.x-b.x,a.y-b.y)<(obj.type==="note"?105:210)
		&&text.length===b.content.text.length&&text.every((s,i)=>s.text===b.content.text[i].text);
	const label={...old};
	return {a,b,old,next,follows,label};
}

function caption(track,from,to,frame,t,move)
{
	const {label,a,b,old,next,follows}=track;
	if(follows)
	{
		label.content=move<.5?a.content:b.content;
		label.x=mix(a.x,b.x,move);
		label.y=mix(a.y,b.y,move);
		label.opacity=mix(a.opacity,b.opacity,move);
		return;
	}
	// A long journey with two different labels is unreadable. Keep a
	// single inscription, anchored to its own moving point at either end.
	const start=t<.4,source=start?old:next;
	label.content=source.content;
	label.opacity=start?(a?.opacity||0)*(1-phase(t,0,.29)):(b?.opacity||0)*phase(t,.48,.96);
	const {id,type}=source.content.obj;
	const at=f=>type==="note"?f.positions[id]:type==="unit"?f.mist[id]:null;
	const p=at(frame),q=at(start?from:to);
	label.x=source.x+(p?p.x-q.x:0);
	label.y=source.y+(p?p.y-q.y:0)+(p?0:start?-4*move:8*(1-move));
}

function ray_track(a,b)
{
	const old=a||{...b,opacity:0,emphasis:0,tip:0},next=b||{...a,opacity:0,emphasis:0,tip:0};
	return {a:old,b:next,line:{...old}};
}

// Input and output live in CSS pixels. A new transition can start from any
// sample, including a half-finished filter change. Only the current sample
// is mutable; the two end frames are also the exact hit-test geometries.
export function star_transition(from,to,ids,trace=false)
{
	const positions=from.positions.map(p=>({...p}));
	const mist=from.mist.map(p=>({...p})),lines=split_lines(from.lines,to.lines);
	const rays=new Map(),labels=new Map(),paths=[],captions=[];
	for(const key of new Set([...from.rays.keys(),...to.rays.keys()]))
	{
		const track=ray_track(from.rays.get(key),to.rays.get(key));
		paths.push(track);rays.set(key,track.line);
	}
	for(const key of new Set([...from.labels.keys(),...to.labels.keys()]))
	{
		const track=caption_track(from.labels.get(key),to.labels.get(key));
		captions.push(track);labels.set(key,track.label);
	}
	const camera={...from.camera};
	const frame={positions,mist,lines,rays,labels,camera};
	return t=>
	{
		if(t<=0) return from;
		if(t>=1) return to;
		const k=ease(t),enter=phase(t,.12,.85),exit=phase(t,0,.42);
		const start=from.camera,end=to.camera;
		camera.z=mix(start.z,end.z,k);
		camera.x=mix(start.x*start.z,end.x*end.z,k)/camera.z;
		camera.y=mix(start.y*start.z,end.y*end.z,k)/camera.z;
		for(const id of ids)
		{
			const a=from.positions[id],b=to.positions[id],p=positions[id];
			p.x=mix(a.x,b.x,k);p.y=mix(a.y,b.y,k);
			p.r=mix(a.r,b.r,k);p.opacity=mix(a.opacity,b.opacity,k);
			p.glow=mix(a.glow,b.glow,k);p.halo=mix(a.halo,b.halo,k);
			p.ring=mix(a.ring,b.ring,k);p.symbol=mix(a.symbol,b.symbol,k);
		}
		for(let i=0;i<mist.length;i++)
		{
			const a=from.mist[i],b=to.mist[i],p=mist[i];
			p.x=mix(a.x,b.x,k);p.y=mix(a.y,b.y,k);
			p.r=mix(a.r,b.r,k);p.opacity=mix(a.opacity,b.opacity,k);
			p.orbit=mix(a.orbit,b.orbit,b.orbit?enter:exit);
		}
		for(const batch of lines)
		{
			const {fromAlpha,toAlpha}=batch;
			batch.opacity=mix(fromAlpha,toAlpha,!toAlpha?exit:!fromAlpha?enter:k);
			batch.width=mix(batch.fromWidth,batch.toWidth,k);
		}
		for(const {a,b,line} of paths)
		{
			const f=!b.opacity?exit:!a.opacity?enter:k;
			line.ux=mix(a.ux,b.ux,k);line.uy=mix(a.uy,b.uy,k);
			line.vx=mix(a.vx,b.vx,k);line.vy=mix(a.vy,b.vy,k);
			line.opacity=mix(a.opacity,b.opacity,f);line.strength=mix(a.strength,b.strength,k);
			line.emphasis=mix(a.emphasis,b.emphasis,f);
			line.at=mix(a.at,b.at,k);line.tip=mix(a.tip,b.tip,f);
			line.color=k<.5?a.color:b.color;line.toColor=k<.5?a.toColor:b.toColor;
			line.flow=trace&&b.emphasis&&b.tip&&a.emphasis<.9?phase(t,.14,.99):0;
		}
		for(const track of captions) caption(track,from,to,frame,t,k);
		return frame;
	};
}
