import {note_url} from "./common.js";
import {note_tone,course_key,title} from "./reading.js";

const $=id=>document.getElementById(id);
const kind=n=>note_tone(n)==="other"?"条目":n.kind==="定义"?"定义":"结论";

export function lineage({el,link,icon,button,quote,select,back,change})
{
	const field=$("theory-field"),left=$("premises"),right=$("consequences"),axis=$("theory-axis");
	const wires=$("theory-wires"),dock=$("theory-dock");
	let model,center,pages=[0,0],size,last,canBack=false;
	const narrow=()=>field.clientWidth<650;
	function wing(parent,list,side)
	{
		const label=side?"引用本篇":"本篇引用",total=Math.ceil(list.length/size);
		pages[side]=Math.min(pages[side],Math.max(0,total-1));
		const page=pages[side],head=el("div","","wing-head"),cards=el("div","","wing-cards");
		head.append(el("b",label),el("span",String(list.length)));
		if(total>1)
		{
			const step=delta=>
			{
				const b=button("",delta<0?"back":"forward",()=>{
					pages[side]+=delta;render();
				},label+(delta<0?"上一页":"下一页"));
				b.disabled=page+delta<0||page+delta>=total;
				return b;
			};
			head.append(step(-1),el("small",(page+1)+" / "+total),step(1));
		}
		for(const id of list.slice(page*size,(page+1)*size))
		{
			const node=model.nodes[id],n=node.n;
			const [a,b]=side?[center,node]:[node,center];
			const box=el("div","","theory-card"),open=button("","",()=>select(node),n.title+" · 设为中心");
			open.dataset.preview=note_url(n.p);
			const sub=el("small",kind(n)+" · "+title(course_key(n)),note_tone(n));
			if(a.basis.includes(b.id)) sub.append(el("span","互引"));
			open.append(el("strong",n.title),sub);
			box.append(open,quote(a,b,true));
			cards.append(box);
		}
		if(!list.length) cards.append(el("div",side?"还没有其他结构化笔记引用本篇":"本篇没有引用其他结构化笔记","wing-empty"));
		parent.replaceChildren(head,cards);
	}
	function render()
	{
		const vertical=narrow(),short=field.clientHeight<390;
		field.classList.toggle("stacked",vertical);
		size=vertical?2:Math.min(5,Math.max(1,Math.floor((field.clientHeight-62)/(short?58:76))));
		last=[field.clientWidth,field.clientHeight];
		wing(left,center.basis,0);wing(right,center.uses,1);
		const n=center.n;
		const focus=link(n,"");
		focus.append(el("small",kind(n),note_tone(n)),el("b",n.title),el("small",title(course_key(n))));
		focus.className="theory-center";
		focus.classList.toggle("long",n.title.length>15);
		axis.replaceChildren(focus);
		const prev=button("返回","back",back,"回到上一个节点");
		prev.disabled=!canBack;
		const source=link(n);source.insertAdjacentHTML("beforeend",icon("external"));
		dock.replaceChildren(prev,source,button("星图定位","target",()=>change("stars",center)));
		dock.lastChild.classList.add("sky-primary");
		connect(vertical,focus);
	}
	function connect(vertical,focus)
	{
		const base=field.getBoundingClientRect();
		function point(e)
		{
			const box=e.getBoundingClientRect();
			return {x:box.x-base.x+box.width/2,y:box.y-base.y+box.height/2,
				w:box.width,h:box.height};
		}
		const c=point(focus),r=c.w/2+6;
		wires.setAttribute("viewBox","0 0 "+base.width+" "+base.height);
		wires.replaceChildren();
		for(const item of field.querySelectorAll(".theory-card"))
		{
			const incoming=left.contains(item),s=incoming?-1:1,p=point(item);
			const dx=p.x-c.x,dy=p.y-c.y;
			const angle=vertical?.44*Math.atan2(dx,Math.abs(dy)):.67*Math.atan2(dy,Math.abs(dx));
			const x=c.x+r*(vertical?Math.sin(angle):s*Math.cos(angle));
			const y=c.y+r*(vertical?s*Math.cos(angle):Math.sin(angle));
			const u=p.x-(vertical?0:s*p.w/2),v=p.y-(vertical?s*p.h/2:0);
			const mid=vertical?(y+v)/2:(x+u)/2;
			const path="M"+x+" "+y+" C"+(vertical?[x,mid,u,mid,u,v]:[mid,y,mid,v,u,v]).join(" ");
			const group=document.createElementNS(wires.namespaceURI,"g");
			group.classList.add(incoming?"source":"use");
			// Only numeric positions are inserted into SVG, never note text.
			const end=[incoming?x:u,incoming?y:v];
			group.innerHTML='<path d="'+path+'"/><circle cx="'+(incoming?u:x)+'" cy="'+(incoming?v:y)+'" r="3"/>'+
				'<path transform="translate('+end.join(" ")+')" d="'+(vertical?'M-4 -8 0 -1 4 -8':'M-8 -4 -1 0 -8 4')+'"/>'+
				'<path class="hit" d="'+path+'"/>';
			group.querySelector(".hit").onclick=()=>item.querySelector("a").click();
			item.onpointerenter=()=>group.classList.add("lit");
			item.onpointerleave=()=>group.classList.remove("lit");
			wires.append(group);
		}
	}
	new ResizeObserver(()=>
	{
		if(!center||!field.clientWidth) return;
		if(field.clientWidth!==last?.[0]||field.clientHeight!==last?.[1]) render();
	}).observe(field);
	return (data,node,previous)=>
	{
		canBack=previous;
		if(center?.n.p!==node.n.p) pages=[0,0];
		model=data;center=node;render();
	};
}
