import {note_url} from "./common.js";
import {uses} from "./usage.js";
import {note_tone as tone} from "./reading.js";

const $=id=>document.getElementById(id);
const adjacent=n=>new Set([...n.links,...n.back]);
// The index records citations. The graph points from a source to its uses.
export const steps=(n,direction)=>direction==="out"?n.in:direction==="in"?n.out:n.links;
const svg=(tag,attributes,text)=>
{
	const node=document.createElementNS("http://www.w3.org/2000/svg",tag);
	for(const [key,v] of Object.entries(attributes)) node.setAttribute(key,v);
	if(text) node.textContent=text;
	return node;
};
export function direction_controls(change)
{
	const choices=[
		["both","无向","关联","查看所有相连的笔记","M4 8h12"],
		["out","向外","推演","从这里出发，看哪些结论用到了它","M4 8h12m-5-5 5 5-5 5"],
		["in","向内","溯源","回到这一步用到的定义和结论","M16 8H4m5-5-5 5 5 5"]
	];
	const buttons=[];
	for(const group of document.querySelectorAll(".direction"))
	{
		for(const [key,label,suffix,hint,d] of choices)
		{
			const button=document.createElement("button"),tail=document.createElement("span");
			button.dataset.direction=key;
			button.title=hint;
			button.setAttribute("aria-label",label+suffix);
			button.setAttribute("aria-pressed",key==="both");
			const line=svg("svg",{viewBox:"0 0 20 16","aria-hidden":"true"});
			line.append(svg("path",{d}));
			if(key!=="in") line.append(svg("circle",{cx:3,cy:8,r:2}));
			if(key!=="out") line.append(svg("circle",{cx:17,cy:8,r:2}));
			tail.textContent=suffix;
			button.append(line,label,tail);
			button.onclick=()=>apply(key);
			group.append(button);
			buttons.push(button);
		}
	}
	function apply(key)
	{
		if(buttons.find(b=>b.getAttribute("aria-pressed")==="true")?.dataset.direction===key) return;
		for(const item of buttons) item.setAttribute("aria-pressed",item.dataset.direction===key);
		change(key);
	}
	return apply;
}

// Leave the tip just outside the target circle, in screen coordinates.
export function tip(x,y,u,v,r,size)
{
	const len=Math.hypot(u-x,v-y);
	const dx=(u-x)/len,dy=(v-y)/len;
	u-=dx*(r+2);v-=dy*(r+2);
	const a=u-dx*size,b=v-dy*size,w=size*.48;
	return [u,v,a-dy*w,b+dx*w,a+dy*w,b-dx*w];
}

export function local_graph(n,notes,box,direction)
{
	const include=i=>!n.kind||notes[i].kind;
	const directed=direction!=="both";
	const ids=[...(directed?steps(n,direction):adjacent(n))].filter(include);
	box.parentNode.hidden=![...adjacent(n)].some(include);
	const count=$("mini-count");
	count.hidden=!directed||!ids.length;
	count.href=$("expand").href;
	count.textContent=(direction==="out"?"有 "+ids.length+" 篇笔记用到它":"本篇用到 "+ids.length+" 篇笔记")+" · 展开查看";
	if(!ids.length)
	{
		const type=n.kind?"结构化笔记":"笔记";
		box.textContent=direction==="out"?"暂无其他"+type+"用到本篇":"本篇未引用其他"+type;
		return;
	}
	const points=new Map([[n.id,[132,98]]]);
	const positions=[[65,49],[189,36],[212,136],[65,148],[118,23],[40,102],[171,172],[233,72],[153,49],[102,165],[185,105],[84,79]];
	if(directed)
	{
		const size=Math.min(ids.length,16);
		positions.length=0;
		for(let i=0;i<size;i++)
		{
			const angle=2*Math.PI*i/size-Math.PI/2;
			positions.push([132+94*Math.cos(angle),98+68*Math.sin(angle)]);
		}
	}
	ids.slice(0,positions.length).forEach((id,i)=>points.set(id,positions[i]));
	const shell=[[14,34],[42,20],[15,78],[19,143],[39,185],[77,190],[99,4],[178,5],[236,24],[258,51],[257,120],[235,176],[202,193],[139,187]];
	if(!directed) for(const [x,y] of shell)
	{
		const near=[...points.keys()].filter(i=>i!==n.id&&ids.includes(i)).sort((a,b)=>
		{
			const dist=i=>Math.hypot(points.get(i)[0]-x,points.get(i)[1]-y);
			return dist(a)-dist(b);
		});
		const source=near.find(i=>[...adjacent(notes[i])].some(j=>!points.has(j)&&(!n.kind||notes[j].kind)));
		if(source===undefined) break;
		const id=[...adjacent(notes[source])].find(j=>!points.has(j)&&(!n.kind||notes[j].kind));
		points.set(id,[x,y]);
	}
	const scene=svg("svg",{viewBox:"0 0 264 204"});
	function wire(a,b,attrs)
	{
		const line=svg("line",attrs),ref=uses(notes[a],notes[b],direction)[0];
		if(!ref) return scene.append(line);
		const link=svg("a",{href:ref.hash,class:"usage-wire","aria-label":ref.from.title+" 中引用 "+ref.to.title+" 的段落"});
		link.append(svg("path",{d:"M"+attrs.x1+" "+attrs.y1+"L"+attrs.x2+" "+attrs.y2}),line);
		scene.append(link);
	}
	const dim=id=>id!==n.id&&!ids.includes(id);
	$("mini-other").hidden=![...points.keys()].some(id=>id!==n.id && tone(notes[id])==="other");
	$("mini-other").textContent=n.kind?"条目":"其他";
	const radius=id=>id===n.id?10:dim(id)?3.3:5+Math.min(2,notes[id].links.length/9);
	const size=points.size-1;
	const labels=directed && size>4?[1,3,5,7].map(i=>Math.round(i*size/8)):[0,1,2,3];
	for(const [id,[x,y]] of points)
	{
		if(directed)
		{
			if(id===n.id) continue;
			const [u,v]=points.get(n.id);
			wire(n.id,id,{x1:x,y1:y,x2:u,y2:v,class:"spoke"});
			const arrow=direction==="out"?tip(u,v,x,y,radius(id),6):tip(x,y,u,v,radius(n.id),6);
			scene.append(svg("polygon",{points:arrow}));
			continue;
		}
		for(const other of adjacent(notes[id]))
		{
			if(other>=id||!points.has(other)) continue;
			const [u,v]=points.get(other);
			if(dim(id)&&dim(other)&&Math.hypot(x-u,y-v)>86) continue;
			wire(id,other,{x1:x,y1:y,x2:u,y2:v,opacity:dim(id)||dim(other)?.33:id===n.id||other===n.id?1:.6});
		}
	}
	for(const [id,[x,y]] of [...points].reverse())
	{
		const node=notes[id],center=id===n.id;
		const hash=note_url(node.p);
		const a=svg("a",{href:center?$("expand").hash:hash,"data-preview":hash,"aria-label":node.title,class:center?"center":tone(node),opacity:dim(id)?.53:1});
		if(center) a.append(svg("circle",{cx:x,cy:y,r:16,opacity:.17}));
		a.append(svg("circle",{cx:x,cy:y,r:radius(id)}));
		const index=ids.indexOf(id);
		if(center||labels.includes(index))
		{
			const max=center?13:7;
			const title=node.title.length>max?node.title.slice(0,max-1)+"…":node.title;
			let tx=x,ty=y+(center?26:19);
			if(directed)
			{
				tx=Math.min(219,Math.max(x,45));
				ty=center?y+36:y<98?y-12:y+19;
				if(!center && size>4) ty=y<98?24:184;
			}
			a.append(svg("text",{x:tx,y:ty},title));
		}
		scene.append(a);
	}
	box.replaceChildren(scene);
}
