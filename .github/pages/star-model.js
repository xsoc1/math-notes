import {title} from "./reading.js";

// A star belongs to exactly one chapter. Volumes are subdivisions for
// inspecting a citation, not extra courses or copies of the same note.
export function star_model(notes,outline)
{
	const nodes=[],units=[],bands=[],ids=[],by_path=new Map();
	const courses=outline.map(({key,sections},id)=>
	{
		const name=title(key),course={id,key,name,ids:[],units:[],bands:[],incoming:[],outgoing:[]};
		const volumes=new Map();
		for(const [label,pages,volume] of sections)
		{
			const key=volume?.dir || "";
			if(!volumes.has(key))
			{
				const band={id:bands.length,c:id,name:volume?.subject || name,volume:volume?.label,ids:[]};
				volumes.set(key,band);
				course.bands.push(band.id);
				bands.push(band);
			}
			const band=volumes.get(key);
			const unit={id:units.length,c:id,band:band.id,name:label || name,
				title:label.split("　").at(-1) || name,ids:pages};
			units.push(unit);
			course.units.push(unit.id);
			for(const i of pages)
			{
				const n=notes[i];
				nodes[i]={id:i,n,title:n.title,c:id,u:unit.id,band:band.id,basis:[],uses:[],near:new Set()};
				by_path.set(n.p,nodes[i]);
				ids.push(i);
				band.ids.push(i);
				course.ids.push(i);
			}
		}
		return course;
	});
	// out is built from rendered body links, excluding navigation backlinks.
	// A -> B always means "B cites A", including for reciprocal pairs.
	const edges=[],cross=[],links=[];
	for(const b of ids)
	{
		const target=nodes[b];
		for(const a of target.n.out)
		{
			const source=nodes[a];
			if(!source || a===b) continue;
			const pair=[a,b];
			edges.push(pair);
			target.basis.push(a);
			source.uses.push(b);
			if(!source.near.has(b)) links.push(pair);
			target.near.add(a);
			source.near.add(b);
			if(source.c===target.c) continue;
			cross.push(pair);
			courses[source.c].outgoing.push(pair);
			courses[target.c].incoming.push(pair);
		}
	}
	const order=ids.slice().sort((a,b)=>nodes[b].near.size-nodes[a].near.size);
	const leaders=order.slice().sort((a,b)=>nodes[b].uses.length-nodes[a].uses.length);
	for(const course of courses) course.examples=junctions(nodes,course);
	return {nodes,courses,units,bands,ids,order,leaders,by_path,edges,links,cross};
}

export const edge_key=pair=>pair.join("/");

// Trace actual citations at most one step beyond the course boundary.
// A shared intermediate belongs to every relevant branch but is drawn once.
function junctions(nodes,course)
{
	const result=[];
	for(const id of course.ids)
	{
		const groups=new Map(),edges=new Map(),direct=new Set();
		function add(band,pair)
		{
			if(!groups.has(band)) groups.set(band,new Map());
			const key=edge_key(pair);
			groups.get(band).set(key,pair);
			edges.set(key,pair);
		}
		for(const a of nodes[id].basis)
		{
			const source=nodes[a];
			if(source.c!==course.id)
			{
				direct.add(source.c);
				add(source.band,[a,id]);
			}
			else for(const j of source.basis)
			{
				const before=nodes[j];
				if(before.c===course.id) continue;
				add(before.band,[j,a]);
				add(before.band,[a,id]);
			}
		}
		const sources=new Set([...edges.values()].map(([i])=>nodes[i].c));
		sources.delete(course.id);
		if(sources.size>=2)
			result.push({id,count:sources.size+1,direct:direct.size,rows:[...edges.values()],
				groups:new Map([...groups].map(([key,rows])=>[key,[...rows.values()]]))});
	}
	// Prefer a genuine meeting of courses at the selected note itself.
	return result.sort((a,b)=>b.direct-a.direct || b.count-a.count || b.rows.length-a.rows.length);
}

export function course_view(model,{home,chapter=-1,direction="in",example,peer=-1},boundary)
{
	const {nodes,courses,cross}=model,course=courses[home];
	if(!course) return {rows:cross,groups:new Map(),pairs:cross};
	const local=direction==="out"?0:1;
	const incoming=boundary?boundary[0].flatMap(g=>g.rows):course.incoming.filter(([,b])=>chapter<0||nodes[b].u===chapter);
	const outgoing=boundary?boundary[1].flatMap(g=>g.rows):course.outgoing.filter(([a])=>chapter<0||nodes[a].u===chapter);
	const meeting=direction==="join"?course.examples.find(x=>x.id===example):null;
	const pairs=meeting?meeting.rows:direction==="out"?outgoing:incoming;
	const groups=meeting?meeting.groups:new Map();
	if(!meeting)
	{
		for(const pair of pairs)
		{
			const group=nodes[pair[1-local]].band;
			if(!groups.has(group)) groups.set(group,[]);
			groups.get(group).push(pair);
		}
	}
	const rows=(groups.get(peer)||pairs).slice();
	const center=meeting?.id??(chapter<0?course.examples[0]?.id:null);
	if(groups.has(peer)&&!meeting)
	{
		// In a two-course view start with the tool used most often here.
		const degree=new Map();
		for(const [a] of rows) degree.set(a,(degree.get(a)||0)+1);
		rows.sort(([a],[b])=>degree.get(b)-degree.get(a)||nodes[b].uses.length-nodes[a].uses.length);
	}
	else if(center!=null)
	{
		const rank=([a,b])=>
		{
			if(b!==center) return pairs.length+1;
			const source=nodes[a];
			if(source.c===home) return 0;
			return groups.get(source.band)?.length??pairs.length+1;
		};
		rows.sort((a,b)=>rank(a)-rank(b));
	}
	return {rows,groups,pairs,meeting,incoming:incoming.length,outgoing:outgoing.length};
}

// Each sweep puts notes close to the mean rank of their actual neighbors.
// Stable sorting retains the existing order for ties.
export function banks(rows)
{
	const sides=[0,1].map(k=>Array.from(new Set(rows.map(row=>row[k]))));
	const across=sides.map(side=>new Map(side.map(i=>[i,[]])));
	for(const [a,b] of rows)
	{
		across[0].get(a).push(b);
		across[1].get(b).push(a);
	}
	for(let step=0;step<6;step++)
	{
		const side=step%2,rank=new Map(sides[1-side].map((id,i)=>[id,i]));
		const order=new Map();
		for(const [id,list] of across[side])
			order.set(id,list.reduce((s,i)=>s+rank.get(i),0)/list.length);
		sides[side].sort((a,b)=>order.get(a)-order.get(b));
	}
	return sides;
}
