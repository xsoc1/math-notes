import {note_url} from "./common.js";
import {note_tone,course_key,title,subjects} from "./reading.js";
import {animate,middle,reduced,travel} from "./map-motion.js";

const $=id=>document.getElementById(id);
const kind=n=>note_tone(n)==="other"?"条目":n.kind==="定义"?"定义":"结论";

export function lineage({el,link,icon,button,quote,select,back,change,choose,drill,inspect,marked})
{
	const field=$("theory-field"),left=$("premises"),right=$("consequences"),axis=$("theory-axis");
	const wires=$("theory-wires"),dock=$("theory-dock"),index=$("theory-index");
	let model,center,category,pages=[0,0],size,last,canBack=false,listed,position=null;
	const overview=$("theory-units");
	let overviewScope;
	// The return shortcut can change the height above the first course.
	// Restore the rows, rather than the old distance from the page title.
	function remember_index()
	{
		if(!index.hidden&&index.clientHeight)
			position=index.scrollTop>0?index.scrollTop-index.querySelector(".theory-intro").offsetHeight:null;
	}
	const narrow=()=>field.clientWidth<650;
	function catalog(data,previous)
	{
		remember_index();
		center=category=null;
		field.hidden=dock.hidden=overview.hidden=true;
		index.hidden=false;
		if(listed!==data)
		{
			listed=data;
			position=null;
			const root=el("div","","theory-list"),head=el("div","","theory-intro");
			head.append(el("h2","脉络目录"),el("div","","theory-resume"));
			root.append(head);
			function shortcut(course,unit)
			{
				const name=(unit||course).name;
				const see=button(unit?"章节脉络":"课程脉络","branch",event=>
				{
					event.preventDefault();
					event.stopPropagation();
					choose(course.id,unit?.id);
				},"查看"+name+"的"+(unit?"章节":"课程")+"脉络");
				see.className="theory-category";
				return see;
			}
			for(const c of data.courses)
			{
				const course=el("details","","theory-course"),label=el("summary");
				const sign=el("i",subjects[c.key]?.[0]||c.name[0]);
				sign.setAttribute("aria-hidden","true");
				sign.style.setProperty("--subject",c.color);
				label.append(sign,el("b",c.name),el("small",c.units.length+" 章 · "+c.ids.length+" 篇"));
				label.append(shortcut(c));
				label.insertAdjacentHTML("beforeend",icon("arrow"));
				course.append(label);
				course.ontoggle=()=>
				{
					if(!course.open) return;
					course.ontoggle=null;
					let lastBand;
					for(const u of c.units)
					{
						const unit=data.units[u],band=data.bands[unit.band];
						if(band.volume && band!==lastBand) course.append(el("h3",band.volume+" · "+band.name));
						lastBand=band;
						const chapter=el("details","","theory-chapter"),summary=el("summary");
						summary.append(el("span",unit.name),el("small",unit.ids.length+" 篇"));
						summary.append(shortcut(c,unit));
						summary.insertAdjacentHTML("beforeend",icon("arrow"));
						chapter.append(summary);
						chapter.ontoggle=()=>
						{
							if(!chapter.open) return;
							chapter.ontoggle=null;
							for(const id of unit.ids)
							{
								const p=data.nodes[id],b=button("","",()=>select(p,b));
								b.dataset.preview=note_url(p.n.p);
								b.append(el("small",kind(p.n),note_tone(p.n)),el("span",p.title),
									el("small",p.basis.length+" 篇依据 · "+p.uses.length+" 处引用"));
								chapter.append(b);
							}
							marked();
						};
						course.append(chapter);
					}
				};
				root.append(course);
			}
			index.replaceChildren(root);
		}
		const resume=index.querySelector(".theory-resume");
		resume.replaceChildren();
		if(previous)
		{
			const b=button("","branch",previous.open);
			b.append(el("span","继续查看 · "+previous.label));
			b.title="继续查看"+previous.label;
			resume.append(b);
		}
		index.scrollTop=position==null?0:position+index.querySelector(".theory-intro").offsetHeight;
		marked();
	}
	function wing(parent,list,side)
	{
		const label=category?category.labels[side]:side?"引用本篇":"本篇引用",total=Math.ceil(list.length/size);
		pages[side]=Math.min(pages[side],Math.max(0,total-1));
		const page=pages[side],head=el("div","","wing-head"),cards=el("div","","wing-cards");
		parent.setAttribute("aria-label",label);
		head.append(el("b",label),el("span",String(category?category.counts[side]:list.length)));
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
			if(category)
			{
				const group=id,box=el("div","","theory-card category-card");
				const open=button("","",()=>inspect(group,side),group.name+" · "+group.rows.length+" 条引用");
				box.style.setProperty("--course-color",model.courses[group.course].color);
				open.append(el("strong",group.name),el("small",group.rows.length+" 条引用"));
				open.insertAdjacentHTML("beforeend",icon("arrow"));
				box.append(open);cards.append(box);
				continue;
			}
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
		if(!list.length) cards.append(el("div",category?"暂无此方向的引用":side?"还没有其他结构化笔记引用本篇":"本篇没有引用其他结构化笔记","wing-empty"));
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
		const vertical=narrow();
		field.classList.toggle("stacked",vertical);
		size=vertical?2:Math.min(5,Math.max(1,Math.floor((field.clientHeight-64)/89)));
		last=[field.clientWidth,field.clientHeight];
		if(category)
		{
			wing(left,category.sides[0],0);wing(right,category.sides[1],1);
			const {name,unit,multi,parts,ids,inside}=category;
			const action=multi?"所选课程":unit?"本章笔记":"章节脉络";
			const focus=button("","",drill,"查看"+name+"的"+action);
			focus.className="theory-center category-center";
			focus.append(el("small",multi?category.chosen.length+" 门课程":unit?category.course.name:parts.length+" 章"),
				el("b",multi?"课程对照":unit?unit.title:name),el("small",ids.size+" 篇 · "+inside.length+" 条内部引用"));
			axis.replaceChildren(focus);
			dock.replaceChildren(button(action,unit?"book":"branch",drill),button("星图定位","target",()=>change("stars")));
			dock.lastChild.classList.add("sky-primary");
			connect(vertical,focus,movement);
			if(movement) animate(focus,[{opacity:.35,transform:"scale(.93)"},{opacity:1,transform:"none"}],200);
			return;
		}
		wing(left,center.basis,0);wing(right,center.uses,1);
		const n=center.n;
		const focus=link(n,"");
		focus.append(el("small",kind(n),note_tone(n)),el("b",n.title),el("small",title(course_key(n))));
		focus.className="theory-center";
		focus.classList.toggle("long",n.title.length>15);
		axis.replaceChildren(focus);
		const prev=canBack?button("上一节点","back",back,"回到上一个节点"):
			button("所在章节","back",()=>choose(center.c,center.u));
		const source=link(n);source.insertAdjacentHTML("beforeend",icon("external"));
		dock.replaceChildren(prev,source,button("星图定位","target",()=>change("stars",center)));
		dock.lastChild.classList.add("sky-primary");
		connect(vertical,focus,movement);
		marked();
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
			group.querySelector(".hit").onclick=()=>item.querySelector(category?"button":"a").click();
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
		if(!(center||category)||!field.clientWidth) return;
		if(field.clientWidth!==last?.[0]||field.clientHeight!==last?.[1]) render();
	}).observe(field);
	function show(data,node,previous,move)
	{
		remember_index();
		index.hidden=overview.hidden=true;
		field.hidden=dock.hidden=false;
		canBack=previous;
		const changed=center?.n.p!==node.n.p;
		if(changed) pages=[0,0];
		if(move&&!move.entry&&changed&&center)
		{
			move.previous=center?.id;
			// If the former center is on a later page, keep it in sight.
			for(const [side,list] of [node.basis,node.uses].entries())
				pages[side]=Math.floor(Math.max(0,list.indexOf(center?.id))/size);
		}
		model=data;category=null;center=node;render(move);
	}
	function group(data,scope,move)
	{
		remember_index();
		index.hidden=overview.hidden=true;
		field.hidden=dock.hidden=false;
		if(category!==scope) pages=[0,0];
		model=data;category=scope;center=null;
		render(move);
	}
	// Within a course, every badge opens the precise citations behind it.
	function chapters(data,scope)
	{
		remember_index();
		model=data;center=category=null;
		field.hidden=dock.hidden=index.hidden=true;
		overview.hidden=false;
		if(overviewScope===scope) return;
		overviewScope=scope;
		const {course,parts,inside}=scope;
		const table=el("div","","unit-table"),head=el("div","","unit-heading");
		const count=inside.length-parts.reduce((n,p)=>n+p.inside,0);
		head.append(button("课程脉络","back",()=>choose(course.id)),
			el("strong",course.name),el("small",parts.length+" 章 · "+count+" 条跨章引用"));
		const labels=el("div","","unit-line unit-labels");
		labels.append(el("span","本章引用"),el("span","章节"),el("span","引用本章"));
		table.append(head,labels);
		const order=new Map(parts.map(({unit},i)=>[unit.id,i+1]));
		function related(map,side)
		{
			const group=el("div","","unit-pins");
			for(const [id,rows] of [...map].sort(([a],[b])=>a-b))
			{
				const unit=data.units[id];
				const target=button(String(order.get(id)).padStart(2,"0"),"",()=>
					inspect({rows,course:unit.c,chapter:id,name:unit.name},side),
					unit.name+" · "+rows.length+" 条跨章引用");
				group.append(target);
			}
			if(!map.size) group.append(el("span","—"));
			return group;
		}
		let lastBand;
		for(const p of parts)
		{
			const {unit}=p,band=data.bands[unit.band];
			if(band.volume&&lastBand!==band) table.append(el("b",band.volume+" · "+band.name,"unit-band"));
			lastBand=band;
			const row=el("div","","unit-line");
			const focus=button("","",()=>choose(course.id,unit.id),"查看"+unit.name+"的章节脉络");
			focus.append(el("small",String(order.get(unit.id)).padStart(2,"0")),el("strong",unit.title));
			row.append(related(p.before,0),focus,related(p.after,1));
			table.append(row);
		}
		overview.replaceChildren(table);overview.scrollTop=0;
	}
	return {catalog,show,group,chapters};
}
