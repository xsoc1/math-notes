import {note_tone} from "./reading.js";

// One column per dependency level, not per search result. A cycle in the
// union of simple paths has no topological ordering: in that case keep
// occurrences at different depths separate, with the two endpoints shared.
export function route_bundle(rows)
{
	const after=new Map(),degree=new Map(),rank=new Map();
	for(const row of rows) for(const p of row)
	{
		after.set(p,new Set());
		degree.set(p,0);
		rank.set(p,0);
	}
	for(const row of rows) for(let i=1;i<row.length;i++)
	{
		const a=row[i-1],b=row[i];
		if(after.get(a).has(b)) continue;
		after.get(a).add(b);
		degree.set(b,degree.get(b)+1);
	}
	const queue=[rows[0][0]];
	for(const p of queue) for(const q of after.get(p))
	{
		rank.set(q,Math.max(rank.get(q),rank.get(p)+1));
		degree.set(q,degree.get(q)-1);
		if(!degree.get(q)) queue.push(q);
	}
	const cyclic=queue.length!==after.size;
	const last=cyclic?Math.max(...rows.map(row=>row.length))-1:rank.get(rows[0].at(-1));
	const levels=Array.from({length:last+1},()=>new Map()),edges=[];
	const paths=rows.map(row=>row.map((p,i)=>
	{
		const level=cyclic?(i===row.length-1?last:i):rank.get(p);
		const layer=levels[level];
		if(!layer.has(p)) layer.set(p,{...p,level,parents:new Set(),children:new Set()});
		return layer.get(p);
	}));
	for(const path of paths) for(let i=1;i<path.length;i++)
	{
		const p=path[i-1],q=path[i];
		if(q.parents.has(p)) continue;
		q.parents.add(p);
		p.children.add(q);
		edges.push([p,q]);
	}
	const layers=levels.map(layer=>[...layer.values()]);
	// A page has at most ten paths. Swap adjacent notes only if this
	// removes more crossings than it creates on the two neighboring levels.
	function crossings(a,b)
	{
		let n=0;
		for(const side of ["parents","children"])
			for(const u of a[side]) for(const v of b[side])
				if(u.level===v.level && Math.abs(u.level-a.level)===1 && u.slot>v.slot) n++;
		return n;
	}
	for(const layer of layers) layer.forEach((p,i)=>p.slot=i);
	for(let pass=0;pass<6;pass++)
	{
		let changed=false;
		for(const layer of layers) for(let i=1;i<layer.length;i++)
		{
			const a=layer[i-1],b=layer[i];
			if(crossings(a,b)<=crossings(b,a)) continue;
			layer[i-1]=b;layer[i]=a;b.slot=i-1;a.slot=i;
			changed=true;
		}
		if(!changed) break;
	}
	for(const layer of layers) layer.forEach(p=>p.slot=(p.slot+.5)/layer.length);
	return {nodes:layers.flat(),layers,edges,paths,cyclic};
}

export function arrange_bundle(bundle,width,height,direction)
{
	const vertical=width<600 && height>width*.53;
	const along=vertical?height:width,across=vertical?width:height;
	const pad=vertical?Math.min(37,height*.13):Math.min(105,width*.15);
	const gap=Math.min(vertical?205:290,(along-pad*2)/(bundle.layers.length-1));
	const span=Math.max(40,across-(vertical?12:50));
	const reverse=direction==="in";
	for(const p of bundle.nodes)
	{
		const layer=(p.level-(bundle.layers.length-1)/2)*gap*(reverse?-1:1);
		const row=bundle.layers[p.level],step=Math.min(span/row.length,vertical?206:112);
		const side=(p.slot-.5)*row.length*step;
		p.u=vertical?side:layer;
		p.v=vertical?layer:side;
		p.room=vertical?step:Math.min(gap,along-2*Math.abs(layer)+9);
		p.tall=vertical?gap:step;
	}
	bundle.vertical=vertical;
}

function shorten(ctx,title,room)
{
	if(ctx.measureText(title).width<=room) return title;
	let lo=0,hi=title.length;
	while(lo+1<hi)
	{
		const mid=(lo+hi)>>1;
		if(ctx.measureText(title.slice(0,mid)+"…").width<=room) lo=mid;
		else hi=mid;
	}
	return title.slice(0,lo)+"…";
}

// Keep skipped levels clear of the intermediate notes, including a direct
// citation alongside an indirect route through a lemma.
export function draw_bundle(ctx,bundle,hover,row,zoom,direction,color,labels,lit_wire)
{
	const {width,height}=ctx.canvas;
	const view=ctx.getTransform(),w=width/view.a,h=height/view.d;
	const small=w<500,vertical=bundle.vertical,accent=color("accent");
	const muted=color("map-near")||color("muted");
	const paths=row?[row]:hover?bundle.paths.filter(r=>r.includes(hover)):null;
	const active=paths && new Set(paths.flat());
	const [first,last]=[bundle.nodes[0],bundle.nodes.at(-1)];
	ctx.font="500 "+(small?12:13)+"px system-ui, sans-serif";
	ctx.textAlign="center";
	for(const p of bundle.nodes)
	{
		const end=p===first || p===last;
		const room=Math.min(200,p.room*zoom-(vertical?6:19),w-16);
		const label=room>=42 && p.tall*zoom>=(vertical?42:30);
		p.caption=label?shorten(ctx,p.n.title,room-23):"";
		p.r=end?7:4.5;
		p.rx=label?ctx.measureText(p.caption).width/2+12:p.r;
		p.ry=label?14:p.r;
	}
	function port(p,q,neighbors)
	{
		if(neighbors.size<2) return 0;
		const side=vertical?"sx":"sy";
		const points=[...neighbors].sort((a,b)=>a[side]-b[side]);
		return (points.indexOf(q)/(points.length-1)-.5)*Math.min((vertical?p.rx:p.ry)*1.28,10*(points.length-1));
	}
	let offset=0;
	for(const edge of bundle.edges)
	{
		const [a,b]=edge;
		const lit=lit_wire?edge===lit_wire:!paths || paths.some(r=>r[r.indexOf(b)-1]===a);
		ctx.globalAlpha=lit?1:.67;
		ctx.strokeStyle=ctx.fillStyle=lit?accent:muted;
		ctx.lineWidth=lit?1.9:1.2;
		const skip=b.level-a.level>1;
		const start=direction==="in"?b:a,end=start===a?b:a;
		// The first and last segments follow the layer axis at each pill.
		const head=port(end,start,end===a?a.children:b.parents);
		const tail=port(start,end,start===a?a.children:b.parents);
		const x=start.sx+(vertical?tail:start.rx+2),y=start.sy+(vertical?start.ry+2:tail);
		const u=end.sx+(vertical?head:-end.rx-3),v=end.sy+(vertical?-end.ry-3:head);
		const curve=edge.curve=new Path2D();
		if(skip)
		{
			const side=offset++%2?1:-1;
			const lane=side*(Math.min(vertical?w:h,310)*.32+Math.floor((offset-1)/2)*15);
			const mid=bundle.layers.slice(a.level+1,b.level).flat();
			const limit=side>0?Math.max:Math.min;
			const edge=limit(...mid.map(p=>vertical?p.sx+side*p.rx:p.sy+side*p.ry));
			const midline=vertical?w/2:h/2;
			const arc=Math.max(8,Math.min(midline*2-8,limit(edge+side*16,midline+lane)));
			const d=vertical?(v-y)*.22:(u-x)*.22;
			curve.moveTo(x,y);
			if(vertical)
			{
				curve.bezierCurveTo(x,y+d,arc,y,arc,y+d);
				curve.lineTo(arc,v-d);
				curve.bezierCurveTo(arc,v,u,v-d,u,v);
			}
			else
			{
				curve.bezierCurveTo(x+d,y,x,arc,x+d,arc);
				curve.lineTo(u-d,arc);
				curve.bezierCurveTo(u,arc,u-d,v,u,v);
			}
		}
		else
		{
			curve.moveTo(x,y);
			if(vertical) curve.bezierCurveTo(x,(y+v)/2,u,(y+v)/2,u,v);
			else curve.bezierCurveTo((x+u)/2,y,(x+u)/2,v,u,v);
		}
		ctx.stroke(curve);
		if(direction==="both") continue;
		ctx.beginPath();ctx.moveTo(u,v);
		if(vertical) {ctx.lineTo(u-3.7,v-7);ctx.lineTo(u+3.7,v-7);}
		else {ctx.lineTo(u-7,v-3.7);ctx.lineTo(u-7,v+3.7);}
		ctx.closePath();ctx.fill();
	}
	for(const p of bundle.nodes)
	{
		const {sx:x,sy:y,rx,ry}=p;
		if(x+rx<0 || x-rx>w || y+ry<0 || y-ry>h) continue;
		const source=direction==="in"?last:first,target=source===first?last:first;
		const solid=p===target,outline=p===source||p===hover;
		ctx.globalAlpha=active && !active.has(p) ? .67 : 1;
		const tone=color(note_tone(p.n));
		ctx.beginPath();ctx.roundRect(x-rx,y-ry,2*rx,2*ry,ry);
		ctx.fillStyle=solid?accent:p.caption?color("panel"):tone;ctx.fill();
		ctx.strokeStyle=outline||solid?accent:color("wire");
		ctx.lineWidth=outline?1.8:1;ctx.stroke();
		if(!p.caption) continue;
		ctx.fillStyle=solid?color("bg"):tone;
		ctx.beginPath();ctx.arc(x-rx+9,y,3.4,0,2*Math.PI);ctx.fill();
		ctx.fillStyle=solid?color("bg"):color("ink");
		ctx.fillText(p.caption,x+5,y+4);
		labels.push({p,x,y:y+4,w:rx*2,half:ry});
	}
	ctx.globalAlpha=1;
}

// Blend each palette into the panel once, not at every crossing. Opaque
// strokes keep the same ceiling even where different batches overlap.
export function map_lines(color,count,zoom,ratio=1,dim=0)
{
	const near=color("map-near");
	if(!near) return null;
	// A large overview reaches the mid tone at 3.5x, then the same ink
	// as a small neighborhood at 8x. Never scale the line with the map.
	const far=count>240?Math.max(0,Math.min(1,(3.5-zoom)/2.5)):0;
	const close=count<150?1:Math.max(0,Math.min(1,(zoom-3.5)/4.5));
	const strength=(1-.33*dim)*Math.min(1,.55+.45*zoom);
	const panel=color("panel"),mid=color("map-mid"),end=far?color("map-far"):near;
	const channel=(hex,i)=>parseInt(hex.slice(i,i+2),16);
	const rgb=[1,3,5].map(i=>
	{
		const base=channel(panel,i),m=channel(mid,i);
		const wire=m+(channel(end,i)-m)*(far+close);
		return Math.round(base+strength*(wire-base));
	});
	const thin=Math.max(.6,.84/ratio);
	const middle=Number(color("map-width"))||.9;
	const width=middle+(thin-middle)*far+((Number(color("map-local"))||1.17)-middle)*close;
	return {stroke:"rgb("+rgb.join(",")+")",width};
}

// A bounded, low-cost world tile for live gestures. Keep the display canvas
// at full device resolution; redraw vectors and labels as soon as input rests.
export function motion_tile(cache,points,edges,width,height,zoom,ox,oy,color,center,ratio)
{
	const k=zoom/(cache?.zoom||1);
	const dx=cache?ox-cache.x*k:0,dy=cache?oy-cache.y*k:0;
	if(cache && k<1.75 && dx<=0 && dy<=0 && dx+cache.bitmap.width*k>=width && dy+cache.bitmap.height*k>=height)
		return {...cache,k,dx,dy};
	const bitmap=cache?.bitmap||document.createElement("canvas");
	bitmap.width=Math.ceil(width*1.6);bitmap.height=Math.ceil(height*1.6);
	const x=ox+width*.3,y=oy+height*.3,ctx=bitmap.getContext("2d");
	ctx.translate(width*.3,height*.3);
	const lines=map_lines(color,points.length,zoom,ratio);
	ctx.strokeStyle=lines?.stroke||color("wire");
	ctx.lineWidth=lines?.width??.8;
	ctx.globalAlpha=lines?1:.5;
	ctx.beginPath();
	let n=0;
	for(const [p,q] of edges)
	{
		if(outside(p,q,-width*.3,-height*.3,width*1.3,height*1.3)) continue;
		ctx.moveTo(p.sx,p.sy);ctx.lineTo(q.sx,q.sy);
		if(++n%192===0) {ctx.stroke();ctx.beginPath();}
	}
	ctx.stroke();ctx.globalAlpha=1;
	for(const key of ["other","blue","gold"])
	{
		ctx.fillStyle=color(key);ctx.beginPath();
		for(const p of points) if(p.tone===key)
		{
			ctx.moveTo(p.sx+p.r,p.sy);ctx.arc(p.sx,p.sy,p.r,0,Math.PI*2);
		}
		ctx.fill();
	}
	if(center)
	{
		ctx.fillStyle=color("accent");ctx.beginPath();
		ctx.arc(center.sx,center.sy,center.r+3,0,Math.PI*2);ctx.fill();
	}
	return {bitmap,zoom,x,y,dx:ox-x,dy:oy-y,k:1};
}

export function outside(a,b,left,top,right,bottom)
{
	return a.sx<left&&b.sx<left || a.sy<top&&b.sy<top ||
		a.sx>right&&b.sx>right || a.sy>bottom&&b.sy>bottom;
}

// Place the most important labels first. A nearby arrow costs more than a
// wire; never cover another label or the graph controls.
export function label_position(p,w,above,screen,labels,marks,priority,preferred)
{
	const {width,height,reserved,wires}=screen;
	const half=w/2,dy=p.r+16,dx=p.r+half+7;
	const x=Math.min(width-half-5,Math.max(half+5,p.sx));
	const candidates=[[x,p.sy-dy],[x,p.sy+dy]];
	if(!above) candidates.reverse();
	candidates.push([p.sx+dx,p.sy],[p.sx-dx,p.sy]);
	if(preferred) candidates.unshift([preferred.x,preferred.y-4]);
	let best,cost=Infinity;
	for(const [u,v] of candidates)
	{
		if(u<half+3 || u>width-half-3 || v<12 || v>height-13) continue;
		if(reserved.some(r=>u+half>r.left && u-half<r.right && v+13>r.top && v-13<r.bottom)) continue;
		if(labels.some(b=>Math.abs(u-b.x)<half+b.w/2+4 && Math.abs(v-b.y+4)<25)) continue;
		let hits=0;
		for(const m of marks)
		{
			if(Math.abs(u-m.x)<half+m.r && Math.abs(v-m.y)<11+m.r) hits+=1000;
			if(hits>=cost) break;
		}
		if(hits>=cost) continue;
		if(wires) for(const [a,b] of wires)
		{
			if(outside(a,b,u-half,v-11,u+half,v+11)) continue;
			const dx=b.sx-a.sx,dy=b.sy-a.sy;
			if(Math.abs(dy*(u-a.sx)-dx*(v-a.sy))<=half*Math.abs(dy)+11*Math.abs(dx)) hits++;
		}
		if(hits<cost)
		{
			best={p,x:u,y:v+4,w,half:11};cost=hits;
			if(!cost) break;
		}
	}
	if(!priority && cost>=1000) return;
	return best;
}
