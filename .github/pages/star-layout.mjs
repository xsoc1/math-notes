import {forceSimulation,forceX,forceY,forceLink,forceCollide} from "d3-force";
import {course_order} from "./reading.js";
import {star_model} from "./star-model.js";

const width=1000,height=480,golden=Math.PI*(3-Math.sqrt(5));
const mix=(a,b,t)=>a+(b-a)*t;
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

// Centrality controls assignment to the inner positions. A focus has a
// stable center, and courses with the most references get the widest arcs.
function centers(model,home)
{
	const {courses,cross,nodes}=model;
	const count=courses.map(()=>0);
	for(const [a,b] of cross)
	{
		const s=nodes[a].c,t=nodes[b].c;
		if(home<0||t===home) count[s]++;
		if(home<0||s===home) count[t]++;
	}
	const order=courses.filter(c=>c.id!==home).sort((a,b)=>
		count[b.id]-count[a.id] || b.ids.length-a.ids.length || a.id-b.id);
	const result=[];
	if(home>=0) result[home]=[.5,.5];
	const slots=home<0?[
		[],[[.5,.5]],[[.28,.44],[.72,.56]],[[.49,.67],[.76,.29],[.21,.31]],
		[[.31,.66],[.688,.28],[.185,.25],[.792,.714]],
		[[.355,.59],[.728,.3],[.136,.35],[.56,.785],[.853,.755]]
	]:[
		[],[[.16,.47]],[[.19,.72],[.815,.287]],
		[[.16,.73],[.836,.38],[.16,.22]],
		[[.156,.748],[.824,.29],[.141,.222],[.767,.826]]
	];
	for(const [k,c] of order.entries())
	{
		const theta=(home<0?golden:Math.PI*2/order.length)*k+2.55;
		const radius=home<0?Math.sqrt((k+.3)/order.length):1;
		result[c.id]=slots[order.length]?.[k]??[.5+.418*radius*Math.cos(theta),.5+.385*radius*Math.sin(theta)];
	}
	return result;
}

function chapter_positions(model,home,centers)
{
	const {units,nodes,courses,edges}=model;
	const groups=units.map(u=>
	{
		const course=courses[u.c],main=u.c===home || courses.length===1;
		const a=centers[u.c],k=course.units.indexOf(u.id),n=course.units.length;
		const angle=golden*k+.58*u.c;
		const r=Math.sqrt((k+.5)/n);
		const volume=course.bands.indexOf(u.band);
		const phase=course.bands.length===1?0:volume/(course.bands.length-1)-.5;
		const wide=main?1.35:1;
		return {c:u.c,main,r:(main?7.6:home<0?6.8:5.15)*Math.sqrt(u.ids.length)+4,
			x:a[0]*width+wide*(115*r*Math.cos(angle)+phase*135),
			y:a[1]*height+wide*(94*r*Math.sin(angle)+phase*59),peers:[]};
	});
	const ties=new Map();
	for(const [i,j] of edges)
	{
		const a=nodes[i].u,b=nodes[j].u;
		if(a===b) continue;
		const cross=nodes[i].c!==nodes[j].c;
		if(cross)
		{
			groups[a].peers.push(centers[nodes[j].c]);
			groups[b].peers.push(centers[nodes[i].c]);
		}
		const key=a<b?a+":"+b:b+":"+a;
		if(!ties.has(key)) ties.set(key,{source:a,target:b,weight:0,cross});
		ties.get(key).weight++;
	}
	for(const p of groups)
	{
		const weight=clamp(.07+.052*Math.log2(p.peers.length+1),.09,.29);
		if(p.peers.length)
		{
			const mean=k=>p.peers.reduce((s,c)=>s+c[k],0)/p.peers.length;
			p.x=mix(p.x,width*mean(0),weight);
			p.y=mix(p.y,height*mean(1),weight);
		}
		p.tx=clamp(p.x,55,width-55);
		p.ty=clamp(p.y,40,height-40);
	}
	forceSimulation(groups).stop().velocityDecay(.55)
		.force("x",forceX(p=>p.tx).strength(p=>p.main?.27:.14))
		.force("y",forceY(p=>p.ty).strength(.2))
		.force("bonds",forceLink([...ties.values()]).strength(e=>(e.cross?.0048:.011)*Math.sqrt(e.weight))
			.distance(e=>e.source.r+e.target.r+12))
		.force("collide",forceCollide(p=>p.r).iterations(3).strength(.83)).tick(140);
	return groups;
}

// Only one full layout. In a course view solve positions for its own notes
// and their direct neighbors. Background chapters reuse their local shape.
function layout(model,home)
{
	const {nodes,courses,ids,units}=model;
	const anchors=centers(model,home),groups=chapter_positions(model,home,anchors);
	const members=new Set(home<0?ids:courses[home].ids);
	if(home>=0)
	{
		for(const [a,b] of courses[home].incoming) members.add(a);
		for(const [a,b] of courses[home].outgoing) members.add(b);
	}
	const ties=[],local=[];
	for(const u of units)
	{
		const g=groups[u.id];
		for(const [k,i] of u.ids.entries())
		{
			if(!members.has(i)) continue;
			const n=nodes[i],main=n.c===home;
			const t=i*golden+.37*u.id,r=Math.sqrt((k+.6)/u.ids.length)*g.r;
			let x=g.x+r*Math.cos(t),y=g.y+r*Math.sin(t);
			const peers=[];
			for(const j of n.near)
			{
				if(!members.has(j)) continue;
				const cross=n.c!==nodes[j].c;
				if(cross) peers.push(groups[nodes[j].u]);
				if(j>i) ties.push({source:i,target:j,cross,unit:n.u===nodes[j].u});
			}
			const hot=peers.length>0;
			if(hot)
			{
				const mean=k=>peers.reduce((s,p)=>s+p[k],0)/peers.length;
				const fraction=home<0?.30:main?.095:.285;
				x=mix(x,mean("x"),fraction);y=mix(y,mean("y"),fraction);
			}
			const radius=home<0?(hot?7.8:4.62):hot?(main?15.45:18.25):6.45;
			local.push({i,x,y,tx:x,ty:y,hot,radius});
		}
	}
	forceSimulation(local).stop().velocityDecay(.5)
		.force("x",forceX(p=>p.tx).strength(p=>p.hot?.27:.112))
		.force("y",forceY(p=>p.ty).strength(p=>p.hot?.28:.145))
		.force("neighbors",forceLink(ties).id(p=>p.i)
			.strength(e=>e.cross?.038:e.unit?.068:.014).distance(e=>e.cross?85:e.unit?12:44))
		.force("collision",forceCollide(p=>p.radius).iterations(2).strength(.94))
		.force("limits",()=>{for(const p of local){p.x=clamp(p.x,14,width-14);p.y=clamp(p.y,14,height-14);}})
		.tick(128);
	// In the overview leave cross-course endpoints where the force layout
	// put them. Arrange the remaining notes around their chapter center;
	// the busiest notes occupy the inner turns of the spiral.
	if(home<0)
	{
		const interiors=units.map(()=>[]);
		for(const p of local)
		{
			p.vx=p.vy=0;
			if(p.hot){p.fx=p.x;p.fy=p.y;}
			else interiors[nodes[p.i].u].push(p);
		}
		for(const [i,group] of interiors.entries())
		{
			group.sort((a,b)=>nodes[b.i].near.size-nodes[a.i].near.size);
			const {x,y}=groups[i];
			for(const [k,p] of group.entries())
			{
				const t=golden*k+.37*i,r=5.55*Math.sqrt(k+.46);
				p.x=x+r*Math.cos(t);p.y=y+r*Math.sin(t);
			}
		}
		forceSimulation(local).stop().force("separate",forceCollide(p=>p.hot?6.1:3.7).iterations(2)).tick(9);
	}
	const pack=p=>[Math.round(clamp(p.x,8,width-8)*2),Math.round(clamp(p.y,8,height-8)*2)];
	return {anchors,chapters:groups.map(pack),points:local.map(p=>[p.i,...pack(p)])};
}

export function build_stars(notes,catalog)
{
	const outline=outline_of(catalog);
	const model=star_model(notes,outline);
	return {outline,sky:layout(model,-1),focus:outline.map((_,id)=>layout(model,id))};
}
