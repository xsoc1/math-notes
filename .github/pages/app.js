import {normalize,note_url} from "./common.js";
import {local_graph,full_graph,direction_controls} from "./graph.js?intent=4";
import {tracks,subjects,title,entry_title,reading_list} from "./reading.js?catalog=3";
import {link_previews} from "./peek.js?intent=4";
import {preview_key,preview_slot,target,section_nodes,excerpt,unpack} from "./preview.js";
import {reading_history} from "./recent.js";
import {favorites,statements,source_text} from "./favorites.js?math=1";

const $=id=>document.getElementById(id);
const icons={
	path:"M6 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm12 14a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM9 5h8a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h8",
	compare:"M16 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm6 0a7 7 0 1 1-14 0 7 7 0 1 1 14 0Z",
	book:"M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20",
	graph:"M14 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM8 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM22 16a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM6 15l4-7m3-1 4 6m-9 5 8-1",
	search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
	history:"M3 11a9 9 0 1 1 2.2 7M3 5v6h6M12 7v5l3 2",
	bookmark:"M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z",
	menu:"M3 6h18M3 12h18M3 18h18",
	moon:"M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z",
	sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
	github:"M12 1a11.2 11.2 0 0 0-3.54 21.83c.56.11.77-.24.77-.54v-2.1c-3.13.68-3.8-1.31-3.8-1.31-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.14.08 1.73 1.16 1.73 1.16 1.01 1.73 2.65 1.23 3.29.94.1-.73.39-1.23.71-1.51-2.5-.28-5.12-1.25-5.12-5.55 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.44.11-2.99 0 0 .95-.3 3.09 1.16a10.69 10.69 0 0 1 5.62 0c2.15-1.46 3.09-1.16 3.09-1.16.62 1.55.23 2.71.12 2.99a4.35 4.35 0 0 1 1.15 3.03c0 4.31-2.63 5.26-5.13 5.54.41.35.77 1.03.77 2.08v3.09c0 .3.2.66.78.54A11.2 11.2 0 0 0 12 1Z",
	page:"M5 3h9l5 5v13H5ZM14 3v6h5M9 13h6m-6 4h5",
	list:"M4 6h.1M4 12h.1M4 18h.1M9 6h12M9 12h12M9 18h12",
	links:"M10 7V4l-7 7 7 7v-4c6 0 9 1 11 6 0-8-3-12-11-13Z",
	library:"M4 4v16M9 4v16m5-15 6 14",fold:"m7 4 5 5 5-5M7 20l5-5 5 5",
	arrow:"m9 6 6 6-6 6",link:"M9 15l6-6M7 11l-2 2a4.3 4.3 0 1 0 6 6l2-2m-2-10 2-2a4.3 4.3 0 1 1 6 6l-2 2",
	panel:"M3 4h18v16H3ZM9 4v16",external:"M13 4h7v7m0-7L10 14M9 5H4v15h15v-5",
	expand:"M14 4h6v6m0-6-6 6M4 14v6h6m-6 0 6-6",plus:"M5 12h14m-7-7v14",minus:"M5 12h14",
	fit:"M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6",x:"M6 6l12 12M6 18 18 6",
	gem:"M3 9l5-5h8l5 5-9 11ZM3 9h18m-13 0 4 11 4-11-4-5Z"
};
const icon=name=>'<svg class="i '+name+'" viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[name]+'"/></svg>';
const el=(tag,text,cls)=>
{
	const e=document.createElement(tag);
	if(cls) e.className=cls;
	if(text) e.textContent=text;
	return e;
};
const link=(n,title=n.title)=>
{
	const a=el("a",title);
	a.href=note_url(n.p);
	a.title=n.p;
	return a;
};
for(const node of document.querySelectorAll("[data-icon]")) node.insertAdjacentHTML("afterbegin",icon(node.dataset.icon));
const dark=()=>document.documentElement.dataset.theme==="dark";
function sync_theme()
{
	$("theme").innerHTML=icon(dark()?"sun":"moon");
	document.querySelector('meta[name="theme-color"]').content=getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
}
sync_theme();
$("theme").onclick=()=>
{
	const theme=document.documentElement.dataset.theme=dark()?"light":"dark";
	try {localStorage.setItem("math-theme",theme);} catch {}
	sync_theme();
	graph?.redraw();
};
const request=async url=>
{
	const r=await fetch(url);
	if(!r.ok) throw Error(url+" "+r.status);
	return r;
};
let timer;
function notify(message)
{
	$("toast").textContent=message;
	$("toast").hidden=false;
	clearTimeout(timer);
	timer=setTimeout(()=>$("toast").hidden=true,2800);
}
let notes,rev,graph,current,route_id=0;
const sources=new Map(),by_path=new Map();
const pretty=s=>s.replace(/([a-zA-Z])(?=[\u3400-\u9fff])/g,"$1 ").replace(/([\u3400-\u9fff])(?=[a-zA-Z])/g,"$1 ");
const tree=$("tree");
const section_rows=new Map();
let courses,groups,extras;
function branch(parent,label,cls,mark)
{
	const box=el("details","",cls),summary=el("summary"),list=el("div");
	summary.innerHTML=icon("arrow")+(mark?icon(mark):"");
	summary.append(el("span",label));
	summary.title=label;
	box.append(summary,list);
	parent.append(box);
	return {summary,list};
}
function add_page(list,n,mark="page",cls="")
{
	const a=link(n,"");
	a.className=cls;
	const label=pretty(entry_title(n));
	a.title=label;
	a.innerHTML=icon(mark);
	a.append(el("span",label));
	list.append(a);
	n.row=a;
}
// Closed chapters need their names and breadcrumbs, not thousands of DOM nodes.
function chapter_pages(list,pages)
{
	const details=list.parentElement;
	function fill()
	{
		details.ontoggle=null;
		for(const n of pages)
		{
			add_page(list,n);
			delete n.show_chapter;
		}
	}
	for(const n of pages) n.show_chapter=fill;
	details.ontoggle=()=>{if(details.open) fill();};
}
function add_track(parent,key,track,index)
{
	if(!track.count) return;
	const {summary,list}=branch(parent,tracks[index],"track",index?"book":"library");
	const url=course_url(key,index);
	const jump=nav_link(url,String(track.count),"track-link");
	jump.title="查看"+title(key)+" · "+tracks[index]+"目录";
	jump.setAttribute("aria-label",jump.title);
	jump.insertAdjacentHTML("beforeend",icon("external"));
	summary.append(jump);
	section_rows.set(url,summary);
	for(const [name,pages] of track.sections)
	{
		const volume=track.volumes?.get(name);
		if(volume) list.append(el("div",volume.label+" · "+volume.subject,"volume"));
		const target=name?branch(list,pretty(name),"chapter").list:list;
		for(const n of pages) n.trail=[title(key),tracks[index],n.volume,pretty(name)].filter(Boolean);
		chapter_pages(target,pages);
	}
}
function directory()
{
	const home=nav_link("#home","仓库总览","pin");
	home.id="home";
	home.insertAdjacentHTML("afterbegin",icon("book"));
	tree.append(home);
	const cross=by_path.get("跨主题阅读索引.md");
	if(cross)
	{
		cross.trail=["仓库总览"];
		add_page(tree,cross,"graph","pin");
	}
	for(const group of groups)
	{
		tree.append(el("h3",group.label));
		for(const key of group.keys)
		{
			const {list}=branch(tree,title(key),"subject-row","book");
			courses.get(key).forEach((track,index)=>add_track(list,key,track,index));
		}
	}
	const other=branch(tree,"索引与配套资料","extras","library");
	const keys=new Set([...groups.flatMap(group=>group.keys),...extras.keys()]);
	for(const key of keys)
	{
		if(!extras.has(key)) continue;
		const target=key==="仓库"?other.list:branch(other.list,title(key),"chapter").list;
		for(const n of extras.get(key))
		{
			if(n===cross) continue;
			n.trail=key==="仓库"?["仓库总览"]:["索引与配套资料",title(key)];
			add_page(target,n);
		}
	}
	$("totals").append(notes.length.toLocaleString("en-US")+" 篇笔记");
}
function highlight_row(row)
{
	const last=tree.querySelector(".selected");
	last?.classList.remove("selected");
	last?.removeAttribute("aria-current");
	row.classList.add("selected");
	row.setAttribute("aria-current","page");
	for(let f=row.closest("details");f;f=f.parentElement.closest("details")) f.open=true;
	if(row.id==="home") tree.scrollTop=0;
	else row.scrollIntoView({block:"nearest"});
}
function reveal(n)
{
	n.show_chapter?.();
	highlight_row(n.row);
}
const close_tree=()=>document.body.classList.remove("drawer");
$("fold").onclick=()=>tree.querySelectorAll("details[open]").forEach(d=>d.open=false);
$("toggle").onclick=()=>document.body.classList.toggle("collapsed");
$("shade").onclick=close_tree;
$("menu").onclick=()=>
{
	document.body.classList.toggle("drawer");
	const selected=tree.querySelector(".selected");
	if(selected) highlight_row(selected);
};
$("copy").onclick=async()=>
{
	const href=location.hash?location.href:new URL(note_url(current.p),location.href).href;
	try {await navigator.clipboard.writeText(href);notify("已复制笔记链接");}
	catch {prompt("复制笔记链接",href);}
};
const scroll=$("scroll"),toc=$("toc");
let paper=$("paper");
const load_json=async path=>(await request(path+"?v="+rev)).json();
function content(id)
{
	if(!sources.has(id))
	{
		if(sources.size>30) sources.delete(sources.keys().next().value);
		sources.set(id,request("notes/"+id+".html?v="+rev).then(r=>r.text()).catch(e=>{sources.delete(id);throw e;}));
	}
	return sources.get(id);
}
function linked_note(hash)
{
	const [path]=hash.slice(6).split("?");
	return by_path.get(decodeURIComponent(path)+".md");
}
function warm_note(n)
{
	if(!n || navigator.connection?.saveData || n===current || recent.has(n.id) || sources.has(n.id)) return;
	content(n.id).catch(()=>{});
}
function warm_link(e)
{
	const a=e.target.closest('a[href^="#note/"]');
	if(!a) return;
	const note=linked_note(a.getAttribute("href"));
	// Tab and a possible touch hold should not download a whole lecture.
	if(!note?.previews || e.type==="pointerdown" && e.pointerType!=="touch") warm_note(note);
}
document.addEventListener("pointerdown",warm_link);
document.addEventListener("focusin",warm_link);

// Each visit has its own position, including repeated visits to the same URL.
history.scrollRestoration="manual";
const positions=new Map();
let visit,journal,serial=0;
function position()
{
	const pos={top:scroll.scrollTop};
	if(!$("catalog").hidden)
		pos.sections=Array.from($("catalog").querySelectorAll("details"),d=>d.open);
	else
	{
		pos.folds=Array.from(paper.querySelectorAll(".fold-call"),b=>b.closest(".call").classList.contains("folded"));
		const box=scroll.getBoundingClientRect();
		const block=document.elementsFromPoint(box.left+box.width/2,box.top+box.height/2).find(e=>e.parentElement===paper);
		if(block && pos.top)
		{
			pos.index=Array.prototype.indexOf.call(paper.children,block);
			pos.offset=block.getBoundingClientRect().top-box.top;
		}
	}
	return pos;
}
function save_position()
{
	if(!visit) return;
	const pos=position();
	positions.set(visit,pos);
	if(pos.folds) journal.leave(pos);
	visit=null;
}
// Keep the same line in view while late fonts, diagrams and lazy equations change the layout.
let pin;
function release()
{
	pin?.disconnect();
	pin=null;
}
for(const event of ["wheel","touchstart","pointerdown","keydown"])
	document.addEventListener(event,release,{passive:true,capture:true});
function align_block(block,offset)
{
	release();
	const align=()=>
	{
		const delta=block.getBoundingClientRect().top-scroll.getBoundingClientRect().top-offset;
		if(Math.abs(delta)>=1) scroll.scrollTop+=delta;
	};
	align();
	pin=new ResizeObserver(align);
	pin.observe($("sheet"));
}
function jump(node)
{
	if(!node) return notify("没有找到该段落，已打开笔记");
	for(let box=node.closest(".folded");box;box=box.parentElement.closest(".folded")) box.classList.remove("folded");
	align_block(node,28);
	node.classList.remove("flash");
	requestAnimationFrame(()=>node.classList.add("flash"));
}
async function note_body(id)
{
	const tmp=el("template");
	tmp.innerHTML=await content(id);
	return tmp.content;
}
// Overlap the math font cascade and the one excerpt request with the pause.
// Leave DOM creation until the user has actually settled on this target.
const packs=new Map();
function preview_pack(id,slot,needed)
{
	const prefix=rev+"-"+id+"-",name=prefix+slot;
	if(!packs.has(name))
	{
		// No new request for sections already loaded by the reader.
		if(sources.has(id) && needed.every(i=>batches.has(prefix+i))) return;
		if(packs.size>=16) packs.delete(packs.keys().next().value);
		const loading=request("previews/"+name+".json").then(r=>r.json()).catch(()=>
		{
			if(packs.get(name)===loading) packs.delete(name);
			return null;
		});
		packs.set(name,loading);
	}
	return packs.get(name);
}
async function prepare_preview(note,section)
{
	const key=preview_key(section);
	const slot=note.previews && preview_slot(key,note.previews.length);
	const hint=note.previews?.[slot];
	const [fonts,...needed]=hint || [note.fonts];
	const pack=hint?preview_pack(note.id,slot,needed):warm_note(note);
	if(fonts && !navigator.connection?.saveData)
		for(const face of [...fonts.split(" ").map(code=>"NCM-"+code),"NCM-ZERO","BRK"])
			document.fonts.load("16px MJX-"+face).catch(()=>{});
	return (await pack)?.[key];
}
async function preview_content(note,section,packet)
{
	if(packet?.html)
	{
		try {return unpack(el("template"),packet);}
		catch {} // A missing or damaged excerpt can still use the normal reader.
	}
	const root=await note_body(note.id);
	const entries=[...statements(root,note)];
	const {nodes,selected,more}=excerpt(root,entries,section,section && target(root,section));
	const part=document.createDocumentFragment();
	part.append(...nodes);
	return {part,entries,selected,more};
}
async function preview(a)
{
	const root=await note_body(Number(a.dataset.doc)),section=a.dataset.section;
	const nodes=section?[...section_nodes(target(root,section))]:[...root.childNodes];
	if(!nodes.length) return;
	const box=el("div","","preview");
	box.append(...nodes);
	a.after(box);
}
let diagram;
async function diagrams(nodes)
{
	if(!nodes.length) return;
	if(!diagram) diagram=new Promise((resolve,reject)=>
	{
		const script=el("script");
		script.onload=()=>
		{
			window.mermaid.initialize({startOnLoad:false,securityLevel:"strict",theme:"neutral"});
			resolve(window.mermaid);
		};
		script.onerror=reject;
		script.src="./mermaid.min.js";
		document.head.append(script);
	});
	const api=await diagram;
	await api.run({nodes,suppressErrors:true});
}
let titles=[],observer;
function track()
{
	const top=scroll.getBoundingClientRect().top+90;
	let lo=0,hi=titles.length;
	while(lo<hi)
	{
		const mid=(lo+hi)>>1;
		if(titles[mid].getBoundingClientRect().top<=top) lo=mid+1;
		else hi=mid;
	}
	const active=lo-1;
	const next=toc.children[Math.max(0,active)];
	const prev=toc.querySelector(".here");
	if(next===prev) return;
	prev?.classList.remove("here");
	next?.classList.add("here");
	if(next && toc.scrollHeight>toc.clientHeight) next.scrollIntoView({block:"nearest"});
}
scroll.onscroll=track;
function outline(n)
{
	toc.replaceChildren();
	titles=[...paper.querySelectorAll("h2,h3,h4")].filter(h=>!h.closest(".preview"));
	if(titles.length>30) titles=titles.filter(t=>t.tagName!=="H4");
	for(const h of titles)
	{
		const row=el("a","",h.tagName);
		row.href=note_url(n.p,h.dataset.heading);
		// Reuse typeset math, never nest a heading's links or bookmark controls.
		const copy=h.cloneNode(true);
		for(const node of copy.querySelectorAll("button,.i")) node.remove();
		for(const a of copy.querySelectorAll("a")) a.replaceWith(...a.childNodes);
		row.append(...copy.childNodes);
		if(!row.querySelector(".formula")) row.title=row.textContent;
		toc.append(row);
	}
	$("outline").hidden=!titles.length;
}
function amend(n)
{
	let h=paper.querySelector("h1");
	if(!h) {h=el("h1",n.title);paper.prepend(h);}
	if(n.kind)
	{
		let num="";
		if(h.firstChild?.nodeType===3)
			h.firstChild.data=pretty(h.firstChild.data.replace(/^([A-Z]*\d+(?:\.\d+)+[a-z]?)\s+/,(_,v)=>{num=v;return "";}));
		const meta=el("div","","meta");
		meta.append(el("span",n.kind,n.kind==="定义"?"blue":"gold"),num);
		h.before(meta);
	}
	for(const c of paper.querySelectorAll(".call-title"))
	{
		c.insertAdjacentHTML("afterbegin",icon("gem"));
		if(c.parentElement.classList.contains("folded"))
		{
			const btn=el("button","","fold-call");
			btn.title="展开或折叠";
			btn.innerHTML=icon("arrow");
			c.prepend(btn);
			c.onclick=e=>{if(!e.target.closest("a")) c.parentElement.classList.toggle("folded");};
		}
	}
}
function page_turns(n)
{
	const pager=$("pager");
	pager.replaceChildren();
	for(const rel of ["prev","next"])
	{
		const other=notes[n[rel]],prev=rel==="prev";
		const item=other?link(other,""):el("div");
		const label=el("span",prev?"上一篇":"下一篇");
		if(other)
		{
			item.rel=rel;
			if(other.volume && other.volume!==n.volume) label.append(" · "+other.volume);
			label.insertAdjacentHTML(prev?"afterbegin":"beforeend",icon("arrow"));
		}
		const text=other?pretty(entry_title(other)):(prev?"已是首篇":"已是末篇");
		item.append(label,el("div",text));
		pager.append(item);
	}
}
let direction="both";
function surroundings(n)
{
	$("read").href=note_url(n.p);
	$("source").href="https://github.com/xsoc1/math-notes/blob/main/"+n.p.split("/").map(encodeURIComponent).join("/");
	$("crumbs").replaceChildren();
	for(const s of n.trail)
	{
		if($("crumbs").children.length) $("crumbs").insertAdjacentHTML("beforeend",icon("arrow"));
		$("crumbs").append(el("span",s));
	}
	$("expand").href=$("focus-graph").href="#graph/"+encodeURIComponent(n.p);
	local_graph(n,notes,$("mini"),direction);
	page_turns(n);
	const foot=$("backlinks");
	foot.replaceChildren();
	$("incoming").hidden=foot.hidden=!n.back.length;
	$("incoming").innerHTML=icon("links")+"反向链接 · "+n.back.length;
	$("incoming").onclick=()=>foot.scrollIntoView({block:"start"});
	foot.append(el("b","反向链接 · "+n.back.length));
	for(const id of n.back)
	{
		const a=link(notes[id]);
		a.append(el("small",notes[id].course));
		foot.append(a);
	}
}
let match="";
let math;
function math_ready()
{
	if(!math) math=new Promise((resolve,reject)=>
	{
		const script=el("script");
		script.onload=()=>resolve(window.MathJax.startup.promise);
		script.onerror=reject;
		script.src="./mathjax/tex-chtml.js";
		document.head.append(script);
	});
	return math;
}
// Load only the batches near the reader. Previews and the article can
// request the same batch concurrently, including formulas in embeds.
const batches=new Map();
async function fill_math(fields)
{
	const groups=new Map();
	for(const field of fields)
	{
		const [name,index]=field.dataset.eq.split(":");
		if(!groups.has(name)) groups.set(name,[]);
		groups.get(name).push([field,index]);
	}
	await Promise.all(Array.from(groups,async ([name,items])=>
	{
		if(!batches.has(name))
		{
			if(batches.size>=12) batches.delete(batches.keys().next().value);
			batches.set(name,request("notes/"+name+".json").then(r=>r.json()).catch(()=>{batches.delete(name);return null;}));
		}
		const markup=await batches.get(name);
		const missing=[];
		for(const [field,index] of items)
		{
			if(!field.isConnected || !field.hasAttribute("data-eq")) continue;
			field.dataset.source=field.textContent;
			field.removeAttribute("data-eq");
			if(markup?.[index]) field.innerHTML=markup[index];
			else missing.push(field);
		}
		// A failed batch still has its original TeX available.
		if(missing.length)
		{
			await math_ready();
			await MathJax.typesetPromise(missing);
			MathJax.typesetClear(missing);
		}
	}));
}
function typeset(article)
{
	const fields=article.querySelectorAll("[data-eq]");
	if(!fields.length) return;
	const local=new IntersectionObserver(entries=>
	{
		if(observer!==local) return;
		const visible=entries.filter(e=>e.isIntersecting).map(e=>e.target);
		for(const f of visible) local.unobserve(f);
		if(visible.length) fill_math(visible).catch(()=>{if(observer===local) notify("公式排版未完成，请刷新页面重试");});
	},{root:scroll,rootMargin:"800px"});
	observer=local;
	for(const node of fields) local.observe(node);
}
// Reattach recent articles with their finished formulas, images and diagrams.
const recent=new Map();
async function open_note(n,at,id,key,saved)
{
	const keyword=match;match="";
	if(current!==n)
	{
		let article=recent.get(n.id);
		const cached=Boolean(article);
		if(!article)
		{
			const html=await content(n.id);
			if(id!==route_id) return;
			article=el("article");
			article.id="paper";
			article.innerHTML=html;
			await Promise.allSettled([...article.querySelectorAll("a.embed")].map(preview));
			if(id!==route_id) return;
		}
		else recent.delete(n.id);
		observer?.disconnect();
		observer=null;
		if(current)
		{
			window.MathJax.typesetClear?.([paper]);
			paper.querySelectorAll(".flash").forEach(node=>node.classList.remove("flash"));
			recent.set(current.id,paper);
			if(recent.size>4) recent.delete(recent.keys().next().value);
		}
		titles=[];
		paper.replaceWith(article);
		paper=article;
		current=n;
		surroundings(n);
		if(!cached) amend(n);
		bookmarks.mount(n,paper,cached);
		reveal(n);
		outline(n);
		typeset(paper);
		diagrams(paper.querySelectorAll(".mermaid:not([data-processed])")).catch(()=>notify("图表未加载"));
	}
	visit=key;
	if(saved)
	{
		paper.querySelectorAll(".fold-call").forEach((btn,i)=>
		{
			if(i<saved.folds.length) btn.closest(".call").classList.toggle("folded",saved.folds[i]);
		});
		const block=paper.children[saved.index];
		if(block) align_block(block,saved.offset);
		else scroll.scrollTop=saved.top;
	}
	else if(at) jump(target(paper,at));
	else if(keyword)
	{
		const item=[...paper.querySelectorAll("p,li,td,h2,h3,.call-title")].find(node=>normalize(source_text(node)).includes(keyword));
		if(item) jump(item);else scroll.scrollTop=0;
	}
	else scroll.scrollTop=0;
	track();
	journal.record(n.p);
}
$("sheet").onclick=e=>
{
	const a=e.target.closest("a");
	if(!a) return;
	if(a.hash.startsWith("#fn"))
	{
		e.preventDefault();
		jump($(a.hash.slice(1)));
	}
};
const course_url=(key,i)=>"#course/"+encodeURIComponent(key)+"/"+i;
const nav_link=(href,label,cls)=>
{
	const node=el("a",label,cls);
	node.href=href;
	return node;
};
function surface()
{
	const ns="http://www.w3.org/2000/svg";
	const svg=document.createElementNS(ns,"svg");
	svg.setAttribute("viewBox","0 0 410 140");
	svg.setAttribute("aria-hidden","true");
	svg.setAttribute("fill","none");
	svg.setAttribute("stroke","currentColor");
	svg.setAttribute("stroke-width","0.85");
	for(let j=0;j<=32;j++)
	{
		const t=j/32;
		const curve=document.createElementNS(ns,"path");
		const points=[];
		for(let k=0;k<=130;k++)
		{
			const u=k/130;
			const x=2+u*350+t*53;
			const y=72+27*(t-.5)+51*Math.sin(u*9-1.1+t*2.4)*Math.sin(Math.PI*u)+6*Math.cos(11*u+t*2.8);
			points.push(x.toFixed(1)+","+y.toFixed(1));
		}
		curve.setAttribute("d","M"+points.join(" "));
		curve.setAttribute("opacity",.2+.47*t);
		svg.append(curve);
	}
	return svg;
}
function overview(root)
{
	const banner=el("div","","banner");
	const count=notes.filter(n=>n.kind).length.toLocaleString("en-US");
	banner.append(surface(),el("h1","仓库总览"),el("p",courses.size+" 门课程  ·  "+count+" 篇结构化笔记  ·  "+notes.filter(n=>n.lecture!=null).length+" 篇讲义"));
	root.append(banner);
	for(const group of groups)
	{
		root.append(el("h2",group.label));
		for(const key of group.keys)
		{
			const row=el("div","","subject"),name=el("div","","subject-name");
			const [sign,summary]=subjects[key]||[key[0],""];
			const mark=el("span",sign,"sign");
			mark.setAttribute("aria-hidden","true");
			name.append(el("h3",title(key)),el("small",summary));
			row.append(mark,name);
			courses.get(key).forEach(({sections,count},i)=>
			{
				if(!count) return;
				const href=count===1?note_url(sections.values().next().value[0].p):course_url(key,i);
				const a=nav_link(href,tracks[i],i?"lectures":"structured");
				a.setAttribute("aria-label",title(key)+" · "+tracks[i]+" "+count+" 篇");
				a.insertAdjacentHTML("afterbegin",icon(i?"book":"library"));
				a.append(el("span",count+" 篇"));
				a.insertAdjacentHTML("beforeend",icon("arrow"));
				row.append(a);
			});
			root.append(row);
		}
	}
}
function volume_header(volume)
{
	const heading=el("h2","","volume");
	heading.append(el("span",volume.label+" · "+volume.subject),el("small",volume.count+" 篇"));
	const routes=volume.label==="上册"?"测度论 · 四条问题路线":"下册问题索引";
	const overview=by_path.get(volume.dir+"/"+volume.label+"总览.md");
	const problems=by_path.get(volume.dir+"/"+routes+".md");
	if(overview) heading.append(link(overview,volume.label+"总览"));
	if(problems) heading.append(link(problems,"问题索引"));
	return heading;
}
function course_view(root,key,index)
{
	const pair=courses.get(key);
	const track=pair[index];
	const tabs=el("div","","switcher");
	pair.forEach((list,i)=>
	{
		if(!list.count) return;
		const a=nav_link(course_url(key,i),tracks[i]+" · "+list.count+" 篇");
		if(i===index) a.setAttribute("aria-current","page");
		tabs.append(a);
	});
	root.append(el("h1",title(key)),tabs);
	for(const [name,pages] of track.sections)
	{
		const volume=track.volumes?.get(name);
		if(volume) root.append(volume_header(volume));
		let list=root;
		if(name)
		{
			const details=el("details"),summary=el("summary");
			summary.innerHTML=icon("arrow");
			summary.append(el("b",pretty(name)),el("small",pages.length+" 篇"));
			details.append(summary);
			root.append(details);
			list=details;
		}
		for(const n of pages)
		{
			const a=link(n,pretty(entry_title(n)));
			a.className="entry";
			a.insertAdjacentHTML("afterbegin",icon("page"));
			if(n.kind) a.append(el("small",n.kind));
			else a.insertAdjacentHTML("beforeend",icon("arrow"));
			list.append(a);
		}
	}
}
let catalog_hash,catalog_scroll=0;
function show_catalog(saved)
{
	const [,raw,track]=location.hash.split("/");
	const key=decodeURIComponent(raw||""),index=Number(track);
	const selected=courses.get(key)?.[index]?.count;
	const root=$("catalog");
	const path=el("div","","catalog-path");
	const toggle=el("button");
	toggle.title="切换侧栏";
	toggle.innerHTML=icon("panel");
	toggle.onclick=$("toggle").onclick;
	path.append(toggle);
	if(selected)
	{
		path.append(nav_link("#home","仓库总览"));
		path.insertAdjacentHTML("beforeend",icon("arrow"));
		path.append(el("span",title(key)));
	}
	else path.append(link(by_path.get("README.md"),"仓库说明"));
	const reuse=selected && catalog_hash===location.hash;
	if(!reuse)
	{
		root.replaceChildren(path);
		if(selected) course_view(root,key,index);
		else overview(root);
		catalog_hash=location.hash;
	}
	document.title=(selected?title(key)+" · "+tracks[index]:"仓库总览")+" · 数学笔记";
	$("read").href=selected?location.hash:"#home";
	highlight_row(selected?section_rows.get(course_url(key,index)):$("home"));
	if(saved) root.querySelectorAll("details").forEach((d,i)=>d.open=saved.sections[i]);
	scroll.scrollTop=saved?.top??(reuse?catalog_scroll:0);
}

async function route(restore=false)
{
	const id=++route_id;
	previews.dismiss();
	release();
	save_position();
	const previous=history.state?.reading;
	const key=previous || performance.timeOrigin+":"+ ++serial;
	if(!previous) history.replaceState({...history.state,reading:key},"");
	const saved=restore?positions.get(key):null;
	if(!$("reader").hidden && !$("catalog").hidden) catalog_scroll=scroll.scrollTop;
	close_tree();
	const show=/^#graph(?:\/|$)/.test(location.hash);
	$("reader").hidden=show;
	$("graph").hidden=!show;
	$("read").classList.toggle("active",!show);
	$("network").classList.toggle("active",show);
	document.body.classList.toggle("graph-mode",show);
	try
	{
		if(show)
		{
			document.title="关系图谱 · 数学笔记";
			const data=graph?null:await load_json("graph.json");
			if(id!==route_id) return;
			if(!graph) graph=full_graph(notes,data,link,icon,previews);
			graph.open(by_path.get(decodeURIComponent(location.hash.slice(7))),key,direction);
			return;
		}
		const catalog=!location.hash || location.hash==="#home" || location.hash.startsWith("#course/");
		$("reader").classList.toggle("browsing",catalog);
		$("catalog").hidden=!catalog;
		$("sheet").hidden=$("rail").hidden=catalog;
		if(catalog)
		{
			show_catalog(saved);
			visit=key;
			return;
		}
		const n=linked_note(location.hash);
		if(!n)
		{
			notify("笔记路径已变更，请搜索新位置");
			location.replace("#home");
			return;
		}
		if(current===n)
		{
			reveal(n);
			$("read").href=note_url(n.p);
		}
		const at=new URLSearchParams(location.hash.split("?")[1]).get("at");
		// Explicit citations and normal page turns keep their own destinations.
		const last=journal.restore(n.p,id===1 && (!at || previous));
		await open_note(n,at,id,key,saved || last);
		if(id===route_id) document.title=n.title+" · 数学笔记";
	}
	catch(e) {console.error(e);notify("加载失败，请刷新页面重试");}
}
const modal=$("modal"),query=$("query"),results=$("results");
const bookmarks=favorites({by_path,el,icon,label:n=>pretty(entry_title(n)),notify,math_ready});
const previews=link_previews({
	linked_note,preview_content,prepare_preview,warm_note,bookmarks,fill_math,pretty,icon,
	pinned:node=>node===scroll && Boolean(pin)
});
let full,indexing,search_timer,highlight=0;
function paint(text,word)
{
	const span=el("span");
	const pos=normalize(text).indexOf(word);
	if(pos<0||!word) span.textContent=text;
	else span.append(text.slice(0,pos),el("mark",text.slice(pos,pos+word.length)),text.slice(pos+word.length));
	return span;
}
function search(extend=false)
{
	clearTimeout(search_timer);
	search_timer=null;
	if(modal.open && !extend) previews.dismiss();
	const terms=normalize(query.value).trim().split(" ").filter(Boolean);
	const hits=[];
	if(terms.length)
	{
		for(const n of notes)
		{
			const body=full?.[n.id]||"";
			let score=0;
			for(const term of terms)
			{
				if(n.name===term) score+=150;
				else if(n.name.includes(term)) score+=100;
				else if(n.tags.includes(term)) score+=40;
				else if(body.includes(term)) score+=10;
				else {score=-1;break;}
			}
			if(score>0) hits.push({n,score:score+(n.kind?3:0)});
		}
		hits.sort((a,b)=>b.score-a.score||a.n.title.length-b.n.title.length);
	}
	else for(const n of [by_path.get("README.md"),by_path.get("跨主题阅读索引.md"),...notes.filter(n=>n.nav && n.title.includes("总览")).slice(0,4)])
		if(n) hits.push({n});
	$("hint").textContent=terms.length?(hits.length?hits.length+" 篇笔记":"没有匹配的笔记，试试更短的关键词")+(full?"":indexing?" · 正在检索正文…":" · 正文索引未加载"):"快速访问";
	// Title hits are usable before the full-text index arrives. Leave the
	// unchanged prefix in place so a pending hover or long press survives.
	const snippet=n=>terms.find(t=>!n.name.includes(t) && full?.[n.id]?.includes(t));
	const initial=extend?Math.max(30,results.childElementCount):30;
	let shown=0;
	if(extend) for(const row of results.children)
	{
		const n=hits[shown]?.n;
		if(!n || row.hash!==note_url(n.p) || snippet(n)) break;
		shown++;
	}
	if(!shown)
	{
		results.replaceChildren();
		results.scrollTop=highlight=0;
	}
	else
	{
		while(results.childElementCount>shown) results.lastElementChild.remove();
		if(highlight>=shown)
		{
			highlight=0;
			results.firstElementChild.classList.add("focused");
		}
	}
	function more(end=shown+30)
	{
		for(const {n} of hits.slice(shown,end))
		{
			const row=link(n,""),title=el("b");
			title.append(paint(n.p==="README.md"?"仓库说明":n.title,terms.find(t=>n.name.includes(t))));
			row.append(title,el("small",n.trail.join(" › ")));
			const body=full?.[n.id];
			const word=snippet(n);
			if(word)
			{
				const pos=body.indexOf(word),line=el("div","","snippet");
				const excerpt=body.slice(Math.max(0,pos-22),pos+75).replace(/\$\\square\$/g,"");
				line.append(paint(excerpt,word));
				row.append(line);
			}
			row.onclick=e=>
			{
				if(e.ctrlKey||e.metaKey) return;
				e.preventDefault();modal.close();match=word||"";
				if(location.hash===row.hash) route();else location.hash=row.hash;
			};
			if(!shown++) row.classList.add("focused");
			results.append(row);
		}
	}
	more(initial);
	results.onscroll=()=>{if(results.scrollTop+results.clientHeight>results.scrollHeight-120) more();};
}
function open_search()
{
	if(!notes) return;
	$("recent").close();
	$("favorites").close();
	previews.dismiss();
	modal.showModal();query.select();query.focus();
	if(!full && !indexing)
	{
		indexing=load_json("search.json").then(rows=>full=rows.map(normalize)).catch(()=>notify("正文索引加载失败，请重新搜索")).finally(()=>
		{
			indexing=null;
			if(modal.open && !search_timer) search(true);
		});
	}
	search();
}
$("search").onclick=open_search;
$("close").onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal) modal.close();};
query.oninput=()=>{clearTimeout(search_timer);search_timer=setTimeout(search,90);};
query.onkeydown=e=>
{
	if(e.isComposing || !results.children.length) return;
	const rows=results.children;
	if(e.key==="Enter") rows[highlight].click();
	if(!["ArrowDown","ArrowUp"].includes(e.key)) return;
	e.preventDefault();
	rows[highlight].classList.remove("focused");
	highlight=Math.max(0,Math.min(rows.length-1,highlight+(e.key==="ArrowDown"?1:-1)));
	rows[highlight].classList.add("focused");
	rows[highlight].scrollIntoView({block:"nearest"});
};
document.addEventListener("keydown",e=>
{
	if(e.key==="Escape" && !e.defaultPrevented) close_tree();
	if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k") {e.preventDefault();open_search();}
});
document.addEventListener("click",e=>
{
	if(e.defaultPrevented||e.ctrlKey||e.metaKey) return;
	const a=e.target.closest("a");
	if(a && a.href===location.href && a.hash) {e.preventDefault();route();}
});
async function start()
{
	const lib=await (await request($("library").href)).json();
	rev=lib.rev;
	notes=lib.notes;
	for(const n of notes)
	{
		n.name=normalize(n.title);
		n.tags=normalize([n.aliases,n.p,n.info].join(" "));
		n.back=[];
		by_path.set(n.p,n);
	}
	const initial=location.hash.startsWith("#note/") && linked_note(location.hash);
	if(initial) content(initial.id).catch(()=>{});
	for(const n of notes) for(const id of n.links) notes[id].back.push(n.id);
	direction_controls(value=>
	{
		direction=value;
		previews.dismiss();
		if(current) local_graph(current,notes,$("mini"),direction);
		if(!$("graph").hidden) graph?.set_direction(direction);
	});
	({courses,groups,extras}=reading_list(notes));
	directory();
	journal=reading_history({by_path,position,el,icon,link,label:n=>pretty(entry_title(n))});
	$("show-favorites").disabled=false;
	addEventListener("hashchange",()=>route(true));
	await route();
}
start().catch(e=>{console.error(e);paper.textContent="笔记索引未加载，请刷新重试。";});
