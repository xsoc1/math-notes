import {course_key} from "./reading.js";
import {graph_scope,scope_material,scope_link} from "./graph-scope.js";
import {graph_materials} from "./graph-materials.js";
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

export function graph_views(notes,layouts,{link,el,icon,previews,questions,applyDirection})
{
	const tools=$("star-tools"),legend=$("star-legend"),dock=$("star-dock"),panel=$("star-list");
	const input=$("sky-query"),hits=$("sky-results"),tabs=$("map-views");
	let model,view,controlsView,selected,entry,free,freeKey,direction="both",mode="stars",history=[];
	let lens=blank(-1);
	let directory=false,chapterTable=false,scope,otherNote,multi=[],mounting=false,freeTarget,library;
	const materials=graph_materials(questions,previews);
	const context=$("graph-context"),trail=$("map-trail"),ask=$("scope-ask"),directoryButton=$("theory-home");
	const canvas=star_canvas(previews,choose_item,held_detail,icon,materials);
	const theory=lineage({link,el,icon,button,quote,select:(p,card)=>pick(p,false,middle(card)),back,change,
		choose:open_course,drill,inspect:group_rows,marked:materials.mark});
	const rail=graph_rail({previews,el,icon,mark:materials.actions,indicate:canvas.indicate,locate:p=>mode==="stars"?pick(p):change("stars",p)});
	function catalog()
	{
		for(const [id,refs] of Object.entries(layouts.uses)) notes[id].uses=refs;
		model=star_model(notes,layouts.stars.outline);
		library=new Map(notes.map(n=>[n.p,n]));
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
		panel.replaceChildren(head,rows);panel.hidden=false;materials.mark();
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
			const u=model.units[i],stats=scope?.parts.find(p=>p.unit===u);
			const count=stats&&!scope.unit?" · 引用 "+stats.before.size+" 章 · 被 "+stats.after.size+" 章引用":"";
			const item=row(u.name,()=>open_course(c.id,i),u.ids.length+" 篇"+count);
			if(i===lens.chapter) item.setAttribute("aria-current","true");
			return item;
		}),courses);
	}
	function chapter_notes(id)
	{
		const u=model.units[id];
		list(u.name,u.ids.map(i=>note_row(model.nodes[i],()=>pick(model.nodes[i],false))),chapters);
	}
	function drill()
	{
		if(scope.multi) return list("所选课程",scope.chosen.map(c=>row(c.name,()=>open_course(c.id),c.ids.length+" 篇",c.id)));
		if(scope.unit) chapter_notes(scope.unit.id);
		else
		{
			close();chapterTable=true;render_theory();
		}
	}
	function group_rows(group,side)
	{
		const heading=group.name+" · "+group.rows.length+" 条引用";
		const items=group.rows.map(pair=>
		{
			const [a,b]=pair.map(i=>model.nodes[i]),box=el("div","","scope-pair");
			for(const p of [a,b])
			{
				const name=button(p.title,"",()=>pick(p,true),"查看「"+p.title+"」的脉络");
				name.dataset.preview=note_url(p.n.p);
				box.append(name);
				if(p===a) box.insertAdjacentHTML("beforeend",icon("forward"));
			}
			box.append(quote(a,b,true));
			return box;
		});
		const destination=group.chapter>=0?group.name:model.courses[group.course].name;
		items.unshift(row("查看"+destination+"的脉络",()=>open_course(group.course,group.chapter),
			(group.chapter>=0?"章节":scope.labels[side])+" · 依据 → 使用处",group.course));
		list(heading,items);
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
		for(const [a,b] of view.rows)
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
				const show=id=>{select_scope(to);lens.direction="in";lens.peer=id;rebuild();};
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
		materials.mark();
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
		else if(mode==="theory"&&!at_directory()) show_directory();
		else if(mode==="stars"&&lens.peer>=0) filter(-1);
		else if(mode==="stars"&&lens.home>=0) open_course(lens.chapter>=0?lens.home:-1);
	});

	// A course is a selection in its own right. A sample citation or a
	// hover never promotes its first endpoint to a selected note.
	function select_scope(home,chapter=-1,keys=[])
	{
		lens={...blank(home),chapter};
		multi=keys;selected=otherNote=null;history=[];directory=chapterTable=false;
		if(home<0) return;
		if(direction!=="both") lens.direction=direction;
		else
		{
			const target=chapter<0?model.courses[home]:model.units[chapter];
			const incoming=chapter<0?target.incoming.length:target.ids.some(id=>model.nodes[id].basis.some(i=>model.nodes[i].u!==chapter));
			if(!incoming) lens.direction="out";
		}
	}
	function open_course(home,chapter=-1)
	{
		select_scope(home,chapter);
		rebuild();
	}
	function set_direction(value,example=null)
	{
		directory=chapterTable=false;
		lens.peer=-1;lens.example=example;lens.direction=value;
		if(value==="join")
		{
			lens.chapter=-1;
			selected=model.nodes[example];
		}
		else
		{
			if(selected&&selected.c!==lens.home) selected=null;
			applyDirection(value);
		}
		rebuild();
	}
	function filter(id)
	{
		directory=chapterTable=false;
		lens.peer=id===lens.peer?-1:id;
		if(lens.direction!=="join") selected=null;
		rebuild();
	}
	function make_view(edge)
	{
		scope=graph_scope(model,lens.home,lens.chapter,multi);
		const data=course_view(model,lens,scope?.unit?scope.sides:null);
		if(!data.groups.has(lens.peer)) lens.peer=-1;
		if(scope?.multi)
		{
			data.rows=model.cross.filter(pair=>pair.every(i=>scope.ids.has(i)));
			data.allowed=scope.ids;
		}
		const current=data.rows.find(p=>same(p,edge))||null;
		view={...lens,...data,edge:current,selected:selected?.id,endpoints:new Set(data.rows.flat())};
		const heading=data.meeting?junction_name(data.meeting.count)+" · "+model.nodes[data.meeting.id].title:
			scope?scope.name+(scope.multi?"":" · "+scope.labels[Number(lens.direction==="out")]):"全库 "+model.ids.length+" 篇笔记";
		view.description="知识星图 · "+heading+(lens.peer<0?"":" · "+model.bands[lens.peer].name)+" · "+data.rows.length+(lens.home<0?" 条跨课引用":" 条引用");
	}
	function signature()
	{
		return selected?.n.p||otherNote?.p||JSON.stringify([scope?.chosen.map(c=>c.key),scope?.unit?.name]);
	}
	function preview()
	{
		if(mode==="theory"&&at_directory())
		{
			rail.context(null);previews.dismiss();return;
		}
		const n=selected?.n||otherNote;
		rail.context(scope);
		if(n) rail.open(n,true);
		else previews.dismiss();
	}
	let savedPreview;
	function pause_preview()
	{
		const card=$("peek");
		savedPreview=!card.hidden&&$("rail-slot").contains(card)?
			{view,mode,directory,hash:$("peek-open").hash}:null;
	}
	function resume_preview()
	{
		const saved=savedPreview;
		savedPreview=null;
		if(saved&&saved.view===view&&saved.mode===mode&&saved.directory===directory&&
			previews.inspect($("graph-rail"),saved.hash,true)) return;
		preview();
	}
	function label_scope()
	{
		if(ask.hidden||!scope) return;
		const label=ask.querySelector("span");
		if(materials.active())
		{
			const added=questions.sources().some(s=>s.summary&&s.href===scope_link(scope));
			label.textContent=added?"移除摘要":"加入摘要";
		}
		else label.textContent=scope.multi?"问这组课":scope.unit?"问本章":"问本课";
	}
	function breadcrumb()
	{
		const n=selected?.n||otherNote;
		const course=selected?model.courses[selected.c]:scope?.course;
		const chapter=selected?model.units[selected.u]:scope?.unit;
		trail.replaceChildren();
		const theory=mode==="theory";
		context.hidden=theory?at_directory():!scope&&!n;
		directoryButton.hidden=!theory||context.hidden;
		if(context.hidden){ask.hidden=true;return;}
		function part(text,action)
		{
			if(trail.childElementCount) trail.insertAdjacentHTML("beforeend",icon("arrow"));
			const b=button(text,"",action);
			b.title=text;
			trail.append(b);
			return b;
		}
		if(!theory) part("全部课程",()=>open_course(-1));
		if(course) part(course.name,()=>open_course(course.id));
		else if(scope?.multi) part(scope.name,drill);
		if(chapter) part(chapter.name,()=>open_course(course.id,chapter.id));
		if(n)
		{
			const b=part(n.title,preview);
			b.dataset.preview=note_url(n.p);
			if(otherNote&&mode!=="free") b.title+=" · 此篇只在自由图谱中展示";
		}
		trail.lastElementChild.setAttribute("aria-current","true");
		trail.scrollLeft=trail.scrollWidth;
		ask.hidden=!!n||!scope;
		if(!ask.hidden)
		{
			label_scope();
			ask.onclick=()=>questions.summary(scope_material(scope,model));
		}
		materials.mark();
	}
	function rebuild({edge,reset=true,locate=null,animate=true}={})
	{
		close();make_view(edge);breadcrumb();
		if(mode==="stars") show_stars({reset,locate,animate});
		else if(mode==="theory") render_theory();
		else show_free();
	}
	function set_edge(edge)
	{
		directory=chapterTable=false;
		selected=model.nodes[edge[1]];
		rebuild({edge,reset:false,animate:"focus"});
	}
	function remember(p)
	{
		if(selected&&p!==selected){history.push(selected.n.p);history=history.slice(-60);}
		selected=p;otherNote=null;directory=chapterTable=false;
	}
	function focus_note(p)
	{
		multi=[];
		lens=blank(p.c);
		if(direction!=="both") lens.direction=direction;
		else if(!p.basis.some(i=>model.nodes[i].c!==p.c)&&p.uses.some(i=>model.nodes[i].c!==p.c)) lens.direction="out";
	}
	function pick(p,locate=true,source)
	{
		close();remember(p);
		if(locate||mode==="theory") focus_note(p);
		if(mode==="theory")
		{
			make_view();breadcrumb();
			return render_theory({source});
		}
		rebuild({reset:false,locate:locate?p.id:null,animate:locate||"focus"});
	}
	function back()
	{
		close();
		directory=chapterTable=false;
		selected=model.by_path.get(history.pop());
		if(selected) focus_note(selected);
		make_view();breadcrumb();render_theory({});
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
				if(!previews.inspect(target?.hash===hash?target:$("star-map"),hash))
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
			const range=scope?.multi?scope:null;
			left.append(button(range?"所选课程":"全部课程","library",range?drill:courses),el("span",
				(range?.chosen||model.courses).length+" 门课 · "+number(range?.ids.size??model.ids.length)+" 篇 · "+
				number((range?.inside||model.edges).length)+" 条引用","sky-tally"));
			if(view.rows.length) right.append(button("跨课引用 "+view.rows.length,"compare",cross_list));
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
			const label=u&&group.c===home?"本课其他章":group.name;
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
		if(!view||!selected||mode!=="stars") return;
		const edge=item?.path?view.rows.find(p=>same(p,item.path)):
			item?.type==="note"?view.rows.find(p=>p.includes(item.id)):null;
		footer(edge||view.edge);
	}
	function footer(edge=view.edge)
	{
		const {rows}=view;
		dock.hidden=!selected&&!scope;
		dock.replaceChildren();dock.classList.toggle("has-edge",Boolean(edge));
		if(!selected)
		{
			if(!scope) return;
			const count=el("span",scope.ids.size+" 篇 · "+scope.inside.length+" 条内部引用","scope-count");
			const show=button("查看脉络","branch",()=>change("theory"));
			show.className="sky-primary";
			dock.append(count);
			if(rows.length) dock.append(button(rows.length+" 条引用","list",citations,"查看引用列表"));
			dock.append(show);
			return;
		}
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
		lastStar=signature();
		const empty=!model.ids.length;
		$("star-empty").hidden=!empty;
		$("star-zoom").hidden=tools.hidden=legend.hidden=empty;
		if(empty){dock.hidden=true;canvas.clear();return;}
		const move=opts.animate&&!reduced(),first=dock.hidden;
		const last=move?[...dock.querySelectorAll(".sky-end a")].map(a=>a.hash):[];
		const keep=opts.animate&&!scope?.multi&&!controlsView?.allowed&&controlsView&&["home","chapter","direction","example"].every(k=>controlsView[k]===view[k]);
		if(keep)
		{
			for(const b of legend.querySelectorAll("button"))
				b.setAttribute("aria-pressed",Number(b.dataset.band??-1)===view.peer);
		}
		else controls();
		footer();
		canvas.update(model,layouts.stars,view,opts);
		preview();materials.mark();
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
	function at_directory()
	{
		return directory||!selected&&!scope;
	}
	function show_directory()
	{
		close();
		directory=true;
		render_theory();
		breadcrumb();
		$("theory-index").focus({preventScroll:true});
	}
	directoryButton.onclick=show_directory;
	function resume_theory()
	{
		close();directory=false;
		breadcrumb();render_theory();
		directoryButton.focus({preventScroll:true});
	}
	function render_theory(move)
	{
		$("theory-field").dataset.direction=direction;
		if(at_directory())
		{
			const label=selected?.title||scope?.name;
			theory.catalog(model,label&&{label:label+(chapterTable?" · 章间关系":""),open:resume_theory});
		}
		else if(selected) theory.show(model,selected,history.length>0,move);
		else if(chapterTable&&scope.course&&!scope.unit) theory.chapters(model,scope);
		else theory.group(model,scope,move);
		preview();
	}
	function section_filter(unit)
	{
		return {name:unit.name,key:model.courses[unit.c].key,paths:new Set(unit.ids.map(i=>notes[i].p))};
	}
	function free_changed(note,keys,section)
	{
		if(mode!=="free"||mounting) return;
		const chosen=model.courses.filter(c=>keys.includes(c.key));
		const home=chosen.length===1?chosen[0]:note&&!note.kind?model.courses.find(c=>c.key===course_key(note)):null;
		const chapter=home?.units.find(i=>model.units[i].name===section?.name);
		const p=note&&model.by_path.get(note.p);
		if(p)
		{
			if(selected===p&&view?.selected===p.id&&direction===lens.direction){materials.mark();return;}
			if(selected!==p) remember(p);
			focus_note(p);
		}
		else
		{
			select_scope(home?.id??-1,chapter??-1,chosen.length>1?keys:[]);
			otherNote=note;
		}
		make_view();
		freeTarget=signature();
		breadcrumb();preview();materials.mark();
	}
	function show_free(source,force=false)
	{
		if(!free) free=full_graph(notes,layouts,link,icon,previews,{changed:free_changed,materials});
		const target=signature(),n=selected?.n||otherNote;
		if(force||!freeKey||freeTarget!==target) freeKey={};
		freeTarget=target;
		mounting=true;
		try
		{
			const keys=!n&&scope?scope.chosen.map(c=>c.key):[];
			const section=!n&&scope?.unit?section_filter(scope.unit):null;
			free.open(n,freeKey,direction,source,keys,section);
		}
		finally {mounting=false;}
		preview();materials.mark();
	}
	function change(next,p,force=false)
	{
		close();
		const moving=!force&&next!==mode&&!reduced();
		if(p&&p!==selected)
		{
			remember(p);focus_note(p);make_view();
		}
		if(next==="theory"&&!model.ids.length) next="stars";
		const source=moving&&selected?(mode==="theory"?middle($("theory-axis").firstElementChild):
			mode==="free"?free.anchor():canvas.anchor(selected.id)):null;
		canvas.leave();
		mode=next;
		if(p||force) directory=chapterTable=false;
		for(const b of tabs.children)
		{
			b.setAttribute("aria-pressed",b.dataset.view===mode);
			b.disabled=b.dataset.view==="theory"&&!model.ids.length;
		}
		$("star").hidden=mode!=="stars";
		$("lineage").hidden=mode!=="theory";
		$("scene").hidden=$("free-tools").hidden=mode!=="free";
		$("sky-search").hidden=mode==="free"||!model.ids.length;
		breadcrumb();
		if(mode==="free")
		{
			show_free(source,force);
			if(moving) reveal($("free-tools"),-7,180);
		}
		else if(mode==="theory") render_theory(moving?{source,entry:true}:null);
		else
		{
			const changed=lastStar!==signature();
			show_stars({reset:force||changed,locate:changed?selected?.id:null});
			if(moving)
			{
				canvas.arrive(source,selected?.id);
				if(!dock.hidden) reveal(dock,10,200);
			}
		}
	}
	let lastStar;
	for(const tab of tabs.children) tab.onclick=()=>
	{
		if(tab.dataset.view!==mode) change(tab.dataset.view);
		else if(mode==="theory"&&!at_directory()) show_directory();
	};
	function redraw()
	{
		canvas.colors(model);
		rail.catalog(model,notes);rail.context(scope);
		if(mode==="free") free.redraw();
		if(mode==="stars"&&model.ids.length){controls();footer();canvas.refresh();}
		if(mode==="theory") render_theory();
		materials.mark();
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
		selected=model.by_path.get(name);
		otherNote=library.get(otherNote?.p);
		history=history.filter(p=>model.by_path.has(p));
		multi=multi.filter(k=>model.courses.some(c=>c.key===k));
		const c=model.courses.find(c=>c.key===(home??(multi.length===1?multi[0]:null)));
		if(c)
		{
			lens.home=c.id;
			lens.chapter=c.units.find(i=>model.units[i].name===section?.name)??-1;
			lens.peer=model.bands.find(g=>model.courses[g.c].key===peer&&g.name===band?.name)?.id??-1;
			lens.example=model.by_path.get(example)?.id;
			if(lens.direction==="join"&&!c.examples.some(e=>e.id===lens.example)) lens.direction="in";
		}
		else lens=blank(-1);
		if(selected&&selected.c!==lens.home&&!edge) focus_note(selected);
		make_view(edge?.map(p=>model.by_path.get(p)?.id));
		free?.replace(notes,layouts,old=>
		{
			const u=model.units.find(u=>model.courses[u.c].key===old.key&&u.name===old.name);
			return u?section_filter(u):null;
		});
		refresh_materials();
		breadcrumb();
		if(mode==="free") return;
		if(!model.ids.length&&mode==="theory") change("stars");
		else if(mode==="stars") show_stars({});
		else render_theory();
	}
	function refresh_materials()
	{
		materials.update(questions.sources(),library);
		label_scope();
		if(mode==="stars") canvas.refresh();
		if(mode==="free") free.redraw();
	}
	function reference()
	{
		if(mode==="theory"&&at_directory()) return null;
		if(mode==="stars"&&view?.edge)
		{
			const [a,b]=view.edge.map(i=>model.nodes[i].n);
			return citation_url(b,a);
		}
		const n=selected?.n||otherNote;
		return n?note_url(n.p):null;
	}
	return {redraw,replace,reference,pause_preview,resume_preview,refresh_materials,leave(){close();canvas.leave();},set_direction(value)
	{
		direction=value;
		if(mode==="free") free.set_direction(value);
		else if(mode==="theory") $("theory-field").dataset.direction=value;
	},open(note,key,value,keys=[],chapter)
	{
		direction=value;
		if(entry===key)
		{
			if(mode==="free") show_free();
			else {redraw();preview();}
			return;
		}
		entry=key;
		const courses=model.courses.filter(c=>keys.includes(c.key)),c=courses.length===1?courses[0]:null;
		const section=c?.units.find(i=>model.units[i].name===chapter);
		select_scope(c?.id??-1,section??-1,courses.length>1?keys:[]);
		if(note)
		{
			selected=model.by_path.get(note.p);
			if(selected) focus_note(selected);
			else
			{
				const subject=model.courses.find(c=>c.key===course_key(note));
				if(subject) select_scope(subject.id);
				otherNote=note;
			}
		}
		make_view();
		change(note?"free":"stars",null,true);
	}};
}
