import {normalize,note_url} from "./common.js";
import {reader_data} from "./reader-data.js";
import {ranked,search_row,snippet} from "./search.js";
import {is_citation} from "./usage.js";
import {offline_library} from "./offline.js";
import {saved_html} from "./downloads.js";
import {local_graph,direction_controls} from "./graph.js";
import {tracks,subject,title,entry_title,reading_list,note_tone} from "./reading.js";
import {link_previews} from "./peek.js";
import {preview_key,preview_slot,target,section_nodes,excerpt,unpack} from "./preview.js";
import {reading_history} from "./recent.js";
import {favorites,statements,source_text} from "./favorites.js";

const $=id=>document.getElementById(id);
const icons={
	play:"M6 4v16l13-8Z",pause:"M8 5v14M16 5v14",
	orbit:"M20 9a8.5 8.5 0 1 1-4.5-5M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM21 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM4 15c-5 8 9 3 17-3",
	branch:"M7 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm0 14a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm15-7a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM7 5c5 0 3 7 9 7M7 19c5 0 3-7 9-7",
	target:"M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM12 1v3m0 16v3M1 12h3m16 0h3",
	quote:"M4 5v14M9 6h11M9 12h11M9 18h7",
	forward:"M3 12h17m-7-7 7 7-7 7",back:"m10 5-7 7 7 7M4 12h16",
	split:"M3 4h18v16H3ZM12 4v16M6 8h3M6 12h3m6-4h3m-3 4h3",
	download:"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
	check:"m5 12 4 4L19 6",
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
let notes,rev,files,graph,current,offline,route_id=0;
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
	box.dataset.branch=(parent.closest("details")?.dataset.branch||"")+"/"+label;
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
	const opened=new Set(Array.from(tree.querySelectorAll("details[open]"),d=>d.dataset.branch));
	const top=tree.scrollTop;
	tree.replaceChildren();
	section_rows.clear();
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
	$("note-count").textContent=notes.length.toLocaleString("en-US")+" 篇笔记";
	if(opened.size)
		for(const box of tree.querySelectorAll("details")) if(opened.has(box.dataset.branch)) box.open=true;
	tree.scrollTop=top;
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
const scroll=$("scroll"),side_scroll=$("side-scroll"),toc=$("toc");
let paper=$("paper");
const snapshots=new Set();
class Unavailable extends Error {}
async function load_body(n)
{
	const read=async ()=>
	{
		const saved=await saved_html(n.p).catch(()=>null);
		if(saved) snapshots.add(n);
		return saved && {html:saved};
	};
	if(!navigator.onLine)
	{
		const saved=await read();
		if(saved) return saved;
	}
	else if(navigator.serviceWorker?.controller)
	{
		const local=await saved_html(n.p,n.version).catch(()=>null);
		if(local) return {html:local,version:n.version};
	}
	try {return await files.body(n);}
	catch(error)
	{
		const saved=await read();
		if(saved) return saved;
		throw new Unavailable(n.title,{cause:error});
	}
}
async function content(note)
{
	if(!sources.has(note))
	{
		if(sources.size>30) sources.delete(sources.keys().next().value);
		sources.set(note,load_body(note).catch(e=>{sources.delete(note);throw e;}));
	}
	return (await sources.get(note)).html;
}
function note_path(hash)
{
	const [path]=hash.slice(6).split("?");
	return decodeURIComponent(path)+".md";
}
const linked_note=hash=>by_path.get(note_path(hash));
function warm_note(n)
{
	if(!n || navigator.connection?.saveData || n===current || recent.has(n.id) || sources.has(n)) return;
	content(n).catch(()=>{});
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
		pos.chapters=Array.from($("catalog").querySelectorAll("details[open]"),d=>d.querySelector("summary b").textContent);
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
// Late equations can move the page above the current proof. Interacting with
// the other reader or its outline should not release this pane's anchor.
const pins=new Map();
function release(pane)
{
	pins.get(pane)?.disconnect();
	pins.delete(pane);
}
for(const pane of [scroll,side_scroll])
	for(const event of ["wheel","touchstart","pointerdown","keydown"])
		pane.addEventListener(event,()=>release(pane),{passive:true,capture:true});
function align_block(block,offset,pane=scroll)
{
	release(pane);
	const align=()=>
	{
		const delta=block.getBoundingClientRect().top-pane.getBoundingClientRect().top-offset;
		if(Math.abs(delta)>=.5) pane.scrollTop+=delta;
	};
	align();
	const lock=new ResizeObserver(align);
	lock.observe(pane===scroll?$("sheet"):$("reference"));
	pins.set(pane,lock);
}
const inset=()=>$("pathbar").offsetHeight;
function jump(node,pane=scroll)
{
	if(!node) return notify("没有找到该段落，已打开笔记");
	for(let box=node.closest(".folded");box;box=box.parentElement.closest(".folded")) box.classList.remove("folded");
	align_block(node,pane===scroll?inset()+24:24,pane);
	node.classList.remove("flash");
	requestAnimationFrame(()=>node.classList.add("flash"));
}
async function note_body(note)
{
	const tmp=el("template");
	tmp.innerHTML=await content(note);
	return tmp.content;
}
// Overlap the math font cascade and the one excerpt request with the pause.
// Leave DOM creation until the user has actually settled on this target.
const packs=new Map();
function preview_pack(note,slot,needed)
{
	const name=note.previewKey+"-"+slot;
	if(!packs.has(name))
	{
		// No new request for sections already loaded by the reader.
		if(snapshots.has(note) || !navigator.onLine || sources.has(note) && needed.every(name=>batches.has(name))) return;
		if(packs.size>=16) packs.delete(packs.keys().next().value);
		const loading=files.pack(note,slot).catch(()=>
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
	const slot=note.previews && !section?.startsWith("引用:") && preview_slot(key,note.previews.length);
	const hint=note.previews?.[slot];
	const [fonts,...needed]=hint || [note.fonts];
	const pack=hint?preview_pack(note,slot,needed):warm_note(note);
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
	const root=await note_body(note);
	const entries=[...statements(root,note)];
	const {nodes,selected,more}=excerpt(root,entries,section,section && target(root,section));
	const part=document.createDocumentFragment();
	part.append(...nodes);
	return {part,entries,selected,more};
}
async function preview(a)
{
	const note=linked_note(a.hash);
	if(!note) return;
	const root=await note_body(note),section=a.dataset.section;
	const nodes=section?[...section_nodes(target(root,section))]:[...root.childNodes];
	if(!nodes.length) return;
	const box=el("div","","preview");
	box.append(...nodes);
	a.after(box);
	a.dataset.ready="1";
}
async function snapshot(n,signal)
{
	// Bulk downloads should not fill or evict the reader's hot article cache.
	let source=await sources.get(n);
	if(!source || snapshots.has(n)) source=await files.body(n,signal);
	// Reading the latest edition is fine, but do not label it as an older
	// offline snapshot or combine it with that edition's search index.
	if(source.version!==n.version) throw Error("changed");
	const {html}=source;
	if(!html.includes('class="embed"')) return html;
	const tmp=el("template");
	tmp.innerHTML=html;
	const links=[...tmp.content.querySelectorAll("a.embed:not([data-ready])")];
	await Promise.all(links.map(preview));
	if(links.some(a=>!a.dataset.ready || snapshots.has(linked_note(a.hash)))) throw Error("missing embed");
	return tmp.innerHTML;
}
function forget_snapshot(n)
{
	if(!snapshots.delete(n)) return;
	sources.delete(n);
	recent.delete(n.id);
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
let titles=[];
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
function build_outline(article,n,list)
{
	list.replaceChildren();
	let headings=[...article.querySelectorAll("h2,h3,h4")].filter(h=>!h.closest(".preview"));
	if(headings.length>30) headings=headings.filter(t=>t.tagName!=="H4");
	for(const h of headings)
	{
		const row=el("a","",h.tagName);
		row.href=note_url(n.p,h.dataset.heading);
		// Reuse typeset math, never nest a heading's links or bookmark controls.
		const copy=h.cloneNode(true);
		for(const node of copy.querySelectorAll("button,.i")) node.remove();
		for(const a of copy.querySelectorAll("a")) a.replaceWith(...a.childNodes);
		row.append(...copy.childNodes);
		if(!row.querySelector(".formula")) row.title=row.textContent;
		list.append(row);
	}
	return headings;
}
function outline(n)
{
	titles=build_outline(paper,n,toc);
	$("outline").hidden=!titles.length;
	$("show-outline").hidden=!titles.length;
}
function show_outline(side)
{
	previews.dismiss();
	const panel=$("contents"),list=$("contents-list");
	const heads=side?build_outline($("reference"),other.note,list):titles;
	if(!side) list.replaceChildren(...[...toc.children].map(row=>row.cloneNode(true)));
	else
	{
		const top=$("side-scroll").getBoundingClientRect().top+70;
		const active=heads.findLastIndex(h=>h.getBoundingClientRect().top<=top);
		list.children[Math.max(0,active)]?.classList.add("here");
	}
	$("contents-title").lastChild.textContent=side?"对照笔记目录":"本页目录";
	list.onclick=e=>
	{
		const a=e.target.closest("a");
		if(!a || e.ctrlKey || e.metaKey) return;
		panel.close();
		if(side) {e.preventDefault();compare_note(a.hash);}
	};
	panel.showModal();
	list.querySelector(".here")?.scrollIntoView({block:"center"});
}
$("show-outline").onclick=()=>show_outline(false);
$("side-outline").onclick=()=>show_outline(true);
$("contents-close").onclick=()=>$("contents").close();
$("contents").onclick=e=>{if(e.target===$("contents")) $("contents").close();};
function amend(n,paper)
{
	let h=paper.querySelector("h1");
	if(!h) {h=el("h1",n.title);paper.prepend(h);}
	if(n.kind)
	{
		let num="";
		if(h.firstChild?.nodeType===3)
			h.firstChild.data=pretty(h.firstChild.data.replace(/^([A-Z]*\d+(?:\.\d+)+[a-z]?)\s+/,(_,v)=>{num=v;return "";}));
		const meta=el("div","","meta");
		meta.append(el("span",n.kind,note_tone(n)),num);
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
	offline.show(n);
	$("read").href=note_url(n.p);
	$("source").href="https://github.com/xsoc1/math-notes/blob/main/"+n.p.split("/").map(encodeURIComponent).join("/");
	$("crumbs").replaceChildren();
	$("crumbs").dataset.title=pretty(n.title);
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
		script.onerror=()=>{math=null;reject(Error("MathJax"));};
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
			if(!field.isConnected || !field.hasAttribute("data-eq") || field.hasAttribute("data-source")) continue;
			field.dataset.source=field.textContent;
			if(!markup?.[index]) {missing.push(field);continue;}
			field.innerHTML=markup[index];
			field.removeAttribute("data-eq");
		}
		// Keep the placeholder while the fallback loads. Only expose source
		// if both the pre-rendered batch and the local renderer fail.
		if(missing.length)
		{
			try
			{
				await math_ready();
				await MathJax.typesetPromise(missing);
				MathJax.typesetClear(missing);
			}
			finally {for(const field of missing) field.removeAttribute("data-eq");}
		}
	}));
}
const observers=new WeakMap();
function typeset(article,pane=scroll)
{
	observers.get(pane)?.disconnect();
	const fields=article.querySelectorAll("[data-eq]");
	if(!fields.length) return;
	const local=new IntersectionObserver(entries=>
	{
		if(observers.get(pane)!==local) return;
		const visible=entries.filter(e=>e.isIntersecting).map(e=>e.target);
		for(const f of visible) local.unobserve(f);
		if(visible.length) fill_math(visible).catch(()=>{if(observers.get(pane)===local) notify("公式排版未完成，请刷新页面重试");});
	},{root:pane,rootMargin:"800px"});
	observers.set(pane,local);
	for(const node of fields) local.observe(node);
}
async function article_for(n,id,valid)
{
	const html=await content(n);
	if(!valid()) return;
	const article=el("article");
	article.id=id;
	article.innerHTML=html;
	await Promise.allSettled([...article.querySelectorAll("a.embed:not([data-ready])")].map(preview));
	if(valid()) return article;
}
function render_math(article,pane)
{
	typeset(article,pane);
	diagrams(article.querySelectorAll(".mermaid:not([data-processed])")).catch(()=>notify("图表未加载"));
}

// Changing the width of a long lecture should not move the reader to a
// different argument. Pin a visible paragraph instead of a scroll percentage.
function split_layout(enabled)
{
	if(enabled===!$("side").hidden) return;
	const top=scroll.getBoundingClientRect().top+inset();
	const node=scroll.scrollTop>8 && [...paper.children].find(b=>b.getBoundingClientRect().bottom>top+12);
	const y=node && node.getBoundingClientRect().top-top;
	$("reader").classList.toggle("split",enabled);
	$("side").hidden=!enabled;
	if(node) align_block(node,inset()+y);
}
let other,side_id=0;
const side_stack=[];
async function compare_note(hash,restore)
{
	const note=linked_note(hash);
	if(!note) return notify("对照笔记已移动");
	const id=++side_id;
	previews.dismiss();
	close_tree();
	try
	{
		const at=new URLSearchParams(hash.split("?")[1]).get("at");
		let article=$("reference");
		if(other?.note!==note)
		{
			article=await article_for(note,"reference",()=>id===side_id);
			if(!article) return;
			amend(note,article);
			bookmarks.mount(note,article,false,$("side-save"));
			for(const node of article.querySelectorAll("[id]"))
			{
				node.dataset.refId=node.id;
				node.removeAttribute("id");
			}
		}
		release(side_scroll);
		if(restore) side_stack.pop();
		else if(other && other.hash!==hash) side_stack.push({hash:other.hash,top:side_scroll.scrollTop});
		if(side_stack.length>50) side_stack.shift();
		$("side-back").hidden=!side_stack.length;
		$("side-title").textContent=pretty(note.title);
		$("side-title").href=hash;
		$("side-title").title="在主栏打开："+note.title;
		$("side-outline").hidden=!article.querySelector("h2,h3,h4");
		split_layout(true);
		if(other?.note!==note)
		{
			$("reference").replaceWith(article);
			render_math(article,side_scroll);
		}
		other={note,hash};
		if(restore) side_scroll.scrollTop=restore.top;
		else if(at) jump(target(article,at),side_scroll);
		else side_scroll.scrollTop=0;
	}
	catch {notify("未能打开对照笔记，请检查网络或离线副本");}
}
function close_side()
{
	side_id++;
	if(!other) return;
	previews.dismiss();
	release(side_scroll);
	observers.get(side_scroll)?.disconnect();
	observers.delete(side_scroll);
	split_layout(false);
	$("reference").replaceChildren();
	other=null;
	side_stack.length=0;
}
side_scroll.onclick=e=>
{
	const a=e.target.closest("a");
	if(!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
	if(a.hash.startsWith("#note/")) {e.preventDefault();compare_note(a.hash);}
	else if(a.hash.startsWith("#fn"))
	{
		e.preventDefault();
		jump(side_scroll.querySelector('[data-ref-id="'+CSS.escape(a.hash.slice(1))+'"]'),side_scroll);
	}
};
$("side-title").onclick=e=>{if(!e.ctrlKey && !e.metaKey) close_side();};
$("side-close").onclick=close_side;
$("side-back").onclick=()=>{const last=side_stack.at(-1);if(last) compare_note(last.hash,last);};
$("side-change").onclick=$("parallel").onclick=()=>open_search(true);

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
			article=await article_for(n,"paper",()=>id===route_id);
			if(!article) return;
			// A new catalog may have arrived while the body was in flight.
			// Use its neighbors and sidebar row, never the previous numeric ID.
			const active=by_path.get(n.p);
			if(!active || active.version!==n.version || active.kind!==n.kind)
			{
				match=keyword;
				return route(true);
			}
			n=active;
		}
		else recent.delete(n.id);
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
		if(!cached) amend(n,paper);
		bookmarks.mount(n,paper,cached);
		reveal(n);
		outline(n);
		render_math(paper);
		if(snapshots.has(n)) notify("正在阅读离线副本");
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
			const [sign,summary]=subject(key,courses.get(key));
			const mark=el("span",sign,"sign");
			mark.setAttribute("aria-hidden","true");
			name.append(el("h3",title(key)));
			if(summary) name.append(el("small",summary));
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
function register_note(n)
{
	n.name=normalize(n.title);
	n.tags=normalize([n.aliases,n.p,n.info].join(" "));
	n.back=[];
	by_path.set(n.p,n);
}
function use_catalog(library)
{
	rev=library.rev;
	notes=library.notes;
	by_path.clear();
	for(const n of notes) register_note(n);
	for(const n of notes) for(const id of n.links) notes[id].back.push(n.id);
	({courses,groups,extras}=reading_list(notes));
	directory();
}
let graph_rev,graph_request;
function load_graph()
{
	if(graph && graph_rev===rev) return;
	if(!graph_request) graph_request=Promise.all([import("./map-views.js"),files.index("graph.json")]).then(([{graph_views},layouts])=>
	{
		if(graph) graph.replace(notes,layouts);
		else graph=graph_views(notes,layouts,{link,el,icon,previews});
		graph_rev=rev;
	}).finally(()=>{graph_request=null;});
	return graph_request;
}
function apply_edition(added,library)
{
	const browsing=!$("reader").hidden && !$("catalog").hidden;
	const scrollState=browsing?position():null;
	const previous=current;
	previews.dismiss();
	use_catalog(library);
	sources.clear();
	snapshots.clear();
	recent.clear();
	full=bookmark_index=null;
	catalog_hash=null;
	offline.replace({rev,courses,groups});
	const next=previous && by_path.get(previous.p);
	current=next && next.version===previous.version && next.kind===previous.kind?next:null;
	// An unchanged article keeps its live DOM, typeset formulas and scroll position.
	if(current) surroundings(current);
	if(browsing) show_catalog(scrollState);
	else if(!$("graph").hidden)
	{
		if(graph) load_graph().catch(()=>notify("关系图谱更新失败，请重新打开图谱"));
	}
	else if(current && current.p===note_path(location.hash)) reveal(current);
	else if(previous && previous.p===note_path(location.hash)) route(true);
	if(modal.open)
	{
		search(true);
		load_index();
	}
	if(added.length && !document.querySelector("dialog[open]")) notify("目录已更新 · 新增 "+added.length+" 篇笔记");
}
function check_edition()
{
	if(!document.hidden && navigator.onLine && !document.documentElement.dataset.offline) return files.check();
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
	const download=el("button",selected?"离线下载":"离线阅读");
	download.id="browse-offline";
	download.setAttribute("aria-haspopup","dialog");
	download.insertAdjacentHTML("afterbegin",icon("download"));
	download.onclick=()=>selected?offline.open(key,index):offline.open();
	path.append(download);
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
	if(saved?.chapters)
		for(const d of root.querySelectorAll("details")) d.open=saved.chapters.includes(d.querySelector("summary b").textContent);
	scroll.scrollTop=saved?.top??(reuse?catalog_scroll:0);
}

async function route(restore=false)
{
	const id=++route_id;
	previews.dismiss();
	$("contents").close();
	if(!location.hash.startsWith("#note/")) close_side();
	release(scroll);
	save_position();
	const previous=history.state?.reading;
	const key=previous || performance.timeOrigin+":"+ ++serial;
	if(!previous) history.replaceState({...history.state,reading:key},"");
	const saved=restore?positions.get(key):null;
	if(!$("reader").hidden && !$("catalog").hidden) catalog_scroll=scroll.scrollTop;
	close_tree();
	const show=/^#graph(?:[/?]|$)/.test(location.hash);
	if(!show) graph?.leave();
	$("reader").hidden=show;
	$("graph").hidden=!show;
	$("read").classList.toggle("active",!show);
	$("network").classList.toggle("active",show);
	document.body.classList.toggle("graph-mode",show);
	previews.mode(show);
	try
	{
		const path=show?(location.hash.startsWith("#graph/")?decodeURIComponent(location.hash.slice(7)):null):
			location.hash.startsWith("#note/")?note_path(location.hash):null;
		if(path && !by_path.has(path))
		{
			await check_edition();
			if(id!==route_id) return;
		}
		else if(id>1 && (show || !path)) check_edition();
		if(show)
		{
			document.title="关系图谱 · 数学笔记";
			await load_graph();
			if(id!==route_id) return;
			const subject=new URLSearchParams(location.hash.split("?")[1]).get("course");
			graph.open(by_path.get(path),key,direction,subject);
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
		const n=by_path.get(path);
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
	catch(e)
	{
		if(id!==route_id) return;
		if(!(e instanceof Unavailable)) {console.error(e);notify("加载失败，请刷新页面重试");return;}
		close_side();
		catalog_hash=null;
		$("sheet").hidden=$("rail").hidden=true;
		$("reader").classList.add("browsing");
		const root=$("catalog"),saved=el("button","查看离线笔记"),retry=el("button","重试"),buttons=el("div","","recovery");
		saved.onclick=()=>offline.open();
		const outdated=e.cause?.message==="changed";
		if(outdated) retry.textContent="刷新阅读站";
		retry.onclick=()=>outdated?location.reload():route();
		buttons.append(saved,retry);
		root.hidden=false;
		root.replaceChildren(el("h1",e.message),el("p",outdated?"站点内容已更新，请刷新后打开这篇笔记。":"暂时无法连接阅读站，这篇笔记也没有离线副本。"),buttons);
		scroll.scrollTop=0;
		document.title=e.message+" · 暂时无法打开";
	}
}
const modal=$("modal"),query=$("query"),results=$("results");
let bookmark_index;
const bookmarks=favorites({by_path,el,icon,label:n=>pretty(entry_title(n)),notify,math_ready,async entries_index()
{
	if(bookmark_index) return bookmark_index;
	bookmark_index=await files.index("bookmarks.json");
	return bookmark_index;
}});
const previews=link_previews({
	linked_note,preview_content,prepare_preview,warm_note,bookmarks,fill_math,pretty,icon,compare_note,
	pinned:node=>pins.has(node)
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
// Offer the original targets near the current paragraph before asking the
// reader to search again. Do not turn a navigation backlink into a premise.
function nearby()
{
	const top=scroll.getBoundingClientRect().top+inset();
	const refs=new Map();
	for(const a of paper.querySelectorAll('a[href^="#note/"]'))
	{
		const n=linked_note(a.hash);
		if(!n || n===current || n.nav || !is_citation(a)) continue;
		const rect=a.getBoundingClientRect();
		if(!rect.height) continue;
		const distance=Math.abs(rect.top-top);
		if(!refs.has(n) || refs.get(n).distance>distance) refs.set(n,{n,href:a.hash,distance});
	}
	return [...refs.values()].sort((a,b)=>a.distance-b.distance).slice(0,10);
}
function search(extend=false)
{
	clearTimeout(search_timer);
	search_timer=null;
	if(modal.open && !extend) previews.dismiss();
	const terms=normalize(query.value).trim().split(" ").filter(Boolean);
	const hits=terms.length?ranked(notes,terms,full):modal.dataset.side?nearby():[];
	const hint=hits.length?"本篇引用":"快速访问";
	if(!terms.length && !hits.length) for(const n of [by_path.get("README.md"),by_path.get("跨主题阅读索引.md"),...notes.filter(n=>n.nav && n.title.includes("总览")).slice(0,4)])
		if(n) hits.push({n});
	$("hint").textContent=terms.length?(hits.length?hits.length+" 篇笔记":"没有匹配的笔记，试试更短的关键词")+(full?"":indexing?" · 正在检索正文…":" · 正文索引未加载"):hint;
	if(modal.dataset.side) $("hint").prepend("选择对照笔记 · ");
	// Title hits are usable before the full-text index arrives. Leave the
	// unchanged prefix in place so a pending hover or long press survives.
	const initial=extend?Math.max(30,results.childElementCount):30;
	let shown=0;
	if(extend) for(const row of results.children)
	{
		const n=hits[shown]?.n;
		if(!n || row.hash!==(hits[shown].href || note_url(n.p)) || hits[shown].word) break;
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
		for(const {n,word,zone,alias,href} of hits.slice(shown,end))
		{
			const row=link(n,""),title=el("b");
			if(href) row.href=href;
			title.append(paint(n.p==="README.md"?"仓库说明":n.title,terms.find(t=>n.name.includes(t))));
			const tag=alias?"别名匹配":n.nav?"目录":["陈述","正文","使用处"][zone];
			row.append(title,el("small",(tag?tag+" · ":"")+n.trail.join(" › ")));
			if(word)
			{
				const line=el("div","","snippet");
				const text=snippet(full[n.id][zone],word);
				if(text && text!=="…") {line.append(paint(text,word));row.append(line);}
			}
			row.onclick=e=>
			{
				if(e.ctrlKey||e.metaKey) return;
				e.preventDefault();modal.close();
				if(modal.dataset.side) return compare_note(row.hash);
				match=word||"";
				if(location.hash===row.hash) route();else location.hash=row.hash;
			};
			if(!shown++) row.classList.add("focused");
			results.append(row);
		}
	}
	more(initial);
	results.onscroll=()=>{if(results.scrollTop+results.clientHeight>results.scrollHeight-120) more();};
}
function open_search(side=false)
{
	if(!notes) return;
	modal.dataset.side=side?"1":"";
	query.placeholder=side?"搜索要并排阅读的笔记…":"搜索标题、别名、课程或正文…";
	if(side) query.value="";
	$("contents").close();
	$("recent").close();
	$("favorites").close();
	$("offline").close();
	previews.dismiss();
	modal.showModal();query.select();query.focus();
	check_edition();
	if(!side) load_index();
	search();
}
function load_index()
{
	if(!full && !indexing)
	{
		indexing=files.index("search.json").then(rows=>full=rows.map(search_row)).catch(()=>notify("正文索引加载失败，请重新搜索")).finally(()=>
		{
			indexing=null;
			if(modal.open && !search_timer) search(true);
		});
	}
}
$("search").onclick=()=>open_search();
$("close").onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal) modal.close();};
query.oninput=()=>{clearTimeout(search_timer);search_timer=setTimeout(search,90);load_index();};
query.onkeydown=e=>
{
	if(e.isComposing) return;
	if(e.key==="Enter" && search_timer) search();
	if(!results.children.length) return;
	const rows=results.children;
	if(e.key==="Enter") {e.preventDefault();rows[highlight].click();return;}
	if(!["ArrowDown","ArrowUp"].includes(e.key)) return;
	e.preventDefault();
	rows[highlight].classList.remove("focused");
	highlight=Math.max(0,Math.min(rows.length-1,highlight+(e.key==="ArrowDown"?1:-1)));
	rows[highlight].classList.add("focused");
	rows[highlight].scrollIntoView({block:"nearest"});
};
document.addEventListener("keydown",e=>
{
	if(e.key==="Escape" && !e.defaultPrevented && !document.querySelector("dialog[open]"))
	{
		if(other && !document.body.classList.contains("drawer")) close_side();
		else close_tree();
	}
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
	files=reader_data(lib,fetch,apply_edition);
	use_catalog(lib);
	document.addEventListener("visibilitychange",check_edition);
	addEventListener("focus",check_edition);
	addEventListener("online",()=>
	{
		delete document.documentElement.dataset.offline;
		for(const n of snapshots) forget_snapshot(n);
		check_edition();
	});
	const initial=location.hash.startsWith("#note/") && linked_note(location.hash);
	if(initial) content(initial).catch(()=>{});
	direction_controls(value=>
	{
		direction=value;
		previews.interrupt();
		if(current) local_graph(current,notes,$("mini"),direction);
		if(!$("graph").hidden) graph?.set_direction(direction);
	});
	offline=offline_library({rev,by_path,courses,groups,el,icon,link,notify,snapshot,removed:forget_snapshot,check_edition});
	journal=reading_history({by_path,position,el,icon,link,label:n=>pretty(entry_title(n))});
	$("show-favorites").disabled=false;
	addEventListener("hashchange",()=>route(true));
	await route();
	check_edition();
}
start().catch(e=>{console.error(e);paper.textContent="笔记索引未加载，请刷新重试。";});
