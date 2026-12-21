import {banks,edge_key} from "./star-model.js";

const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const turn=Math.PI*2;
const center=(x,y)=>({x,y});

// Place the cited and citing notes on facing arcs, ordered by real neighbors.
function pair_view(view,points,width,top,height)
{
	const sides=banks(view.rows),compact=width<620;
	const head=compact?39:50;
	const distance=[];
	for(const [s,ids] of sides.entries())
	{
		const h=height-head-14;
		const step=Math.min(h/ids.length,height*(ids.length===2?.48:.315));
		distance.push(step);
		for(const [i,id] of ids.entries())
		{
			const y=top+head+7+h/2+(i-(ids.length-1)/2)*step;
			const t=(i+.5)/ids.length;
			const x=compact?.37:.287+.056*(1-(2*t-1)**2)+.013*Math.sin((i+2*s)*1.735);
			points[id]=center(width*(s?1-x:x),y);
		}
	}
	return {sides,distance};
}

// Each spoke is a real input. A local intermediate sits between its own
// outside sources and the target. Multiple branches may share a source.
function junction_view(view,points,w,top,h)
{
	const {id,rows}=view.meeting;
	const direct=new Set(),upstream=new Map(),neighbors=new Map();
	for(const [a,b] of rows)
	{
		if(b===id) direct.add(a);
		else
		{
			if(!upstream.has(b)) upstream.set(b,[]);
			upstream.get(b).push(a);
			if(!neighbors.has(a)) neighbors.set(a,[]);
			neighbors.get(a).push(b);
		}
	}
	const leaves=[...new Set([...direct,...neighbors.keys()])].filter(i=>!upstream.has(i));
	const angle=i=>Math.atan2((points[i].y-top)/h-.5,points[i].x/w-.5);
	const order=i=>neighbors.has(i)?angle(neighbors.get(i)[0]):angle(i);
	leaves.sort((a,b)=>order(a)-order(b)||angle(a)-angle(b));
	const step=turn/leaves.length;
	const residual=leaves.map((i,j)=>angle(i)-step*j);
	const offset=Math.atan2(residual.reduce((s,a)=>s+Math.sin(a),0),residual.reduce((s,a)=>s+Math.cos(a),0));
	function project(t,r)
	{
		return center(w*(.5+r*Math.cos(t)),top+h*(.5+r*Math.sin(t)));
	}
	points[id]=project(0,0);
	const angles=new Map();
	for(const [j,i] of leaves.entries())
	{
		const t=offset+step*j;
		angles.set(i,t);
		points[i]=project(t,neighbors.has(i)?.39:.35);
	}
	const taken=[];
	for(const [i,links] of upstream)
	{
		const a=links.map(k=>angles.get(k));
		let t=Math.atan2(a.reduce((s,t)=>s+Math.sin(t),0),a.reduce((s,t)=>s+Math.cos(t),0));
		const gap=Math.min(.78,turn/(upstream.size+1));
		for(let j=0;j<upstream.size*2&&taken.some(b=>Math.cos(b-t)>Math.cos(gap));j++) t+=gap;
		taken.push(t);
		points[i]=project(t,.195);
	}
}

function chapter_view(model,view,points,w,top,h)
{
	const {nodes,units}=model,unit=units[view.chapter],compact=w<590;
	const ids=unit.ids.slice().sort((a,b)=>nodes[b].near.size-nodes[a].near.size);
	const targets=new Set(ids);
	for(const [i,id] of ids.entries())
	{
		const t=i*Math.PI*(3-Math.sqrt(5)),r=Math.sqrt((i+.35)/ids.length);
		const x=.5+r*Math.cos(t)*(compact?.41:.281);
		const y=.5+r*Math.sin(t)*(compact?.24:.393);
		points[id]=center(w*x,top+h*y);
	}
	const rows=[[],[]];
	for(const id of view.endpoints)
	{
		if(targets.has(id)) continue;
		const neighbors=[...nodes[id].near].filter(i=>targets.has(i));
		const mean=k=>neighbors.reduce((s,i)=>s+points[i][k],0)/neighbors.length;
		const side=compact?mean("y")>top+h/2:mean("x")>w/2;
		rows[Number(side)].push({id,order:mean(compact?"x":"y")});
	}
	for(const [k,row] of rows.entries())
	{
		row.sort((a,b)=>a.order-b.order);
		const step=Math.min(.28,.9/row.length);
		for(const [j,{id}] of row.entries())
		{
			const t=.5+(j-(row.length-1)/2)*step,side=k?.905:.095;
			points[id]=compact?center(w*t,top+h*side):center(w*side,top+h*t);
		}
	}
}

// One coordinate per note in every view. The extra coordinates are for
// entering/leaving points, not decorations or hit targets in a filtered view.
export function star_scene(model,layouts,view,w,h,top,bottom)
{
	const {ids,nodes,units}=model,{home,peer,chapter,meeting}=view;
	const chart=layouts.focus[home]||layouts.sky;
	const inner=Math.max(50,h-top-bottom),compact=w<640&&h>w;
	const rotate=inner>w*1.14;
	const gutter=home<0?Math.min(28,inner*.08):0;
	const project=([x,y],title=false)=>
	{
		const u=rotate?1-y/960:x/2000,v=rotate?x/2000:y/960;
		const inset=title?0:gutter;
		return center(13+(w-26)*u,top+inset+(inner-2*inset)*v);
	};
	const points=[];
	for(const [id,x,y] of layouts.sky.points) points[id]=project([x,y]);
	if(home>=0) for(const [id,x,y] of chart.points) points[id]=project([x,y]);
	const anchors=chart.anchors.map(([x,y])=>project([x*2000,y*960],true));
	let pair;
	if(meeting) junction_view(view,points,w,top,inner);
	else if(peer>=0&&view.rows.length) pair=pair_view(view,points,w,top,inner);
	else if(chapter>=0) chapter_view(model,view,points,w,top,inner);
	const pins=new Set((meeting?meeting.rows:view.rows).flat());
	if(chapter>=0&&!pair) for(const i of units[chapter].ids) pins.add(i);
	if(view.selected!=null&&!meeting&&!pair&&(home<0||nodes[view.selected].c===home)) pins.add(view.selected);
	const shown=new Set(home<0?ids:meeting||pair||chapter>=0?pins:[...model.courses[home].ids,...pins]);
	if(view.allowed) for(const id of shown) if(!view.allowed.has(id)) shown.delete(id);
	const chapters=units.map(u=>
	{
		const members=u.ids.filter(i=>shown.has(i));
		if(!members.length) return center(0,0);
		const mean=k=>members.reduce((sum,i)=>sum+points[i][k],0)/members.length;
		return center(mean("x"),mean("y"));
	});
	const degree=new Map();
	for(const [a,b] of view.rows)
		for(const i of [a,b]) degree.set(i,(degree.get(i)||0)+1);
	const score=i=>nodes[i].uses.length+Math.min(6,(degree.get(i)||0)*2);
	const ranking=[...shown].sort((a,b)=>score(b)-score(a)||nodes[b].near.size-nodes[a].near.size);
	const sections=new Map();
	for(const i of ranking)
	{
		const key=home<0?nodes[i].c:nodes[i].band;
		if(!sections.has(key)) sections.set(key,[]);
		sections.get(key).push(i);
	}
	const labels=new Set(view.edge||[]);
	// Give every course a chance at a readable landmark before filling
	// the remaining space with the next most frequently cited notes.
	for(let k=0;k<28;k++)
		for(const group of sections.values()) if(k<group.length) labels.add(group[k]);
	for(const i of ranking) labels.add(i);
	return {points,anchors,chapters,pins,shown,labels,pair,compact,top,bottom,inner,w,h};
}

const rect=(x,y,w,h)=>({x,y,w,h});
const overlaps=(a,b,d)=>a.x<b.x+b.w+d&&a.x+a.w+d>b.x&&a.y<b.y+b.h+d&&a.y+a.h+d>b.y;
const hex=h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16));
export function blend(a,b,t)
{
	const p=hex(b);
	return "#"+hex(a).map((v,i)=>Math.round(v+(p[i]-v)*t).toString(16).padStart(2,"0")).join("");
}
const alpha=(color,opacity)=>color+Math.round(255*clamp(opacity,0,1)).toString(16).padStart(2,"0");

export function bezier(p,u,v,q,t)
{
	const a=1-t,b=a*a*a,c=3*a*a*t,d=3*a*t*t,e=t*t*t;
	return center(p.x*b+u.x*c+v.x*d+q.x*e,p.y*b+u.y*c+v.y*d+q.y*e);
}
function crosses(a,b,r)
{
	let lo=0,hi=1;
	for(const key of ["x","y"])
	{
		const v=a[key],d=b[key]-v,min=r[key],max=min+(key==="x"?r.w:r.h);
		if(Math.abs(d)<1e-5){if(v<min||v>max) return false;continue;}
		const left=(min-v)/d,right=(max-v)/d;
		lo=Math.max(lo,Math.min(left,right));
		hi=Math.min(hi,Math.max(left,right));
		if(hi<lo) return false;
	}
	return true;
}

// A hover frame contains just a neighborhood and is painted on a separate
// layer. The overview's positions, labels and hit regions stay unchanged.
export function star_frame(ctx,scene,model,view,camera,colors,hover,boxes,pad)
{
	const {nodes,courses,bands,units}=model;
	const {home,chapter,meeting,edge,selected}=view;
	const {w,h,inner,top,pair,pins,shown,compact}=scene,zoom=camera.z;
	const all=home<0,detail=meeting||pair||chapter>=0,dark=colors.dark;
	const objects=[],curves=[],segments=[],rays=new Map(),labels=new Map();
	const strips=new Map();
	function covers(b,margin)
	{
		const left=b.x-margin,right=b.x+b.w+margin,top=b.y-margin,bottom=b.y+b.h+margin;
		for(let row=Math.floor(top/24);row<=Math.floor(bottom/24);row++)
		{
			const points=strips.get(row);
			if(points) for(const p of points) if(p.x>left&&p.x<right&&p.y>top&&p.y<bottom) return true;
		}
		return false;
	}
	const ink=c=>colors.courses[c];
	const screen=p=>center(w/2+(p.x-w*camera.x)*zoom,h/2+(p.y-h*camera.y)*zoom);
	const positions=scene.points.map(screen);
	const centers=scene.chapters.map(screen);
	const near=(p,r=0)=>p.x+r>=-pad&&p.y+r>=-pad&&p.x-r<=w+pad&&p.y-r<=h+pad;
	const visible=(p,d=0)=>p.x>=d&&p.x<=w-d&&p.y>=top-2+d&&p.y<=top+inner+2-d;
	const blocked=(b,gap=2)=>b.x<5||b.y<3||b.x+b.w>w-5||b.y+b.h>h-3||boxes.some(o=>overlaps(b,o,gap));
	const font=(size,bold=false)=>{ctx.font=(bold?600:500)+" "+size+"px "+colors.family;};
	function badge(b,obj,fill,border,leader)
	{
		const content={fill,border,leader,w:b.w,h:b.h,text:[],obj};
		labels.set(obj.type+":"+obj.id,{x:b.x,y:b.y,opacity:1,content});
		boxes.push({...b,obj});
		return content;
	}
	function write(content,x,y,text,color,align="left")
	{
		content.text.push({font:ctx.font,x,y,text,color,align});
	}
	function shorten(text,max)
	{
		if(ctx.measureText(text).width<=max) return text;
		let lo=0,hi=text.length;
		while(lo<hi)
		{
			const m=Math.ceil((hi+lo)/2);
			if(ctx.measureText(text.slice(0,m)+"…").width<=max) lo=m;
			else hi=m-1;
		}
		return text.slice(0,lo)+"…";
	}
	const titleColor=c=>blend(ink(c),colors.ink,dark?.15:.48);
	const lit=new Set(),base=clamp(Math.sqrt(w*h/560000),all?.53:.77,1.25);
	const rows=meeting?meeting.rows:view.rows;
	const focus=hover?.type==="note"?nodes[hover.id]:null;
	const crowded=focus&&focus.near.size>=6&&!detail;
	const active=hover?.type==="wire"?hover.path:!hover?edge:null;
	const matches=i=>hover?.type==="course"?nodes[i].c===hover.id:
		hover?.type==="unit"?nodes[i].u===hover.id:hover?.type==="band"&&nodes[i].band===hover.id;
	function wire(path,primary,dim,local=false)
	{
		const [i,j]=path,p=positions[i],q=positions[j],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);
		if(primary||hover){lit.add(i);lit.add(j);}
		if(d<3||!near(p)&&!near(q)) return;
		// Use the same endpoints and curve for paint, motion and picking.
		const bend=Math.sin((i*31+j)*1.718)*Math.min(48,d*(local?.26:.17));
		const x=-dy*bend/d,y=dx*bend/d;
		const u=pair?center(.38*dx,.07*y):center(.32*dx+x,.32*dy+y);
		const v=pair?center(-.38*dx,.07*y):center(-.32*dx+x,-.32*dy+y);
		let opacity=all?(dark?.34:.32):detail?.84:.57;
		let strength=all?.94:detail?1.44:1.08;
		if(local){opacity=dark?.27:.24;strength=.8;}
		if(dim){opacity=.18;strength=.8;}
		if(primary){opacity=crowded?.78:.98;strength=crowded?1.25:all?1.8:2.15;}
		const arrow=d>31&&(!all||zoom>1.48||primary);
		const id=edge_key(path);
		rays.set(id,{path,ux:u.x,uy:u.y,vx:v.x,vy:v.y,opacity,strength,
			emphasis:primary?(crowded?.16:1):0,
			color:focus?(j===focus.id?colors.basis:colors.use):ink(nodes[i].c),
			toColor:local||focus?null:ink(nodes[j].c),
			at:pair?.52:clamp(1-(primary?24:18)/d,.55,.81),
			tip:!arrow||dim||local&&!primary?0:crowded?5.7:primary?7.8:detail?6.5:5.4});
		if(!arrow&&!local&&d<46) return;
		const steps=clamp(Math.ceil(d/13),7,42);
		const left=center(p.x+u.x,p.y+u.y),right=center(q.x+v.x,q.y+v.y);
		const points=Array.from({length:steps+1},(_,i)=>bezier(p,left,right,q,i/steps));
		curves.push({type:"wire",id,path,points});
	}
	function paths()
	{
		if(hover)
		{
			if(active) return wire(active,true,false);
			if(focus)
			{
				const id=focus.id;
				lit.add(id);
				if(!pair&&!meeting&&(all||focus.c===home))
				{
					for(const a of focus.basis) if(shown.has(a)&&nodes[a].c===focus.c) wire([a,id],true,false,true);
					for(const b of focus.uses) if(shown.has(b)&&nodes[b].c===focus.c) wire([id,b],true,false,true);
				}
				for(const path of view.rows) if(path.includes(id)) wire(path,true,false);
				return;
			}
			for(const i of shown) if(matches(i)) lit.add(i);
			for(const path of rows) if(path.some(matches)) wire(path,false,false);
			return;
		}
		if(!detail)
		{
			// Long local chords obscure the joins. Show short connections and
			// a few longer actual citations for orientation along each arm.
			const used=new Set(),cell=clamp(w/9,68,117);
			for(const path of model.links)
			{
				const [i,j]=path;
				if(!shown.has(i)||!shown.has(j)||nodes[i].c!==nodes[j].c||!all&&nodes[i].c!==home) continue;
				const a=positions[i],b=positions[j];
				if(!near(a)&&!near(b)) continue;
				const d=Math.hypot(a.x-b.x,a.y-b.y);
				const k=Math.floor((a.x+b.x)/2/cell)+1024*Math.floor((a.y+b.y)/2/cell);
				if(d>45&&d<195*base&&!used.has(k))
				{
					used.add(k);wire(path,false,false,true);
				}
				else if(d<(all?57:87)*base*Math.sqrt(zoom)) segments.push(path);
			}
		}
		else if(chapter>=0&&!pair)
		{
			for(const link of model.links)
				if(link.every(id=>nodes[id].u===chapter)) segments.push(link);
		}
		for(const path of rows)
		{
			const [i,j]=path;
			const primary=active&&i===active[0]&&j===active[1];
			wire(path,primary,meeting&&!view.rows.some(row=>row[0]===i&&row[1]===j));
		}
	}
	function mark()
	{
		if(!hover) for(const i of model.ids) if(!shown.has(i))
		{
			const p=positions[i];
			p.r=p.opacity=p.halo=p.glow=p.ring=0;
		}
		for(const i of hover?lit:shown)
		{
			const p=positions[i],n=nodes[i],main=lit.has(i)&&(!hover||hover.type==="note"||active);
			const hub=pins.has(i),level=Math.sqrt(n.uses.length);
			const radius=meeting?7.2:pair?5.5:chapter>=0?4.6:
				all?1.45+level*.66:hub?4.7:2+level*.6;
			p.r=(main?Math.max(4.35,radius+1):radius)*base*Math.min(1.78,Math.sqrt(zoom));
			const faded=meeting&&!view.endpoints.has(i);
			p.opacity=faded?.32:main||hover||detail?1:hub?.96:Math.min(.92,.48+level*.13);
			p.glow=dark?(main?.38:hub||level>2.6?.35:0):main?.075:0;
			p.halo=main?(crowded?.1:.22):hub&&!all&&!faded?.12:0;
			p.ring=(hover?.type==="note"?hover.id===i:main||i===selected&&(!edge||all))?1:0;
			if(!near(p,12)) continue;
			objects.push({type:"note",id:i,x:p.x,y:p.y,r:p.r});
			const row=Math.floor(p.y/24);
			if(!strips.has(row)) strips.set(row,[]);
			strips.get(row).push(p);
		}
	}
	function heading(p,text,c,obj,count="",main=false)
	{
		if(w<540) count="";
		const size=(w<620?13.5:16)+(main?1:0);
		font(size,true);
		const label=shorten(text,Math.min(248,w*.36));
		const width=Math.ceil(ctx.measureText(label).width)+35+(count?ctx.measureText(count).width+6:0);
		const height=size+14;
		let best,cost=Infinity;
		for(const dy of [0,16,-16,32,-32,48,-48,64,-64,80,-80])
		for(const dx of [0,26,-26,54,-54,86,-86])
		{
			const b=rect(clamp(p.x+dx-width/2,6,w-width-6),clamp(p.y+dy-height/2,4,h-height-4),width,height);
			if(blocked(b,2)) continue;
			const distance=Math.hypot(b.x+width/2-p.x,b.y+height/2-p.y);
			const score=distance+(covers(b,4)?140:0);
			if(score<cost){best=b;cost=score;}
		}
		if(!best) return;
		const content=badge(best,obj,alpha(colors.field,.93),null);
		content.dot=ink(c);
		write(content,23,height/2+.3,label,titleColor(c));
		if(count)
		{
			font(size-3);
			write(content,width-8,height/2+.7,count,colors.muted,"right");
		}
	}
	function headings()
	{
		if(zoom>1.45||meeting||compact&&!all) return;
		if(chapter>=0)
		{
			heading(center(w/2,top+18),units[chapter].title,home,{type:"unit",id:chapter});
			return;
		}
		const adjacent=new Set([...view.groups.keys()].map(i=>bands[i].c));
		for(const c of courses)
		{
			if(view.allowed&&!c.ids.some(id=>shown.has(id))) continue;
			const own=c.id===home;
			if(!all&&!own&&!adjacent.has(c.id)) continue;
			const group=c.bands.filter(g=>view.groups.has(g));
			const specific=!all&&!own&&group.length===1;
			const label=specific?bands[group[0]].name:c.name;
			const target=specific?{type:"band",id:group[0]}:{type:"course",id:c.id};
			const origin=own?center(w*.5,top+inner*(meeting?.953:.038)):scene.anchors[c.id];
			heading(screen(origin),label,c.id,target,all||own?String(c.ids.length):"",own);
		}
	}
	// Leader lines and captions avoid the active reference wherever possible.
	const clear=(hover?[...rays.values()].map(r=>r.path):meeting?meeting.rows:edge?[edge]:[]).map(([a,b])=>[positions[a],positions[b]]);
	function caption(p,text,c,obj,major,limit)
	{
		const size=major?(w<600?12:13.5):w<600?11.7:12.5;
		font(size,major);
		const value=shorten(text,limit),width=Math.ceil(ctx.measureText(value).width)+15,height=size+10;
		const sx=p.x>w/2?1:-1,sy=p.y>h/2?1:-1,offsets=[];
		for(const gap of [11,23,41,67])
		{
			const x=(width/2+gap)*sx,y=(height/2+gap)*sy;
			offsets.push([x,0],[0,y],[0,-y],[-x,0],[x,y*.75],[x,-y*.75],[-x,y*.75],[-x,-y*.75]);
			if(!major&&!all&&gap>12) break;
		}
		if(major) for(let j=2;j<=10;j++) for(const sign of [sy,-sy])
			for(const side of [0,.2,-.2,.38,-.38,.58,-.58]) offsets.push([side*width,sign*j*15]);
		let best,cost=Infinity;
		for(const [idx,[dx,dy]] of offsets.entries())
		{
			const b=rect(Math.round(p.x+dx-width/2),Math.round(p.y+dy-height/2),width,height);
			let score=Math.max(0,Math.abs(dx)-width/2)+Math.max(0,Math.abs(dy)-height/2)+idx*.17;
			if(score>=cost||blocked(b)) continue;
			if(covers(b,hover||detail?4:3)) continue;
			for(const [a,v] of clear) if(crosses(a,v,b)) score+=46;
			if(score<cost){cost=score;best=b;}
			if(cost<=11.4) break;
		}
		if(!best) return false;
		const {x,y}=best,anchor=center(clamp(p.x,x+1,x+width-1),clamp(p.y,y+1,y+height-1));
		const leader=Math.hypot(anchor.x-p.x,anchor.y-p.y)>14?alpha(ink(c),.64):null;
		const content=badge(best,obj,major?colors.paper:alpha(colors.field,.95),major?alpha(ink(c),.60):null,leader);
		const dim=meeting&&!view.endpoints.has(obj.id);
		const role=focus&&!major&&(focus.basis.includes(obj.id)?colors.basis:colors.use);
		const color=role?blend(role,colors.ink,dark?.07:.22):major?titleColor(c):colors.ink;
		write(content,width/2,height/2+.3,value,dim?colors.muted:color,"center");
		return true;
	}
	function names()
	{
		const drawn=new Set();
		function note(id,major)
		{
			const p=positions[id],n=nodes[id];
			if(drawn.has(id)||!visible(p)) return;
			const limit=Math.min(w*(compact?.55:.34),major?275:185);
			const item={type:"note",id};
			let prefix="";
			if(focus&&!major)
				prefix=focus.basis.includes(id)?(focus.uses.includes(id)?"互引":"依据"):"引用处";
			const label=prefix?prefix+" · "+n.title:n.title;
			if(caption(p,label,n.c,item,major,limit)||major&&caption(p,label,n.c,item,true,limit*.68)) drawn.add(id);
		}
		if(hover)
		{
			if(hover.type==="note") note(hover.id,true);
			if(active) for(const i of active) note(i,true);
			for(const i of lit)
			{
				if(drawn.size>=(compact?4:7)) break;
				note(i,false);
			}
			return;
		}
		if(meeting)
		{
			for(const i of [meeting.id,...pins]) note(i,true);
			return;
		}
		if(edge) for(const i of edge) note(i,true);
		if(selected!=null&&(!edge||chapter>=0)&&pins.has(selected)) note(selected,true);
		if(chapter<0&&(all?zoom>=1.46:zoom>=1.32)&&zoom<2.5)
		{
			let count=0;
			for(const u of units.filter(u=>(all||u.c===home)&&u.ids.some(i=>shown.has(i))).sort((a,b)=>b.ids.length-a.ids.length))
			{
				const p=centers[u.id];
				if(visible(p,18)&&caption(p,u.title,u.c,{type:"unit",id:u.id},true,160)) count++;
				if(count>5) break;
			}
		}
		const limit=chapter>=0?pins.size:Math.round(clamp(w*inner/52000*Math.sqrt(zoom),compact?4:8,27));
		let attempts=0;
		const counts=new Map(),quota=Math.max(1,Math.ceil(limit/courses.length));
		for(const i of scene.labels)
		{
			if(drawn.size>=limit||(attempts>=150&&zoom<=1.45)) break;
			const c=nodes[i].c,placed=counts.get(c)||0;
			if(all&&zoom<1.46&&placed>=quota) continue;
			attempts++;
			note(i,false);
			if(drawn.has(i)) counts.set(c,placed+1);
		}
		if(zoom>2.25&&chapter<0)
		{
			for(const i of model.order)
			{
				if(shown.has(i)&&(all||nodes[i].c===home)) note(i,false);
				if(drawn.size>=limit+16) break;
			}
		}
	}
	function bank_labels()
	{
		for(const [side,list] of pair.sides.entries())
		{
			const n=nodes[list[0]],band=bands[n.band],c=courses[n.c],gap=pair.distance[side];
			const same=list.every(i=>nodes[i].band===band.id);
			if(!hover&&zoom<1.08) heading(center((side?.815:.185)*w,top+17),same?band.name:c.name,c.id,
				{type:"course",id:c.id},w>540?list.length+" 篇":"");
			const priority=id=>Number(lit.has(id)||edge?.includes(id));
			for(const id of list.slice().sort((a,b)=>priority(b)-priority(a)))
			{
				if(hover&&!lit.has(id)) continue;
				const p=positions[id],n=nodes[id];
				if(!visible(p,4)) continue;
				const big=lit.has(id)||edge?.includes(id);
				const size=w<550?11.6:gap>46?14:w<760?12:13.3;
				font(size,big);
				const max=(side?w-p.x:p.x)-31;
				if(max<48){caption(p,n.title,n.c,{type:"note",id},big,160);continue;}
				const sub=gap>46&&w>590;
				const parts=two_lines(ctx,n.title,max,gap>27&&!sub&&w<740,shorten);
				let width=Math.max(...parts.map(t=>ctx.measureText(t).width));
				let subtitle;
				if(sub)
				{
					font(11.6);
					subtitle=shorten(units[n.u].name,max);
					width=Math.max(width,ctx.measureText(subtitle).width);
				}
				width=Math.ceil(width)+12;
				const height=Math.max(size+4,Math.min(gap-1,sub?43:parts.length>1?32:size+10));
				const x=side?p.x+13:p.x-width-13,y=p.y-height/2,b=rect(x,y,width,height);
				if(blocked(b,0)) continue;
				const content=badge(b,{type:"note",id},big?colors.paper:alpha(colors.field,.89),big?blend(ink(c.id),colors.paper,.38):null);
				font(size,big);
				const tx=side?6:width-6,align=side?"left":"right";
				for(const [k,text] of parts.entries())
					write(content,tx,height/2+(sub?-7:parts.length===1?0:(k-.5)*(size+2)),text,big?titleColor(c.id):colors.ink,align);
				if(sub){font(11.6);write(content,tx,height/2+10,subtitle,colors.muted,align);}
			}
		}
	}
	paths();
	mark();
	if(pair) bank_labels();
	else if(hover)
	{
		if(hover.type==="note"||active) names();
	}
	else{headings();names();}
	return {boxes,objects,curves,positions,centers,rays,labels,camera:{...camera},indices:hover?lit:shown,
		lines:segments.length?[{segments,width:chapter>=0?1.1:.68,opacity:chapter>=0?.75:all?.25:.36}]:[]};
}

function two_lines(ctx,text,max,wrap,shorten)
{
	if(!wrap||ctx.measureText(text).width<=max) return [shorten(text,max)];
	const chars=Array.from(text);
	let cut=1,score=Infinity;
	for(let i=1;i<chars.length;i++)
	{
		const a=chars.slice(0,i).join("").trim(),b=chars.slice(i).join("").trim();
		const first=ctx.measureText(a).width,last=ctx.measureText(b).width;
		if(first>max) break;
		const cost=5*Math.max(0,last-max)+Math.abs(first-last)+
			(/\p{Script=Latin}/u.test(chars[i-1])&&/\p{Script=Latin}/u.test(chars[i])?225:0);
		if(cost<score){cut=i;score=cost;}
	}
	return [chars.slice(0,cut).join("").trim(),shorten(chars.slice(cut).join("").trim(),max)];
}
