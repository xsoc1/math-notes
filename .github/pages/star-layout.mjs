import {forceSimulation,forceX,forceY,forceCollide,forceLink} from "d3-force";
import {course_order} from "./reading.js";
import {star_model} from "./star-model.js";

const width=1000,height=480,golden=Math.PI*(3-Math.sqrt(5));
const clamp=(x,min,max)=>Math.min(max,Math.max(min,x));

// The reader supplies both chapter order and volume boundaries.
function outline_of(catalog)
{
	const keys=course_order(catalog.keys()).filter(key=>catalog.get(key)[0].count);
	return keys.map(key=>
	{
		const track=catalog.get(key)[0],sections=[];
		let volume;
		for(const [name,notes] of track.sections)
		{
			const heading=track.volumes?.get(name);
			if(heading) volume={dir:heading.dir,label:heading.label,subject:heading.subject};
			const row=[name,notes.map(n=>n.id)];
			if(volume && notes.every(n=>n.p.startsWith(volume.dir+"/"))) row.push(volume);
			sections.push(row);
		}
		return {key,sections};
	});
}

// Allocate one continuous arm to each course. Place tightly connected
// subjects next to each other; course names play no role in that order.
function arms(model)
{
	const {nodes,courses,cross}=model;
	const weight=courses.map(()=>new Map());
	for(const [a,b] of cross)
	{
		const x=nodes[a].c,y=nodes[b].c;
		weight[x].set(y,(weight[x].get(y)||0)+1);
		weight[y].set(x,(weight[y].get(x)||0)+1);
	}
	const pending=courses.slice().sort((a,b)=>b.ids.length-a.ids.length);
	const order=[];
	while(pending.length)
	{
		const last=order.at(-1);
		if(last)
		{
			const links=weight[last.id];
			pending.sort((a,b)=>(links.get(b.id)||0)-(links.get(a.id)||0));
		}
		order.push(pending.shift());
	}
	const sizes=courses.map(c=>Math.pow(c.ids.length,.68));
	const total=sizes.reduce((sum,x)=>sum+x,0);
	let angle=-2.14,previous=0;
	const result=[];
	for(const c of order)
	{
		const span=2*Math.PI*sizes[c.id]/total;
		if(previous) angle+=(previous+span)/2;
		result[c.id]={angle,span};
		previous=span;
	}
	return result;
}

function project(t,r)
{
	return {x:width*(.5+.458*r*Math.cos(t)),y:height*(.5+.443*r*Math.sin(t))};
}
const anchor=t=>[.5+.49*Math.cos(t),.5+.493*Math.sin(t)];
const spread=k=>2*((.61803398875*(k+1))%1)-1;
const wrap=t=>Math.atan2(Math.sin(t),Math.cos(t));

// External references live at the inner joins. Along an arm, progress
// toward the rim follows the reading order, not an invented causal chain.
function galaxy(model)
{
	const shape=arms(model),points=[],{nodes,cross,courses}=model;
	const links=new Map();
	for(const [a,b] of cross)
		for(const [i,j] of [[a,b],[b,a]])
		{
			if(!links.has(i)) links.set(i,[]);
			links.get(i).push(nodes[j].c);
		}
	const density=Math.min(1,Math.sqrt(1350/model.ids.length));
	const shared=Math.min(.53,Math.sqrt(links.size/model.ids.length)*.97);
	for(const c of courses)
	{
		const {angle,span}=shape[c.id];
		const local=c.ids.filter(i=>!links.has(i));
		const joined=c.ids.filter(i=>links.has(i)).sort((a,b)=>links.get(b).length-links.get(a).length||nodes[b].uses.length-nodes[a].uses.length);
		for(const [k,i] of local.entries())
		{
			const f=(k+.5)/local.length;
			const r=Math.sqrt(shared**2*.74+f*(1-shared**2*.74));
			const width=Math.min(span*.38,1.24)*(.22+.78*Math.sin(f*Math.PI)**.42);
			const t=angle-2.65*(1-r)+spread(k)*width;
			points.push({i,...project(t,r),radius:density*(nodes[i].uses.length>6?5.6:4.4)});
		}
		for(const [k,i] of joined.entries())
		{
			const f=(k+.52)/joined.length,r=(shared+.065)*Math.sqrt(f);
			const peers=links.get(i);
			const pull=peers.reduce((v,j)=>v+wrap(shape[j].angle-angle),0)/peers.length;
			const t=angle-2.65*(1-r)+spread(k)*span*.44+pull*.19;
			points.push({i,...project(t,r),radius:6.25*density});
		}
	}
	return settle(model,points,shape.map(s=>anchor(s.angle)));
}

// A course spreads out at the center. Its prerequisites and applications
// sit on the rim facing the notes that actually cite them.
function subject(model,course)
{
	const {nodes,courses}=model,peers=new Map(),at=new Map();
	for(const [a,b] of [...course.incoming,...course.outgoing])
	{
		const [local,external]=nodes[a].c===course.id?[a,b]:[b,a];
		const key=nodes[external].c;
		if(!peers.has(key)) peers.set(key,new Set());
		peers.get(key).add(external);
		if(!at.has(local)) at.set(local,new Set());
		at.get(local).add(key);
	}
	const anchors=courses.map(()=>[.5,.05]);
	const points=[],outside=new Map();
	const groups=[...peers].sort((a,b)=>b[1].size-a[1].size);
	// Keep the top free for the name of the course.
	const widths=groups.map(([,ids])=>Math.sqrt(ids.size+2)),sum=widths.reduce((s,x)=>s+x,0);
	let angle=-Math.PI/2+.24;
	for(const [k,[c,ids]] of groups.entries())
	{
		const span=(2*Math.PI-.48)*widths[k]/sum;
		const mid=angle+span/2;
		outside.set(c,mid);
		anchors[c]=anchor(mid);
		const ordered=[...ids].sort((a,b)=>nodes[a].u-nodes[b].u||a-b);
		for(const [j,i] of ordered.entries())
		{
			const t=mid+((j+.5)/ordered.length-.5)*Math.min(2.4,span*.84);
			points.push({i,...project(t,.89+spread(j)*.055),radius:10});
		}
		angle+=span;
	}
	const local=course.ids.filter(i=>!at.has(i));
	for(const [j,i] of local.entries())
	{
		const f=(j+.5)/local.length;
		const t=f*Math.PI*2.35+spread(j)*.81;
		const r=(groups.length?.49:.85)*Math.sqrt(f);
		points.push({i,...project(t,r),radius:6.9});
	}
	for(const [i,keys] of at)
	{
		const angles=[...keys].map(k=>outside.get(k));
		const sum=fn=>angles.reduce((s,t)=>s+fn(t),0);
		const t=Math.atan2(sum(Math.sin),sum(Math.cos))+.94*spread(i);
		points.push({i,...project(t,.5+.155*Math.sin((i+1)*golden)),radius:11});
	}
	return settle(model,points,anchors);
}

function settle(model,points,anchors)
{
	const groups=model.units.map(()=>[]);
	const byId=new Map(),ties=[];
	for(const p of points)
	{
		byId.set(p.i,p);
		groups[model.nodes[p.i].u].push(p);
		p.tx=p.x;p.ty=p.y;
	}
	// Preserve the reading order at large scale. Within each arm, nearby
	// notes with a real citation pull together, rather than forming a grid.
	for(const [a,b] of model.links)
	{
		const source=byId.get(a),target=byId.get(b);
		if(!source||!target||model.nodes[a].c!==model.nodes[b].c) continue;
		const d=Math.hypot(source.x-target.x,source.y-target.y);
		if(d>170) continue;
		ties.push({source,target,length:Math.max(source.radius+target.radius,.48*d)});
	}
	// Resolve collisions during publication, never under a pointer.
	forceSimulation(points).stop()
		.force("x",forceX(p=>p.tx).strength(.12))
		.force("y",forceY(p=>p.ty).strength(.12))
		.force("neighbors",forceLink(ties).distance(e=>e.length).strength(.09))
		.force("space",forceCollide(p=>p.radius).iterations(2))
		.force("frame",()=>{for(const p of points){p.x=clamp(p.x,12,width-12);p.y=clamp(p.y,12,height-12);}})
		.tick(96);
	const pack=p=>[Math.round(clamp(p.x,6,width-6)*2),Math.round(clamp(p.y,6,height-6)*2)];
	const chapters=groups.map(group=>
	{
		if(!group.length) return [width,height];
		const mean=k=>group.reduce((s,p)=>s+p[k],0)/group.length;
		return pack({x:mean("x"),y:mean("y")});
	});
	return {anchors,chapters,points:points.map(p=>[p.i,...pack(p)])};
}

export function build_stars(notes,catalog)
{
	const outline=outline_of(catalog);
	const model=star_model(notes,outline);
	return {outline,sky:galaxy(model),focus:model.courses.map(c=>subject(model,c))};
}
