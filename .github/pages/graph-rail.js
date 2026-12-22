import {note_url} from "./common.js";
import {citation_url,evidence_section} from "./usage.js";

const $=id=>document.getElementById(id);

// The rail and the graph share the same model. A lecture in the all-notes
// graph uses its own body links; it never becomes a star by being previewed.
export function graph_rail({previews,el,icon,locate,indicate,mark,allNotes})
{
	const idle=$("rail-idle"),links=$("rail-links"),scroll=$("rail-scroll");
	let model,layers,scope,shown,full=false;
	function open(n,initial=false)
	{
		if(n) previews.inspect($("graph-rail"),note_url(n.p),initial);
	}
	function item(note,source)
	{
		const node=model.nodes[note.id],line=el("div","","rail-row");
		const title=el("button"),dot=el("i","","sky-dot");
		if(node) dot.style.background=model.courses[node.c].color;
		const text=el("span"),course=node?model.bands[node.band].name:note.course;
		const section=source&&!full?evidence_section(source[1],source[0])+" · ":"";
		text.append(el("strong",note.title),el("small",section+course));
		title.append(dot,text);
		title.dataset.preview=note_url(note.p);
		title.onclick=()=>open(note);
		line.append(title);
		if(source)
		{
			const [a,b]=source,excerpt=el("button","","rail-quote");
			excerpt.innerHTML=icon("quote");
			excerpt.title="查看《"+b.title+"》引用《"+a.title+"》的原段";
			excerpt.setAttribute("aria-label",excerpt.title);
			excerpt.dataset.preview=citation_url(b,a);
			excerpt.onclick=()=>previews.inspect($("graph-rail"),citation_url(b,a));
			line.append(excerpt);
		}
		return line;
	}
	function summary()
	{
		idle.replaceChildren();
		if(!full && !model.ids.length)
		{
			idle.append(el("p","在自由图谱里选择一篇笔记阅读。"));
			return;
		}
		if(scope)
		{
			const {name,ids,inside,labels,counts}=scope;
			const head=el("div","","rail-summary");
			head.append(el("strong",name),el("span",ids.size+" 篇结构化笔记 · "+inside.length+" 条依赖关系"),
				el("span",labels[0]+" "+counts[0]+"　"+labels[1]+" "+counts[1]));
			idle.append(head);
		}
		const top=full?layers.all.filter(n=>n.in.length).sort((a,b)=>b.in.length-a.in.length):
			model.leaders.filter(id=>model.nodes[id].uses.length && (!scope||scope.ids.has(id))).map(id=>layers.core[id]);
		if(top.length) idle.append(el("h3",full?"全库常被引用的笔记":scope?"范围内常用的依据":"常用依据"));
		for(const n of top.slice(0,9))
		{
			const line=item(n);
			line.append(el("small",(!full&&scope?"全库 ":"")+n.in.length+" 次"));
			idle.append(line);
		}
	}
	function caption(note,via,badge,subtitle)
	{
		const p=model.nodes[note.id];
		if(via)
		{
			const source=model.by_path.get(via);
			const role=!full && source && p?.basis.includes(source.id)?evidence_section(p.n,source):"引用";
			return role+"原段 · "+subtitle;
		}
		if(!p) return subtitle;
		const course=model.bands[p.band].name,section=model.units[p.u].title;
		return [badge,course,section===course?"":section].filter(Boolean).join(" · ");
	}
	function show(source,via)
	{
		mark();
		indicate(source.id);
		idle.hidden=true;
		scroll.scrollTop=0;
		$("rail-slot").scrollTop=0;
		shown={id:source.id,via};
		neighbors(shown);
	}
	function neighbors({id,via})
	{
		links.replaceChildren();
		links.scrollTop=0;
		const node=model.nodes[id],notes=full?layers.all:layers.core,note=notes[id];
		if(!note){links.hidden=true;return;}
		const groups=[note.out,note.in],labels=full?["本篇引用","引用本篇"]:["本篇依据","用到本篇"];
		const [before,after]=groups;
		const empty=!before.length&&!after.length;
		links.hidden=empty&&!node;
		const tabs=el("div","","rail-tabs"),list=el("div","","rail-neighbors");
		const buttons=labels.map((text,i)=>
		{
			const tab=el("button",text);
			tab.append(el("span",String(groups[i].length)));
			tab.disabled=!groups[i].length;
			tab.onclick=()=>choose(i);
			tabs.append(tab);
			return tab;
		});
		function choose(index)
		{
			for(const [i,button] of buttons.entries()) button.setAttribute("aria-pressed",i===index);
			const rank=i=>Number(notes[i].p===via)*2+Number(notes[i].course!==note.course);
			const ids=groups[index].slice().sort((a,b)=>rank(b)-rank(a));
			list.replaceChildren(...ids.map(i=>
			{
				const other=notes[i];
				return item(other,index?[note,other]:[other,note]);
			}));
			list.scrollTop=0;
		}
		if(!empty) links.append(tabs,list);
		if(node)
		{
			const button=el("button","在星图中定位","rail-locate");
			button.insertAdjacentHTML("afterbegin",icon("target"));
			button.onclick=()=>locate(node);
			links.append(button);
		}
		if(!empty) choose(via&&before.length?0:after.length?1:0);
	}
	function clear()
	{
		shown=null;
		indicate(null);
		idle.hidden=false;links.hidden=true;
		links.replaceChildren();
		scroll.scrollTop=0;
	}
	previews.attach({show,clear,caption});
	return {
		open,
		context(next)
		{
			const nextFull=allNotes(),changed=full!==nextFull;
			if(!changed && scope===next) return;
			full=nextFull;
			scope=next;summary();
			// The preview can reuse the same typeset article across graph layers.
			// Only the adjacent notes and citation targets have to change.
			if(changed && shown) neighbors(shown);
		},
		catalog(data,library)
		{
			model=data;layers=library;scope=null;
			summary();
		}
	};
}
