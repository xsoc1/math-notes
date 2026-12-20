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
	const project=([x,y])=>compact?center(9+(w-18)*y/960,top+inner*x/2000):
		center(13+(w-26)*x/2000,top+inner*y/960);
	const points=[];
	for(const [id,x,y] of layouts.sky.points)
	{
		const u=nodes[id].u;
		const p=layouts.sky.chapters[u],q=chart.chapters[u];
		points[id]=project([q[0]+.84*(x-p[0]),q[1]+.84*(y-p[1])]);
	}
	for(const [id,x,y] of chart.points) points[id]=project([x,y]);
	const anchors=chart.anchors.map(([x,y])=>project([x*2000,y*960]));
	const chapters=units.map(u=>
	{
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
function mix(a,b,t)
{
	const p=hex(b);
	return "#"+hex(a).map((v,i)=>Math.round(v+(p[i]-v)*t).toString(16).padStart(2,"0")).join("");
}
const alpha=(color,opacity)=>color+Math.round(255*clamp(opacity,0,1)).toString(16).padStart(2,"0");

function bezier(p,u,v,q,t)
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

export function paint_stars(ctx,scene,model,view,camera,colors,hover,boxes,pad)
{
	const {nodes,ids,courses,units,bands,links}=model;
	const {home,direction,chapter,peer,meeting,edge,selected}=view;
	const {w,h,inner,top,pair,pins,compact}=scene,zoom=camera.z;
	const all=home<0,single=peer>=0||chapter>=0,dark=colors.dark;
	const objects=[],curves=[];
	const ink=c=>colors.courses[c];
	const screen=p=>({x:w/2+(p.x-w*camera.x)*zoom,y:h/2+(p.y-h*camera.y)*zoom,r:(p.r||0)*zoom});
	const positions=scene.points.map(screen);
	const near=(p,r=0)=>p.x+r>=-pad&&p.y+r>=-pad&&p.x-r<=w+pad&&p.y-r<=h+pad;
	const visible=(p,d=0)=>p.x>=d&&p.x<=w-d&&p.y>=d&&p.y<=h-d;
	const blocked=(b,gap=2)=>b.x<4||b.y<4||b.x+b.w>w-4||b.y+b.h>h-4||boxes.some(o=>overlaps(b,o,gap));
	function dot(p,r,fill,stroke,line=1)
	{
		ctx.beginPath();ctx.arc(p.x,p.y,r,0,turn);
		if(fill){ctx.fillStyle=fill;ctx.fill();}
		if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=line;ctx.stroke();}
	}
	function symbol(n,p,r,color)
	{
		if(n.kind==="定义") dot(p,r,colors.field,color,Math.min(2.55,r*.5));
		else if(n.kind==="定理") dot(p,r,color,colors.field,1);
		else
		{
			ctx.save();ctx.translate(p.x,p.y);ctx.rotate(Math.PI/4);
			ctx.fillStyle=color;ctx.fillRect(-r*.8,-r*.8,1.6*r,1.6*r);ctx.restore();
		}
	}
	function glow(p,rx,ry,color,strength)
	{
		if(!near(p,Math.max(rx,ry))) return;
		ctx.save();ctx.translate(p.x,p.y);ctx.scale(rx,ry);
		const g=ctx.createRadialGradient(0,0,0,0,0,1);
		g.addColorStop(0,alpha(color,strength));g.addColorStop(.5,alpha(color,strength*.4));g.addColorStop(1,alpha(color,0));
		ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
	}
	function segment(a,b){ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);}
	const font=(size,bold=false)=>{ctx.font=(bold?650:500)+" "+size+"px "+colors.family;};
	function write(x,y,s,color,align="left")
	{
		ctx.textAlign=align;ctx.textBaseline="middle";ctx.fillStyle=color;ctx.fillText(s,x,y);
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
	function box(b,fill,line)
	{
		ctx.beginPath();ctx.roundRect(b.x,b.y,b.w,b.h,7);
		ctx.fillStyle=fill;ctx.fill();
		if(line){ctx.strokeStyle=line;ctx.lineWidth=1;ctx.stroke();}
	}
	const titleColor=c=>mix(ink(c),colors.ink,dark?.16:.42);
	const active=hover?.type==="wire"?hover.path:hover?.type==="note"?null:edge;
	const lit=new Set(),base=clamp(Math.sqrt(w*h/510000),.72,1.3);
	function background()
	{
		for(const u of units)
		{
			const p=screen(scene.chapters[u.id]),r=Math.min(140*zoom,p.r*1.95);
			const strength=meeting||pair||chapter>=0?.04:all?.13:u.c===home?.15:.08;
			glow(p,1.1*r,r*.93,ink(u.c),strength*(dark?1:.8));
		}
		const tones=courses.map(c=>
		{
			const t=meeting||pair||chapter>=0?.18:all?.82:c.id===home?.91:.52;
			return [.68,.89,1.1].map(v=>mix(colors.field,ink(c.id),Math.min(.99,v*t)));
		});
		if(!meeting&&!pair)
		{
			ctx.beginPath();
			for(const [i,j] of links)
			{
				const a=nodes[i],b=nodes[j];
				if(a.c!==b.c||!all&&a.c!==home) continue;
				if(chapter>=0&&(a.u!==chapter||b.u!==chapter)) continue;
				const p=positions[i],q=positions[j];
				if(!near(p)&&!near(q)) continue;
				if(a.u!==b.u&&zoom<2&&Math.hypot(p.x-q.x,p.y-q.y)>112*zoom*base) continue;
				segment(p,q);
			}
			ctx.lineWidth=chapter>=0?1.1:.7;
			ctx.strokeStyle=alpha(colors.wire,chapter>=0?.75:.39);ctx.stroke();
		}
		for(const i of ids)
		{
			const p=positions[i];
			if(!near(p,8)||pins.has(i)) continue;
			const n=nodes[i],main=n.c===home&&!single;
			const rank=n.near.size>=7?2:n.near.size>=3?1:0;
			const r=(pair?1.56:main?2.65:all?2.26:1.87)*base*Math.min(1.85,Math.sqrt(zoom))*[.82,1,1.19][rank];
			const col=tones[n.c][rank];
			if(rank===2&&dark&&(main||all)) glow(p,r*2.8,r*2.8,col,.27);
			if((main||all)&&r>1.6) symbol(n.n,p,r-.18,col);
			else dot(p,r,col);
		}
	}
	function wire(path,primary,bright,dim)
	{
		const [i,j]=path,p=positions[i],q=positions[j],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);
		if(d<4||!near(p)&&!near(q)) return;
		const source=ink(nodes[i].c),target=ink(nodes[j].c);
		const bend=Math.sin((i*31+j)*1.718)*Math.min(44,d*.15);
		const x=-dy*bend/d,y=dx*bend/d;
		const u=pair?center(p.x+.38*dx,p.y+.07*y):center(p.x+.32*dx+x,p.y+.32*dy+y);
		const v=pair?center(p.x+.62*dx,q.y+.07*y):center(p.x+.68*dx+x,p.y+.68*dy+y);
		const color=direction==="out"?target:source;
		const line=mix(colors.field,color,primary?.98:dim?.22:bright?.84:.6);
		let pigment=line;
		if(pair&&!dim)
		{
			pigment=ctx.createLinearGradient(p.x,p.y,q.x,q.y);
			pigment.addColorStop(0,line);pigment.addColorStop(.46,line);
			pigment.addColorStop(1,mix(colors.field,target,primary?1:.7));
		}
		ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.bezierCurveTo(u.x,u.y,v.x,v.y,q.x,q.y);
		if(primary){ctx.strokeStyle=alpha(color,.15);ctx.lineWidth=7;ctx.stroke();}
		ctx.strokeStyle=pigment;ctx.lineWidth=primary?2.55:bright?1.55:dim?.8:1.1;ctx.stroke();
		if(d<=31||all&&zoom<1.23) return;
		const steps=clamp(Math.ceil(d/13),7,42);
		const points=Array.from({length:steps+1},(_,i)=>bezier(p,u,v,q,i/steps));
		curves.push({type:"wire",id:edge_key(path),path,points});
		if(dim || !bright && d<62) return;
		const t=pair?.52:clamp(1-(primary?24:18)/d,.55,.81),size=primary?8.5:bright?7:5.6;
		const a=bezier(p,u,v,q,t),b=bezier(p,u,v,q,t-.03);
		ctx.save();ctx.translate(a.x,a.y);ctx.rotate(Math.atan2(a.y-b.y,a.x-b.x));
		ctx.fillStyle=line;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-size,size*.49);
		ctx.lineTo(-size,-size*.49);ctx.fill();ctx.restore();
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
			const p=positions[i],n=nodes[i];
			if(!near(p,14)) continue;
			const major=lit.has(i)||hover?.type==="note"&&hover.id===i;
			const radius=meeting?7.3:all?3.25:single?5.5:w<590?3.9:4.9;
			const r=(major?radius+1.25:radius)*Math.min(1.28,Math.sqrt(zoom));
			const faded=meeting&&!view.endpoints.has(i)||all&&hover?.type==="course"&&n.c!==hover.id;
			const col=faded?mix(colors.field,ink(n.c),.36):ink(n.c);
			if(!faded)
			{
				if(dark||major) glow(p,r*3.6,r*3.6,col,major?.5:.3);
				dot(p,r+2.5,alpha(col,major?.29:.14));
			}
			symbol(n.n,p,r,col);
			if(major||i===selected&&(!edge||all))
			{
				dot(p,r+4,null,col,1.4);
				dot(p,r+6.5,null,alpha(col,.32),1.1);
			}
			if(!all||zoom>1.4) objects.push({type:"note",id:i,...p,r});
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
		const size=(w<670?13:15)+(main?2:0);
		font(size,true);
		const label=shorten(text,Math.min(238,w*.36));
		const width=Math.ceil(ctx.measureText(label).width)+32+(count?ctx.measureText(count).width+6:0);
		const height=size+15;
		for(const dy of [0,16,-16,33,-33,50,-50])
		{
			const b=rect(clamp(p.x-width/2,6,w-width-6),p.y+dy-height/2,width,height);
			if(blocked(b,2)) continue;
			box(b,alpha(colors.field,.96),main?alpha(ink(c),.56):null);
			const y=b.y+height/2;
			dot(center(b.x+11,y),3.6,ink(c));write(b.x+21,y+.3,label,colors.ink);
			if(count)
			{
				font(size-2,true);
				write(b.x+width-8,y+.7,count,titleColor(c),"right");
			}
			boxes.push({...b,obj});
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
			const origin=own?center(w*.5,top+inner*(meeting?.945:.062)):
				compact?center(a.x<w/2?w*.175:w*.825,a.y):center(a.x,top+inner*(a.y<h/2?.085:.925));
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
		if(Math.hypot(anchor.x-p.x,anchor.y-p.y)>14)
		{
			ctx.beginPath();segment(p,anchor);ctx.strokeStyle=alpha(ink(c),.85);ctx.lineWidth=1.12;
			ctx.setLineDash([2,3]);ctx.stroke();ctx.setLineDash([]);
		}
		box(best,major?colors.paper:alpha(colors.field,.95),alpha(ink(c),major?.68:.28));
		const dim=meeting&&!view.endpoints.has(obj.id);
		write(x+width/2,y+height/2+.3,value,dim?colors.muted:major?titleColor(c):colors.ink,"center");
		boxes.push({...best,obj});return true;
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
		const limit=chapter>=0?pins.size:all?(zoom>1.5?12:w<580?2:6):Math.round(clamp(w/82*Math.sqrt(zoom),compact?5:9,41));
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
				box(b,big?colors.paper:alpha(colors.field,.89),big?mix(ink(c.id),colors.paper,.38):null);
				font(size,big);
				const tx=side?x+6:x+width-6,align=side?"left":"right";
				for(const [k,text] of parts.entries())
					write(tx,p.y+(sub?-7:parts.length===1?0:(k-.5)*(size+2)),text,big?titleColor(c.id):colors.ink,align);
				if(sub){font(11.6);write(tx,p.y+10,subtitle,colors.muted,align);}
				boxes.push({...b,obj:{type:"note",id}});
			}
		}
	}
	ctx.lineCap=ctx.lineJoin="round";
	background();
	paths();
	mark();
	if(pair) bank_labels();
	else{headings();names();}
	return {boxes,objects,curves,positions};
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
