import {note_url} from "./common.js";
import {note_tone,course_key,title} from "./reading.js";
import {animate,middle,reduced,travel} from "./map-motion.js";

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
					pages[side]+=delta;render({side,delta});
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
			const box=el("div","","theory-card"),open=button("","",()=>select(node,box),n.title+" · 设为中心");
			box.dataset.node=id;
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
	function render(movement)
	{
		if(reduced()) movement=null;
		const before=new Map();
		if(movement?.previous!=null)
		{
			before.set(movement.previous,middle(axis.firstElementChild));
			for(const card of field.querySelectorAll(".theory-card"))
				before.set(Number(card.dataset.node),middle(card));
		}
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
		connect(vertical,focus,movement);
		if(!movement) return;
		if(movement.side==null)
		{
			const from=movement.source||before.get(center.id);
			if(from) travel(focus,from,320,true);
			else animate(focus,[{opacity:.35,transform:"scale(.91)"},{opacity:1,transform:"scale(1)"}],230);
			animate(source,[{opacity:.2,transform:"translateY(5px)"},{opacity:1,transform:"none"}],190);
		}
		for(const [side,parent] of [left,right].entries())
		{
			if(movement.side!=null&&movement.side!==side) continue;
			let j=0;
			for(const card of parent.querySelectorAll(".theory-card,.wing-empty"))
			{
				const id=Number(card.dataset.node),from=before.get(id);
				if(from)
				{
					travel(card,from,295,id===movement.previous);
					continue;
				}
				const page=movement.delta;
				const offset=page?14*page:side?-18:18;
				const across=page?vertical:!vertical;
				const start=across?"translateX("+offset+"px)":"translateY("+offset+"px)";
				animate(card,[{opacity:.22,transform:start},{opacity:1,transform:"none"}],page?165:220,
					(page?0:28)+j++*12);
			}
		}
	}
	function connect(vertical,focus,movement)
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
			if(!movement||movement.side!=null&&movement.side!==Number(!incoming)) continue;
			// The SVG path starts at the center on both sides. Draw incoming
			// references in reverse so the eye always travels basis → use.
			const [line,dot,tip]=group.children;
			const delay=movement.delta?35:incoming?95:145;
			const ms=movement.delta?130:175;
			line.setAttribute("pathLength","1");
			animate(line,[{strokeDasharray:"1 1",strokeDashoffset:incoming?"-1":"1",opacity:0},
				{strokeDasharray:"1 1",strokeDashoffset:"0",opacity:1}],ms,delay);
			animate(dot,[{opacity:0},{opacity:1}],90,delay);
			animate(tip,[{opacity:0},{opacity:1}],85,delay+ms*.65);
		}
	}
	new ResizeObserver(()=>
	{
		if(!center||!field.clientWidth) return;
		if(field.clientWidth!==last?.[0]||field.clientHeight!==last?.[1]) render();
	}).observe(field);
	return (data,node,previous,move)=>
	{
		canBack=previous;
		const changed=center?.n.p!==node.n.p;
		if(changed) pages=[0,0];
		if(move&&!move.entry&&changed)
		{
			move.previous=center?.id;
			// If the former center is on a later page, keep it in sight.
			for(const [side,list] of [node.basis,node.uses].entries())
				pages[side]=Math.floor(Math.max(0,list.indexOf(center?.id))/size);
		}
		model=data;center=node;render(move);
	};
}
