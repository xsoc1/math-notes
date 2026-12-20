import {note_url} from "./common.js";
import {full_graph} from "./graph.js";
import {citation_url} from "./usage.js";
import {locate_titles} from "./search.js";
import {star_model,course_view} from "./star-model.js";
import {star_canvas} from "./star-canvas.js";
import {graph_rail} from "./graph-rail.js";
import {lineage} from "./lineage.js";
import {animate,middle,reduced} from "./map-motion.js";

const $=id=>document.getElementById(id);
const blank=home=>({home,chapter:-1,peer:-1,direction:"in",example:null});
const same=(a,b)=>a&&b&&a[0]===b[0]&&a[1]===b[1];
const number=n=>n.toLocaleString("en-US");
const junction_name=count=>(["零","一","两","三","四","五","六","七","八","九","十"][count]||count)+"课交汇";

export function graph_views(notes,layouts,{link,el,icon,previews})
{
	const tools=$("star-tools"),legend=$("star-legend"),dock=$("star-dock"),panel=$("star-list");
	const input=$("sky-query"),hits=$("sky-results"),tabs=$("map-views");
	let model,view,controlsView,selected,entry,free,freeKey,direction="both",mode="stars",history=[];
	let lens=blank(-1);
	let browsing=false;
	const canvas=star_canvas(previews,choose_item,held_detail,icon);
	const theory=lineage({link,el,icon,button,quote,select:(p,card)=>pick(p,false,middle(card)),back,change,
		directory(){close();browsing=true;render_theory();}});
	const rail=graph_rail({previews,el,icon,indicate:canvas.indicate,locate:p=>mode==="stars"?pick(p):change("stars",p)});
	function catalog()
	{
		for(const [id,refs] of Object.entries(layouts.uses)) notes[id].uses=refs;
		model=star_model(notes,layouts.stars.outline);
		controlsView=null;
		canvas.colors(model);
		rail.catalog(model,notes);
	}
	catalog();

	function button(label,glyph,action,description="")
	{
		const b=el("button");
		b.type="button";
		if(glyph) b.innerHTML=icon(glyph);
		if(label) b.append(label);
		if(description){b.title=description;b.setAttribute("aria-label",description);}
		b.onclick=action;
		return b;
	}
	function hint(a)
	{
		a.onclick=e=>
		{
			if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
			if(previews.inspect(a,a.hash)) e.preventDefault();
		};
		return a;
	}
	function quote(a,b,compact=false)
	{
		const use=el("a","","sky-quote");
		use.href=citation_url(b.n,a.n);
		use.title="查看《"+b.title+"》引用《"+a.title+"》的原段";
		use.setAttribute("aria-label",use.title);
		use.innerHTML=icon("quote");
		if(!compact) use.append("引用原段");
		return hint(use);
	}
	function swatch(id)
	{
		const dot=el("i","","sky-dot");
		dot.style.background=model.courses[id].color;
		return dot;
	}
	function row(text,fn,sub="",mark=null)
	{
		const b=button("","",fn),box=el("span");
		box.append(el("strong",text));
		if(sub) box.append(el("small",sub));
		if(mark!=null) b.append(swatch(mark));
		b.append(box);b.insertAdjacentHTML("beforeend",icon("arrow"));
		return b;
	}
	function close()
	{
		previews.interrupt();panel.hidden=hits.hidden=true;
		panel.replaceChildren();input.value="";
		if(document.activeElement===input) input.blur();
	}
	function list(title,items,previous)
	{
		close();
		const head=el("div","","sky-panel-head"),rows=el("div","","sky-rows");
		if(previous) head.append(button("","back",previous,"返回上一级"));
		head.append(el("b",title),button("","x",close,"收起列表"));
		rows.append(...items);
		panel.replaceChildren(head,rows);panel.hidden=false;
		const current=rows.querySelector('[aria-current="true"]');
		if(current) rows.scrollTop=Math.max(0,current.offsetTop-rows.offsetTop-15);
	}
	function note_row(p,action=()=>pick(p))
	{
		const unit=model.units[p.u],course=model.courses[p.c];
		const b=row(p.title,action,course.name+(unit.name!==course.name?" · "+unit.name:""),p.c);
		b.dataset.preview=note_url(p.n.p);
		return b;
	}
	function courses()
	{
		list("全部课程",model.courses.map(c=>row(c.name,()=>open_course(c.id),c.ids.length+" 篇",c.id)));
	}
	function chapters()
	{
		const c=model.courses[lens.home];
		list(c.name,c.units.map(i=>
		{
			const u=model.units[i],item=row(u.name,()=>open_course(c.id,i),u.ids.length+" 篇");
			if(i===lens.chapter) item.setAttribute("aria-current","true");
			return item;
		}),courses);
	}
	function chapter_notes(id)
	{
		const u=model.units[id];
		list(u.name,u.ids.map(i=>note_row(model.nodes[i],()=>pick(model.nodes[i],false))),chapters);
	}
	function examples()
	{
		const c=model.courses[lens.home];
		list("跨课交汇 · "+c.name,c.examples.map(e=>
		{
			const item=row(model.nodes[e.id].title,()=>set_direction("join",e.id),junction_name(e.count)+" · "+e.rows.length+" 条引用");
			item.dataset.preview=note_url(model.nodes[e.id].n.p);
			if(e.id===lens.example) item.setAttribute("aria-current","true");
			return item;
		}));
	}
	function citations()
	{
		list("被引笔记 → 引用处 · "+view.rows.length,view.rows.map(pair=>
		{
			const [a,b]=pair.map(i=>model.nodes[i]);
			const item=row(a.title+" → "+b.title,()=>set_edge(pair),model.bands[a.band].name+" → "+model.bands[b.band].name,a.c);
			item.dataset.preview=citation_url(b.n,a.n);
			if(same(pair,view.edge)) item.setAttribute("aria-current","true");
			return item;
		}));
	}
	function cross_list()
	{
		const pairs=new Map();
		for(const [a,b] of model.cross)
		{
			const from=model.nodes[a].c,to=model.nodes[b].c,key=from+":"+to;
			if(!pairs.has(key)) pairs.set(key,{from,to,edges:[]});
			pairs.get(key).edges.push([a,b]);
		}
		const items=[...pairs.values()].sort((a,b)=>b.edges.length-a.edges.length);
		list("跨课引用 · 被引课程 → 引用课程",items.map(({from,to,edges})=>
			row(model.courses[from].name+" → "+model.courses[to].name,()=>
			{
				const groups=new Set(edges.map(([i])=>model.nodes[i].band));
				const show=id=>{lens={...blank(to),peer:id};rebuild();};
				if(groups.size===1) show(groups.values().next().value);
				else
				{
					list("选择分册",[...groups].map(k=>row(model.bands[k].name,()=>show(k),
						edges.filter(([i])=>model.nodes[i].band===k).length+" 条",from)),cross_list);
				}
			},edges.length+" 条",from)));
	}

	function locate()
	{
		const query=input.value.trim();
		hits.replaceChildren();hits.hidden=!query;panel.hidden=true;
		if(!query) return;
		const matches=locate_titles(model.ids.map(i=>model.nodes[i]),query);
		for(const p of matches.slice(0,18)) hits.append(note_row(p));
		if(!matches.length) hits.textContent="未找到相符的结构化笔记";
	}
	input.oninput=input.onfocus=locate;
	input.onkeydown=e=>
	{
		if(e.isComposing) return;
		if(e.key==="Enter"){e.preventDefault();hits.firstElementChild?.click();}
		if(e.key==="ArrowDown"){e.preventDefault();hits.firstElementChild?.focus();}
	};
	document.addEventListener("pointerdown",e=>
	{
		if(!hits.hidden&&!e.target.closest("#sky-search,#peek")) hits.hidden=true;
		if(!panel.hidden&&!e.target.closest("#star-list,#peek")) panel.hidden=true;
	});
	$("graph").addEventListener("keydown",e=>
	{
		if(e.key!=="Escape"||e.defaultPrevented||mode==="free") return;
		if(!panel.hidden||!hits.hidden||document.activeElement===input) close();
		else if(mode==="theory"&&!browsing&&history.length) back();
		else if(mode==="stars"&&lens.peer>=0) filter(-1);
		else if(mode==="stars"&&lens.home>=0) open_course(lens.chapter>=0?lens.home:-1);
	});

	function open_course(home,chapter=-1)
	{
		lens={...blank(home),chapter};
		if(home<0) selected=null;
		else
		{
			const scope=course_view(model,lens);
			if(!scope.incoming&&scope.outgoing) lens.direction="out";
			selected=model.nodes[(model.units[chapter]||model.courses[home]).ids[0]];
		}
		rebuild();
	}
	function set_direction(value,example=null)
	{
		lens.peer=-1;lens.example=example;lens.direction=value;
		if(value==="join") lens.chapter=-1;
		rebuild();
	}
	function filter(id)
	{
		lens.peer=id===lens.peer?-1:id;
		rebuild();
	}
	function make_view(edge,preserve)
	{
		const scope=course_view(model,lens);
		if(!scope.groups.has(lens.peer)) lens.peer=-1;
		const pair=scope.rows.find(p=>same(p,edge)) || (preserve&&selected?scope.rows.find(p=>p.includes(selected.id)):null);
		const current=lens.home<0?null:pair||(!preserve||edge?scope.rows[0]:null);
		if(current&&(!preserve||!current.includes(selected?.id))) selected=model.nodes[current[1]];
		else if(lens.chapter>=0&&selected?.u!==lens.chapter&&!current)
			selected=model.nodes[model.units[lens.chapter].ids[0]];
		view={...lens,...scope,edge:current,selected:selected?.id,endpoints:new Set(scope.rows.flat())};
		const title=model.courses[lens.home]?.name;
		const heading=scope.meeting?junction_name(scope.meeting.count)+" · "+model.nodes[scope.meeting.id].title:
			title?(model.units[lens.chapter]?.name||title)+" · "+(lens.direction==="in"?"本课引用":"引用本课"):"全库 "+model.ids.length+" 篇笔记";
		view.description="知识星图 · "+heading+(lens.peer<0?"":" · "+model.bands[lens.peer].name)+" · "+scope.rows.length+(lens.home<0?" 条跨课引用":" 条引用");
	}
	function rebuild({edge,keep=false,reset=true,locate=null,animate=true}={})
	{
		close();make_view(edge,keep);
		if(mode==="stars") show_stars({reset,locate,animate});
	}
	function set_edge(edge)
	{
		selected=model.nodes[edge[1]];
		rebuild({edge,keep:true,reset:false,animate:"focus"});
	}
	function remember(p)
	{
		if(selected&&p!==selected){history.push(selected.n.p);history=history.slice(-60);}
		selected=p;
	}
	function pick(p,locate=true,source)
	{
		close();remember(p);
		if(mode==="theory")
		{
			browsing=false;
			return render_theory({source});
		}
		if(locate)
		{
			lens=blank(p.c);
			if(!p.basis.some(i=>model.nodes[i].c!==p.c)&&p.uses.some(i=>model.nodes[i].c!==p.c)) lens.direction="out";
		}
		rebuild({keep:true,reset:false,edge:view.edge?.includes(p.id)?view.edge:null,locate:locate?p.id:null,animate:locate||"focus"});
	}
	function back()
	{
		close();selected=model.by_path.get(history.pop());
		render_theory({});
	}
	function choose_item(item,touch)
	{
		switch(item.type)
		{
			case "all":return open_course(-1);
			case "course":return open_course(item.id);
			case "band":return filter(item.id);
			case "unit":return lens.chapter===item.id?chapter_notes(item.id):open_course(model.units[item.id].c,item.id);
			case "wire":{
				if(lens.home>=0&&view.rows.some(pair=>same(item.path,pair))) set_edge(item.path);
				const [a,b]=item.path.map(i=>model.nodes[i]);
				const hash=citation_url(b.n,a.n);
				const target=dock.querySelector(".sky-quote");
				if(!target||target.hash!==hash||!previews.inspect(target,hash))
					if(!touch) location.hash=hash;
				return;
			}
			case "note":{
				const p=model.nodes[item.id];
				if(lens.home<0) return pick(p);
				if(view.meeting&&!view.endpoints.has(p.id)) lens.peer=-1;
				if(p===selected) location.hash=note_url(p.n.p);
				else pick(p,false);
			}
		}
	}
	function controls()
	{
		controlsView=view;
		const {home,chapter,direction,meeting}=view,c=model.courses[home],u=model.units[chapter];
		const left=el("div","","sky-buttons"),right=el("div","","sky-ways");
		tools.replaceChildren(left,right);
		legend.replaceChildren();
		if(!c)
		{
			left.append(button("全部课程","library",courses),el("span",model.courses.length+" 门课 · "+number(model.ids.length)+" 篇 · "+number(model.edges.length)+" 条引用","sky-tally"));
			if(model.cross.length) right.append(button("跨课引用 "+model.cross.length,"compare",cross_list));
			legend.append(el("span","定义","sky-definition"),el("span","结论","sky-result"));
			if(model.ids.some(id=>!["定义","定理"].includes(model.nodes[id].n.kind))) legend.append(el("span","条目","sky-other"));
			legend.append(el("span","星点越大，被引越多","sky-tally"));
			legend.append(el("span","光点从依据流向引用处","sky-tally"));
			return;
		}
		const full=button(u?"本课":"全图","back",()=>open_course(u?home:-1));
		const name=button("","",u?chapters:courses,u?"更换章节":"切换课程");
		name.append(swatch(home),el("span",u?u.name:c.name));
		name.insertAdjacentHTML("beforeend",icon("arrow"));
		left.append(full,name);
		if(meeting)
		{
			if(c.examples.length>1) left.append(button("换例","list",examples,"选择交汇笔记"));
		}
		else left.append(u?button(u.ids.length+" 篇","book",()=>chapter_notes(u.id),"本章笔记"):button("章节","list",chapters));
		for(const [way,text,count] of [["in",u?"本章引用":"本课引用",view.incoming],["out",u?"引用本章":"引用本课",view.outgoing]])
		{
			const option=button(text,"",()=>set_direction(way));
			option.append(el("span",String(count)));
			option.setAttribute("aria-pressed",way===direction);
			right.append(option);
		}
		if(c.examples.length)
		{
			const example=meeting||c.examples[0];
			const choice=button(junction_name(example.count),"branch",()=>meeting?examples():set_direction("join",example.id));
			choice.title=model.nodes[example.id].title;
			choice.setAttribute("aria-pressed",!!meeting);
			right.append(choice);
		}
		if(!view.pairs.length)
		{
			legend.append(el("span",u?"本章在此方向没有跨课引用":"本课在此方向没有跨课引用"));
			return;
		}
		const all=button("全部","",()=>filter(-1));
		all.setAttribute("aria-pressed",view.peer<0);legend.append(all);
		const items=[...view.groups].sort((a,b)=>b[1].length-a[1].length||a[0]-b[0]);
		for(const [g,rows] of items)
		{
			const group=model.bands[g];
			const label=group.name;
			const b=button("","",()=>filter(g));
			b.dataset.band=g;
			b.title=model.courses[group.c].name+(group.volume?" · "+group.volume+" · "+group.name:"");
			const short=label.replace(/\s+[A-Za-z].*$/,"").replace(/基础$/,"")||label;
			b.append(swatch(group.c),el("span",label,"band-label"),el("span",short,"band-short"));
			if(!meeting) b.append(el("small",String(rows.length)));
			b.setAttribute("aria-label",meeting?label+"的引用分支":label+" "+rows.length);
			b.setAttribute("aria-pressed",g===view.peer);
			legend.append(b);
		}
	}
	function held_detail(item)
	{
		if(!view?.edge||mode!=="stars") return;
		const edge=item?.path?view.rows.find(p=>same(p,item.path)):
			item?.type==="note"?view.rows.find(p=>p.includes(item.id)):null;
		footer(edge||view.edge);
	}
	function footer(edge=view.edge)
	{
		const {rows}=view;
		dock.hidden=!selected;
		dock.replaceChildren();dock.classList.toggle("has-edge",Boolean(edge));
		if(!selected) return;
		const pair=el("div","","sky-pair"),commands=el("div","","sky-commands");
		function endpoint(p)
		{
			const label=el("small"),name=link(p.n),box=el("div","","sky-end");
			const c=model.courses[p.c],u=model.units[p.u];
			label.append(swatch(p.c),el("span",model.bands[p.band].name+(u.name!==c.name?" · "+u.name:"")));
			name.title=p.title;
			box.append(label,name);
			pair.append(box);
		}
		if(edge)
		{
			const [a,b]=edge.map(i=>model.nodes[i]);
			const index=rows.findIndex(p=>same(p,edge)),pager=el("div","","sky-pages");
			const cycle=d=>set_edge(rows[(index+rows.length+d)%rows.length]);
			if(rows.length>1) pager.append(button("","arrow",()=>cycle(-1),"上一条引用"));
			pager.append(button((index+1)+" / "+rows.length,"",citations,"查看引用列表"));
			if(rows.length>1) pager.append(button("","arrow",()=>cycle(1),"下一条引用"));
			dock.append(pager);
			endpoint(a);pair.insertAdjacentHTML("beforeend",icon("forward"));endpoint(b);
			commands.append(quote(a,b));
		}
		else
		{
			endpoint(selected);
			const preview=link(selected.n,"预览");
			preview.className="sky-quote";commands.append(hint(preview));
		}
		const action=button("查看脉络","branch",()=>change("theory",edge?model.nodes[edge[1]]:selected));
		action.className="sky-primary";
		commands.append(action);
		dock.append(pair,commands);
	}
	function show_stars(opts)
	{
		const empty=!model.ids.length;
		$("star-empty").hidden=!empty;
		$("star-zoom").hidden=tools.hidden=legend.hidden=empty;
		if(empty){dock.hidden=true;canvas.clear();return;}
		const move=opts.animate&&!reduced(),first=dock.hidden;
		const last=move?[...dock.querySelectorAll(".sky-end a")].map(a=>a.hash):[];
		const keep=opts.animate&&controlsView&&["home","chapter","direction","example"].every(k=>controlsView[k]===view[k]);
		if(keep)
		{
			for(const b of legend.querySelectorAll("button"))
				b.setAttribute("aria-pressed",Number(b.dataset.band??-1)===view.peer);
		}
		else controls();
		footer();
		canvas.update(model,layouts.stars,view,opts);
		if(selected) rail.open(selected.n,true);
		else previews.dismiss();
		if(!move) return;
		if(!keep)
		{
			reveal(legend,9,210);
			if(controlsView.home>=0) reveal(tools.lastElementChild,-5,165);
		}
		if(first&&!dock.hidden) reveal(dock,17,235);
		else for(const [i,item] of dock.querySelectorAll(".sky-end").entries())
			if(item.querySelector("a").hash!==last[i]) reveal(item,6,170);
	}
	function reveal(element,y,ms)
	{
		animate(element,[{opacity:.22,transform:"translateY("+y+"px)"},{opacity:1,transform:"none"}],ms);
	}
	function render_theory(move)
	{
		if(browsing || !selected)
		{
			previews.dismiss();
			theory.catalog(model,selected);
			return;
		}
		theory.show(model,selected,history.length>0,move);
		rail.open(selected.n,true);
	}
	function change(next,p,force=false,original=null)
	{
		close();
		const leavingFree=mode==="free"&&!force;
		const before=selected;
		if(p) selected=p;
		else if(leavingFree&&free.selected()) selected=model.by_path.get(free.selected().p)||null;
		// A tab switch is not a node selection. Only “查看脉络” supplies a center.
		if(next==="theory") browsing=!p;
		if(next==="theory"&&!model.ids.length) next="stars";
		const moving=!force&&next!==mode&&!reduced();
		const source=moving&&selected?(mode==="theory"?middle($("theory-axis").firstElementChild):
			leavingFree?free.anchor():canvas.anchor(selected.id)):null;
		canvas.leave();
		mode=next;
		for(const b of tabs.children)
		{
			b.setAttribute("aria-pressed",b.dataset.view===mode);
			b.disabled=b.dataset.view==="theory"&&!model.ids.length;
		}
		$("star").hidden=mode!=="stars";
		$("lineage").hidden=mode!=="theory";
		$("scene").hidden=$("free-tools").hidden=mode!=="free";
		$("sky-search").hidden=mode==="free"||!model.ids.length;
		if(mode==="free")
		{
			if(!free) free=full_graph(notes,layouts,link,icon,previews);
			const path=selected?.n.p;
			if(!freeKey||force||visitSelection!==path)
			{
				freeKey={};visitSelection=path;
			}
			free.open(original||selected?.n,freeKey,direction,source);
			if(moving) reveal($("free-tools"),-7,180);
		}
		else if(mode==="theory") render_theory(moving?{source,entry:true}:null);
		else if(p||selected&&(before!==selected||view?.selected!==selected.id&&!view?.edge?.includes(selected.id)))
			pick(selected);
		else show_stars({reset:force});
		if(moving&&mode==="stars")
		{
			canvas.arrive(source,selected?.id);
			if(!dock.hidden) reveal(dock,10,200);
		}
		// Comparison and path mode deliberately have no single chosen point.
		// Use the actual selection in the destination view as our baseline.
		if(leavingFree) visitSelection=selected?.n.p;
	}
	let visitSelection;
	for(const tab of tabs.children) tab.onclick=()=>
	{
		if(tab.dataset.view===mode) return;
		change(tab.dataset.view);
	};
	function redraw()
	{
		canvas.colors(model);
		rail.catalog(model,notes);
		if(mode==="free") free.redraw();
		if(mode==="stars"&&model.ids.length){controls();footer();canvas.refresh();}
		if(mode==="theory") render_theory();
	}
	function replace(next,data)
	{
		const path=id=>model.nodes[id]?.n.p;
		const home=model.courses[lens.home]?.key,section=model.units[lens.chapter];
		const band=model.bands[lens.peer],peer=model.courses[band?.c]?.key;
		const name=selected?.n.p,example=path(lens.example),edge=view?.edge?.map(path);
		notes=next;layouts=data;
		close();catalog();
		for(const b of tabs.children) b.disabled=b.dataset.view==="theory"&&!model.ids.length;
		free?.replace(notes,layouts);
		selected=model.by_path.get(name);
		history=history.filter(p=>model.by_path.has(p));
		const c=model.courses.find(c=>c.key===home);
		if(c)
		{
			lens.home=c.id;
			lens.chapter=c.units.find(i=>model.units[i].name===section?.name)??-1;
			lens.peer=model.bands.find(g=>model.courses[g.c].key===peer&&g.name===band?.name)?.id??-1;
			lens.example=model.by_path.get(example)?.id;
			if(lens.direction==="join"&&!c.examples.some(e=>e.id===lens.example)) lens.direction="in";
		}
		else lens=blank(-1);
		make_view(edge?.map(p=>model.by_path.get(p)?.id),Boolean(selected));
		if(mode==="free") return;
		if(!model.ids.length&&mode==="theory") change("stars");
		else if(mode==="stars") show_stars({});
		else render_theory();
	}
	function reference()
	{
		if(mode==="free") return free.selected()?note_url(free.selected().p):null;
		if(mode==="theory" && browsing) return null;
		if(mode==="stars" && view?.edge)
		{
			const [a,b]=view.edge.map(i=>model.nodes[i].n);
			return citation_url(b,a);
		}
		return selected?note_url(selected.n.p):null;
	}
	return {redraw,replace,reference,leave(){close();canvas.leave();},set_direction(value)
	{
		direction=value;
		free?.set_direction(value);
	},open(note,key,value,course)
	{
		direction=value;
		if(entry===key)
		{
			if(mode==="free") free.open(note,freeKey,value);
			else redraw();
			return;
		}
		entry=key;history=[];
		selected=note?model.by_path.get(note.p):null;
		const c=model.courses.find(c=>c.key===course);
		lens=blank(c?.id??-1);
		if(c&&!c.incoming.length&&c.outgoing.length) lens.direction="out";
		make_view();
		if(note)
		{
			// Existing links from a note or the mini graph retain their local
			// neighborhood, including lectures and the all-notes scope.
			change("free",selected,true,note);
		}
		else change("stars",null,true);
	}};
}
