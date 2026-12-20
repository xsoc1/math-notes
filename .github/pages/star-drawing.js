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

// Inactive chapters are a backdrop. Their geometry is relative to the
// chapter, so adding another course doesn't require another full point cloud.
export function star_scene(model,layouts,view,w,h,top,bottom)
{
	const {ids,nodes,units}=model,{home,peer,chapter,meeting}=view;
	const chart=layouts.focus[home]||layouts.sky;
	const compact=w<640&&h>w,inner=Math.max(50,h-top-bottom);
	const margin=home<0&&!compact?Math.min(33,inner*.09):0;
	const project=([x,y])=>compact?center(9+(w-18)*y/960,top+inner*x/2000):
		center(13+(w-26)*x/2000,top+margin+(inner-2*margin)*y/960);
	const [sx,sy]=compact?[(w-18)/960,inner/2000]:[(w-26)/2000,(inner-2*margin)/960];
	const scale=Math.min(Math.sqrt(sx*sy),1.08*Math.min(sx,sy));
	const points=[];
	if(home>=0) for(const [id,x,y] of layouts.sky.points)
	{
		const u=nodes[id].u;
		const p=layouts.sky.chapters[u],q=chart.chapters[u];
		points[id]=project([q[0]+.84*(x-p[0]),q[1]+.84*(y-p[1])]);
	}
	for(const [id,x,y] of chart.points) points[id]=project([x,y]);
	const anchors=chart.anchors.map(([x,y])=>project([x*2000,y*960]));
	const chapters=units.map(u=>
	{
		if(home<0)
		{
			const p=project(chart.chapters[u.id]);
			p.r=(12.3*Math.sqrt(u.ids.length)+4)*scale;
			return p;
		}
		const mean=k=>u.ids.reduce((s,i)=>s+points[i][k],0)/u.ids.length;
		const p=center(mean("x"),mean("y"));
		const d=u.ids.map(i=>Math.hypot(points[i].x-p.x,points[i].y-p.y)).sort((a,b)=>a-b);
		p.r=Math.max(12,d[Math.floor(d.length*.8)]);
		return p;
	});
	let pair;
	if(meeting) junction_view(view,points,w,top,inner);
	else if(peer>=0&&view.rows.length) pair=pair_view(view,points,w,top,inner);
	else if(chapter>=0) chapter_view(model,view,points,w,top,inner);
	const pins=new Set((meeting?meeting.rows:view.rows).flat());
	if(home<0)
	{
		// Project chapter centers to the available sheet, but keep their
		// interiors round in portrait. Shared references stay at the joins.
		const gap=Math.min(6,16*scale),shared=Array.from(pins,i=>points[i]);
		for(const i of ids) if(!pins.has(i))
		{
			const p=points[i],c=chapters[nodes[i].u];
			p.x=c.x+(p.x-c.x)*scale/sx;p.y=c.y+(p.y-c.y)*scale/sy;
			for(const other of shared)
			{
				const dx=p.x-other.x,dy=p.y-other.y;
				if(dx*dx+dy*dy>=gap*gap) continue;
				const t=Math.atan2(dy,dx);
				p.x=other.x+gap*Math.cos(t);p.y=other.y+gap*Math.sin(t);
			}
		}
	}
	if(chapter>=0&&!pair) for(const i of units[chapter].ids) pins.add(i);
	if(view.selected!=null && !meeting && !pair && (home<0||nodes[view.selected].c===home)) pins.add(view.selected);
	const degree=new Map();
	for(const [a,b] of view.rows)
		for(const i of [a,b]) degree.set(i,(degree.get(i)||0)+1);
	const ranking=[...pins].sort((a,b)=>(degree.get(b)||0)-(degree.get(a)||0)||nodes[b].near.size-nodes[a].near.size);
	// Keep a representative of each adjacent area visible at low magnification.
	const byArea=new Map();
	for(const i of ranking)
		if(!byArea.has(nodes[i].band)) byArea.set(nodes[i].band,i);
	const labels=new Set([...(view.edge||[]),...byArea.values(),...ranking]);
	return {points,anchors,chapters,pins,labels,pair,compact,top,bottom,inner,w,h};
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

// Plan a settled scene once. Animation uses these same positions, Bézier
// controls and caption rectangles without running label placement each frame.
export function star_frame(ctx,scene,model,view,camera,colors,hover,boxes,pad)
{
	const {nodes,ids,courses,units,bands,links}=model;
	const {home,direction,chapter,peer,meeting,edge,selected}=view;
	const {w,h,inner,top,pair,pins,compact}=scene,zoom=camera.z;
	const all=home<0,single=peer>=0||chapter>=0,dark=colors.dark;
	const objects=[],curves=[],mist=[],segments=[],rays=new Map(),labels=new Map();
	const ink=c=>colors.courses[c];
	const screen=p=>({x:w/2+(p.x-w*camera.x)*zoom,y:h/2+(p.y-h*camera.y)*zoom,r:(p.r||0)*zoom});
	const positions=scene.points.map(screen);
	const near=(p,r=0)=>p.x+r>=-pad&&p.y+r>=-pad&&p.x-r<=w+pad&&p.y-r<=h+pad;
	const visible=(p,d=0)=>p.x>=d&&p.x<=w-d&&p.y>=d&&p.y<=h-d;
	const blocked=(b,gap=2)=>b.x<4||b.y<4||b.x+b.w>w-4||b.y+b.h>h-4||boxes.some(o=>overlaps(b,o,gap));
	const font=(size,bold=false)=>{ctx.font=(bold?650:500)+" "+size+"px "+colors.family;};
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
	const titleColor=c=>blend(ink(c),colors.ink,dark?.16:.42);
	const active=hover?.type==="wire"?hover.path:hover?.type==="note"?null:edge;
	const lit=new Set(),base=clamp(Math.sqrt(w*h/510000),.72,1.3);
	function background()
	{
		for(const u of units)
		{
			const p=screen(scene.chapters[u.id]);
			const focused=meeting||pair||chapter>=0;
			const night=focused?.04:all?.13:u.c===home?.15:.08;
			const day=focused?0:all?.038:u.c===home?.032:.015;
			mist.push({x:p.x,y:p.y,r:Math.min(140*zoom,p.r*(all?1.34:1.85)),opacity:dark?night:day,c:u.c,
				orbit:all&&u.ids.length>=6?(dark?.12:.115):0});
		}
		if(!meeting&&!pair) for(const link of links)
		{
			const [i,j]=link,a=nodes[i],b=nodes[j];
			if(a.c!==b.c||!all&&a.c!==home) continue;
			if(chapter>=0&&(a.u!==chapter||b.u!==chapter)) continue;
			const p=positions[i],q=positions[j];
			if(!near(p)&&!near(q)) continue;
			if(a.u!==b.u&&zoom<2&&Math.hypot(p.x-q.x,p.y-q.y)>112*zoom*base) continue;
			segments.push(link);
		}
		for(const i of ids)
		{
			if(pins.has(i)) continue;
			const p=positions[i],n=nodes[i],main=n.c===home&&!single;
			const rank=n.near.size>=7?2:n.near.size>=3?1:0;
			const r=(pair?1.44:main?2.6:all?2.25:1.72)*base*Math.min(1.85,Math.sqrt(zoom))*[.8,1,1.18][rank];
			const strength=meeting||pair||chapter>=0?(dark?.14:.094):all?.89:main?.80:dark?.43:.32;
			p.r=r;
			p.opacity=Math.min(1,strength*[.68,.89,1.1][rank])*(all&&hover?.type==="note" ? .73 : 1);
			p.glow=rank===2&&dark&&(main||all)?.27:0;
			p.halo=p.ring=0;
			p.symbol=(main||all)&&r>1.6?1:0;
		}
	}
	function wire(path,primary,bright,dim)
	{
		const [i,j]=path,p=positions[i],q=positions[j],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);
		if(d<4||!near(p)&&!near(q)) return;
		const bend=Math.sin((i*31+j)*1.718)*Math.min(44,d*.15);
		const x=-dy*bend/d,y=dx*bend/d;
		const u=pair?center(.38*dx,.07*y):center(.32*dx+x,.32*dy+y);
		const v=pair?center(-.38*dx,.07*y):center(-.32*dx+x,-.32*dy+y);
		const opacity=primary ? .98 : dim ? (all&&hover ? .098 : .22) : bright ? (all ? .49 : .84) : .60;
		const strength=primary?2.55:bright?1.55:dim?.8:1.1;
		const arrow=d>31&&(!all||zoom>1.23||primary);
		const id=edge_key(path);
		rays.set(id,{path,ux:u.x,uy:u.y,vx:v.x,vy:v.y,opacity,strength,
			emphasis:primary?1:0,color:ink(nodes[direction==="out"?j:i].c),
			toColor:pair&&!dim?ink(nodes[j].c):null,
			at:pair?.52:clamp(1-(primary?24:18)/d,.55,.81),
			tip:!arrow||dim||!bright&&d<62?0:primary?8.5:bright?7:5.6});
		if(!arrow) return;
		const steps=clamp(Math.ceil(d/13),7,42);
		const left=center(p.x+u.x,p.y+u.y),right=center(q.x+v.x,q.y+v.y);
		const points=Array.from({length:steps+1},(_,i)=>bezier(p,left,right,q,i/steps));
		curves.push({type:"wire",id,path,points});
	}
	function paths()
	{
		const visible=new Set(view.rows.map(edge_key)),ordinary=[],strong=[];
		for(const path of meeting?meeting.rows:view.rows)
		{
			const [a,b]=path;
			const primary=active&&a===active[0]&&b===active[1]||
				hover?.type==="note"&&path.includes(hover.id);
			if(primary){lit.add(a);lit.add(b);strong.push(path);continue;}
			const bright=meeting?visible.has(edge_key(path)):hover?.type==="course"?path.some(i=>nodes[i].c===hover.id):
				hover?.type==="band"?path.some(i=>nodes[i].band===hover.id):single&&!hover;
			const dim=!bright&&(meeting||all||hover?.type==="note"||hover?.type==="wire"||hover?.type==="band");
			ordinary.push([path,bright,dim]);
		}
		for(const [path,bright,dim] of ordinary) wire(path,false,bright,dim);
		for(const path of strong) wire(path,true,true,false);
	}
	function mark()
	{
		for(const i of pins)
		{
			const p=positions[i],n=nodes[i],major=lit.has(i)||hover?.type==="note"&&hover.id===i;
			const radius=meeting?7.3:all?3.25:single?5.5:w<590?3.9:4.9;
			const faded=meeting&&!view.endpoints.has(i)||all&&(hover?.type==="course"&&n.c!==hover.id||hover?.type==="note"&&!major);
			p.r=(major?radius+1.25:radius)*Math.min(1.28,Math.sqrt(zoom));
			p.opacity=faded?.36:1;
			p.glow=faded||!dark?0:major?.50:.30;
			p.halo=faded?0:major?.22:all?.08:.12;
			p.ring=major||i===selected&&(!edge||all)?1:0;
			p.symbol=1;
			if(!near(p,14)) continue;
			objects.push({type:"note",id:i,x:p.x,y:p.y,r:p.r});
			if(!all&&visible(p,3)&&(meeting||w>=600||edge?.includes(i)))
				boxes.push(rect(p.x-radius-1,p.y-radius-1,2*radius+2,2*radius+2));
		}
		if(meeting||pair||chapter>=0) return;
		if(zoom>2.25)
		{
			for(const i of ids) if(!pins.has(i)&&near(positions[i],7)&&(all||nodes[i].c===home))
				objects.push({type:"note",id:i,...positions[i],r:3});
			return;
		}
		for(const u of units)
		{
			const p=screen(scene.chapters[u.id]);
			if(!near(p,p.r)) continue;
			const type=all&&zoom<1.46?"course":all||u.c===home?"unit":"band";
			const id=type==="course"?u.c:type==="unit"?u.id:u.band;
			if(type!=="band"||view.groups.has(id)) objects.push({type,id,...p,r:Math.max(17,p.r)});
		}
	}
	function heading(p,text,c,obj,count="",main=false)
	{
		const size=(w<670?13:15)+(main?1.5:0);
		font(size,true);
		const label=shorten(text,Math.min(238,w*.36));
		const width=Math.ceil(ctx.measureText(label).width)+39+(count?ctx.measureText(count).width+6:0);
		const height=size+15;
		for(const dy of [0,16,-16,33,-33,50,-50])
		{
			const b=rect(clamp(p.x-width/2,6,w-width-6),p.y+dy-height/2,width,height);
			if(blocked(b,2)) continue;
			const active=hover?.type===obj.type&&hover.id===obj.id;
			const content=badge(b,obj,main&&!dark?titleColor(c):alpha(colors.paper,.98),alpha(ink(c),active||main?.78:.26));
			content.dot=main&&!dark?blend(ink(c),colors.paper,.66):ink(c);
			content.round=true;
			write(content,23,height/2+.3,label,main&&!dark?colors.paper:colors.ink);
			if(count)
			{
				font(size-2,true);
				write(content,width-12,height/2+.7,count,main&&!dark?colors.paper:titleColor(c),"right");
			}
			break;
		}
	}
	function headings()
	{
		if(zoom>1.38) return;
		if(chapter>=0)
		{
			heading(center(w/2,top+18),units[chapter].title,home,{type:"unit",id:chapter});
			return;
		}
		const shown=new Set([...view.groups.keys()].map(i=>bands[i].c));
		for(const c of courses)
		{
			const own=c.id===home;
			if(!all&&!own&&!shown.has(c.id)) continue;
			const a=scene.anchors[c.id];
			const group=c.bands.filter(g=>view.groups.has(g));
			const specific=!all&&!own&&group.length===1;
			const label=specific?bands[group[0]].name:c.name;
			const target=specific?{type:"band",id:group[0]}:{type:"course",id:c.id};
			const y=a.y<top+inner/2?top+18:top+inner-18;
			const origin=own?center(w*.5,top+inner*(meeting?.945:.062)):
				compact?center(a.x<w/2?w*.175:w*.825,a.y):all?center(a.x,y):center(a.x,top+inner*(a.y<top+inner/2?.085:.925));
			heading(screen(origin),label,c.id,target,all||own?String(c.ids.length):"",own);
		}
	}
	// Labels and their tap regions must stay still when a hover changes.
	const clear=(meeting?meeting.rows:edge?[edge]:[]).map(([a,b])=>[positions[a],positions[b]]);
	function caption(p,text,c,obj,major,limit)
	{
		const size=major?(w<600?12:13.5):w<600?11.7:12.5;
		font(size,major);
		const value=shorten(text,limit),width=Math.ceil(ctx.measureText(value).width)+15,height=size+10;
		const sx=p.x>w/2?1:-1,sy=p.y>h/2?1:-1,offsets=[];
		for(const gap of [11,23,41])
		{
			const x=(width/2+gap)*sx,y=(height/2+gap)*sy;
			offsets.push([x,0],[0,y],[0,-y],[-x,0],[x,y*.75],[x,-y*.75],[-x,y*.75],[-x,-y*.75]);
			if(!major&&gap>12) break;
		}
		if(major) for(let j=2;j<=10;j++) for(const sign of [sy,-sy])
			for(const side of [0,.2,-.2,.38,-.38,.58,-.58]) offsets.push([side*width,sign*j*15]);
		let best,cost=Infinity;
		for(const [idx,[dx,dy]] of offsets.entries())
		{
			const b=rect(Math.round(p.x+dx-width/2),Math.round(p.y+dy-height/2),width,height);
			let score=Math.max(0,Math.abs(dx)-width/2)+Math.max(0,Math.abs(dy)-height/2)+idx*.17;
			if(score>=cost||blocked(b)) continue;
			for(const [a,v] of clear) if(crosses(a,v,b)) score+=46;
			if(score<cost){cost=score;best=b;}
			if(cost<=11.4) break;
		}
		if(!best) return false;
		const {x,y}=best,anchor=center(clamp(p.x,x+1,x+width-1),clamp(p.y,y+1,y+height-1));
		const leader=Math.hypot(anchor.x-p.x,anchor.y-p.y)>14?alpha(ink(c),.85):null;
		const content=badge(best,obj,major?colors.paper:alpha(colors.field,.95),major?alpha(ink(c),.60):null,leader);
		const dim=meeting&&!view.endpoints.has(obj.id);
		write(content,width/2,height/2+.3,value,dim?colors.muted:major?titleColor(c):colors.ink,"center");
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
			if(caption(p,n.title,n.c,item,major,limit)||major&&caption(p,n.title,n.c,item,true,limit*.68)) drawn.add(id);
		}
		if(meeting)
		{
			for(const i of [meeting.id,...pins]) note(i,true);
			return;
		}
		if(all&&zoom<1.46)
		{
			if(hover?.type==="note")
			{
				note(hover.id,true);
				for(const i of lit) if(drawn.size<4) note(i,false);
			}
			return;
		}
		if(edge) for(const i of edge) note(i,true);
		if(selected!=null&&(!edge||chapter>=0)&&pins.has(selected)) note(selected,true);
		if(chapter<0&&(all?zoom>=1.46:zoom>=1.32)&&zoom<2.5)
		{
			let count=0;
			for(const u of units.filter(u=>all||u.c===home).sort((a,b)=>b.ids.length-a.ids.length))
			{
				const p=screen(scene.chapters[u.id]);
				if(visible(p,18)&&caption(p,u.title,u.c,{type:"unit",id:u.id},true,160)) count++;
				if(count>5) break;
			}
		}
		const limit=chapter>=0?pins.size:all?12:Math.round(clamp(w/105*Math.sqrt(zoom),compact?5:8,36));
		for(const i of scene.labels)
		{
			if(drawn.size>=limit) break;
			note(i,false);
		}
		if(zoom>2.25&&chapter<0)
		{
			for(const i of model.order)
			{
				if(all||nodes[i].c===home) note(i,false);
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
			if(zoom<1.08) heading(center((side?.815:.185)*w,top+17),same?band.name:c.name,c.id,
				{type:"course",id:c.id},w>540?list.length+" 篇":"");
			for(const id of list)
			{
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
				const height=Math.min(gap-1,sub?43:parts.length>1?32:size+10);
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
	background();
	paths();
	mark();
	if(pair) bank_labels();
	else{headings();names();}
	return {boxes,objects,curves,positions,mist,rays,labels,camera:{...camera},
		lines:segments.length?[{segments,width:chapter>=0?1.1:.68,opacity:chapter>=0?.75:all?.24:.36}]:[]};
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
