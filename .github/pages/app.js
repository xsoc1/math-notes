import {workspace} from "./panels.js";
import {paginate,sections,reading_position,block_at,heading_index,first_visible} from "./lecture.js";
import {catalog_view,elements,pretty} from "./catalog-view.js";
import {icon} from "./icons.js";
import {normalize,note_url} from "./common.js";
import {reader_data} from "./reader-data.js";
import {location_of,passage} from "./reading-context.js";
import {question_entry} from "./qa-host.js";
import {graph_layers,is_citation} from "./usage.js";
import {offline_controls,saved_html} from "./saved.js";
import {local_graph,direction_controls} from "./mini.js";
import {tracks,title,entry_title,reading_list,note_tone} from "./reading.js";
import {link_previews} from "./peek.js";
import {preview_key,preview_slot,target,section_nodes,excerpt,unpack} from "./preview.js";
import {reading_history} from "./recent.js";
import {favorites,statements,source_text} from "./favorites.js";

const $=id=>document.getElementById(id);
const {el,link}=elements(document);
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
let library,notes,layers,rev,files,graph,current,offline,questions,applyDirection,route_id=0;
const sources=new Map(),by_path=new Map();
const tree=$("tree");
let courses,groups,menu;
const close_tree=()=>{document.body.classList.remove("drawer");$("menu").setAttribute("aria-expanded","false");};
$("fold").onclick=()=>tree.querySelectorAll("details[open]").forEach(d=>d.open=false);
$("shade").onclick=close_tree;
$("menu").onclick=()=>
{
	desk.toggle_tree();
	const selected=tree.querySelector(".selected");
	if(selected) menu?.highlight_row(selected);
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

// Read-only context for an explicitly opened study tool.
// Callers pass either a visible pane (and optionally a range), or one link.
export function reading_context({pane="main",range,hash}={})
{
	if(hash)
	{
		if(range || !hash.startsWith("#note/")) return null;
		const n=linked_note(hash);
		const anchor=new URLSearchParams(hash.split("?")[1]).get("at");
		return n?location_of(n,rev,anchor || ""):null;
	}
	const side=pane==="reference";
	if(!side && pane!=="main") return null;
	const article=side?$("reference"):paper,n=side?other?.note:current;
	if(!n || article.closest("[hidden]") || snapshots.has(n) || by_path.get(n.p)?.version!==n.version) return null;
	const selection=range?passage(article,range):null;
	if(range && !selection) return null;
	const headings=side?[...article.querySelectorAll("h2,h3,h4")].filter(h=>!h.closest(".preview")):titles;
	const top=(side?side_scroll:scroll).getBoundingClientRect().top+(side?70:90);
	const h=headings[heading_index(headings,top)];
	const at=selection?.at || (h && h.getBoundingClientRect().top<=top?h.dataset.heading:"");
	return {...location_of(n,rev,at),pane,selection};
}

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
		if(pos.top) Object.assign(pos,reading_position(paper,scroll));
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
	activate(block,pane);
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
function pin_readers()
{
	function pin(article,pane,margin)
	{
		if(pane.scrollTop<=8 || article.closest("[hidden]")) return;
		const top=pane.getBoundingClientRect().top;
		const block=first_visible(article,top+margin+12);
		if(block) align_block(block,block.getBoundingClientRect().top-top,pane);
	}
	if(current) pin(paper,scroll,inset());
	if(other) pin($("reference"),side_scroll,0);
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
	const next=toc.children[heading_index(titles,top)];
	const prev=toc.querySelector(".here");
	if(next===prev) return;
	prev?.classList.remove("here");
	next?.classList.add("here");
	if(next && toc.scrollHeight>toc.clientHeight) next.scrollIntoView({block:"nearest"});
}
let tracking=false;
scroll.onscroll=()=>
{
	if(tracking) return;
	tracking=true;
	requestAnimationFrame(()=>{tracking=false;track();});
};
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
		const active=heading_index(heads,top);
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
			c.onclick=e=>
			{
				if(e.target.closest("a")) return;
				if(!c.parentElement.classList.toggle("folded")) activate(c,paper.id==="paper"?scroll:side_scroll);
			};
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
	local_graph(n,layers,$("mini"),direction);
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
// Observe a few layout boxes instead of thousands of placeholder formulas.
// Short articles keep precise per-equation intersections.
const observers=new WeakMap();
function activate(node,pane)
{
	const part=node.closest(".lecture-part");
	if(part) observers.get(pane)?.render(part);
}
function typeset(article,pane=scroll)
{
	observers.get(pane)?.observer.disconnect();
	observers.delete(pane);
	const parts=sections(article);
	const targets=parts || article.querySelectorAll("[data-eq]");
	if(!targets.length) return;
	const report=()=>
	{
		if(observers.get(pane)?.observer===observer) notify("公式排版未完成，请刷新页面重试");
	};
	const render=node=>
	{
		observer.unobserve(node);
		const fields=node.querySelectorAll("[data-eq]:not(.folded > :not(.call-title),.folded > :not(.call-title) *)");
		if(fields.length) fill_math(fields).catch(report);
	};
	const observer=new IntersectionObserver(entries=>
	{
		if(observers.get(pane)?.observer!==observer) return;
		const visible=entries.filter(e=>e.isIntersecting).map(e=>e.target);
		if(parts) visible.forEach(render);
		else if(visible.length)
		{
			for(const field of visible) observer.unobserve(field);
			fill_math(visible).catch(report);
		}
	},{root:pane,rootMargin:"800px"});
	observers.set(pane,{observer,render});
	for(const node of targets) observer.observe(node);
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
	const node=scroll.scrollTop>8 && first_visible(paper,top+12);
	const y=node && node.getBoundingClientRect().top-top;
	$("reader").classList.toggle("split",enabled);
	$("side").hidden=!enabled;
	desk.fit();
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
			paginate(article);
			for(const node of article.querySelectorAll("[id]"))
			{
				node.dataset.refId=node.id;
				node.removeAttribute("id");
			}
		}
		release(side_scroll);
		if(restore) side_stack.pop();
		else if(other && other.hash!==hash) side_stack.push({hash:other.hash,top:side_scroll.scrollTop,...reading_position($("reference"),side_scroll)});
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
		if(restore)
		{
			const block=block_at(article,restore.index);
			if(block) align_block(block,restore.offset,side_scroll);
			else side_scroll.scrollTop=restore.top;
		}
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
	observers.get(side_scroll)?.observer.disconnect();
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
		if(!cached) amend(n,article);
		bookmarks.mount(n,article,cached);
		if(!cached) paginate(article);
		titles=[];
		paper.replaceWith(article);
		paper=article;
		current=n;
		surroundings(n);
		menu.reveal(n);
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
		const block=block_at(paper,saved.index);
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
function register_note(n)
{
	n.name=normalize(n.title);
	n.tags=normalize([n.aliases,n.p,n.info].join(" "));
	n.back=[];
	by_path.set(n.p,n);
}
function use_catalog(next)
{
	library=next;
	rev=library.rev;
	notes=library.notes;
	by_path.clear();
	for(const n of notes) register_note(n);
	for(const n of notes) for(const id of n.links) notes[id].back.push(n.id);
	layers=graph_layers(notes);
	const reading=reading_list(notes);
	({courses,groups}=reading);
	menu=catalog_view(document,notes,by_path,reading);
}
let graph_rev,graph_request;
function graph_styles()
{
	const style=$("map-style");
	if(style.sheet) return;
	return new Promise((resolve,reject)=>
	{
		style.onload=resolve;
		style.onerror=()=>{style.removeAttribute("rel");reject(Error("maps.css"));};
		style.rel="stylesheet";
	});
}
function load_graph()
{
	if(graph && graph_rev===rev) return;
	if(!graph_request) graph_request=Promise.all([import($("map-code").href),files.index("graph.json"),graph_styles()]).then(async ([{graph_views},layouts])=>
	{
		// Lazy code and styles can finish after a catalog change.
		if(layouts.version!==library.indexes["graph.json"]) layouts=await files.index("graph.json");
		if(graph) graph.replace(layers,layouts);
		else graph=graph_views(layers,layouts,{link,el,icon,previews,questions,applyDirection});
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
	bookmark_index=null;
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
	else if(current && current.p===note_path(location.hash)) menu.reveal(current);
	else if(previous && previous.p===note_path(location.hash)) route(true);
	finder?.replace(library);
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
	const reuse=selected && catalog_hash===location.hash;
	if(!reuse)
	{
		if(selected) menu.draw(root,key,index);
		else
		{
			if(root.dataset.edition!==rev) menu.draw(root);
			root.querySelector(".banner").prepend(surface());
		}
		delete root.dataset.edition;
		root.querySelector(".catalog-path button").onclick=$("toggle").onclick;
		$("browse-offline").onclick=()=>selected?offline.open(key,index):offline.open();
		catalog_hash=location.hash;
	}
	document.title=(selected?title(key)+" · "+tracks[index]:"仓库总览")+" · 数学笔记";
	$("read").href=selected?location.hash:"#home";
	menu.highlight_row(selected?menu.section(key,index):$("home"));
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
	if(!show){questions?.endPick();graph?.leave();}
	$("reader").hidden=show;
	$("graph").hidden=!show;
	$("read").classList.toggle("active",!show);
	$("network").classList.toggle("active",show);
	document.body.classList.toggle("graph-mode",show);
	if(show) desk.refresh();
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
			if(!graph) $("graph").setAttribute("aria-busy","true");
			try {await load_graph();}
			finally {if(id===route_id) $("graph").removeAttribute("aria-busy");}
			if(id!==route_id) return;
			const subject=new URLSearchParams(location.hash.split("?")[1]);
			graph.open(by_path.get(path),key,direction,subject.getAll("course"),subject.get("chapter"));
			if(questions.picking()) graph.refresh_materials();
			return;
		}
		const catalog=!location.hash || location.hash==="#home" || location.hash.startsWith("#course/");
		$("reader").classList.toggle("browsing",catalog);
		$("catalog").hidden=!catalog;
		$("sheet").hidden=catalog;
		desk.refresh();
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
			menu.reveal(n);
			$("read").href=note_url(n.p);
		}
		const at=new URLSearchParams(location.hash.split("?")[1]).get("at");
		// Explicit citations and normal page turns keep their own destinations.
		const last=journal.restore(n.p,id===1 && (!at || previous));
		await open_note(n,at,id,key,saved || last);
		if(id===route_id)
		{
			document.title=n.title+" · 数学笔记";
			questions.route();
		}
	}
	catch(e)
	{
		if(id!==route_id) return;
		if(!(e instanceof Unavailable)) {console.error(e);notify("加载失败，请刷新页面重试");return;}
		close_side();
		catalog_hash=null;
		$("sheet").hidden=true;
		desk.refresh();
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
const modal=$("modal"),query=$("query");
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
const desk=workspace({pin:pin_readers,previews,questions:()=>questions,graphView:()=>graph});
let finder;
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
		if(a.closest(".folded > :not(.call-title)")) continue;
		const part=a.closest(".lecture-part")?.getBoundingClientRect();
		const rect=part && (part.bottom<0 || part.top>innerHeight)?part:a.getBoundingClientRect();
		if(!rect.height) continue;
		const distance=Math.abs(rect.top-top);
		if(!refs.has(n) || refs.get(n).distance>distance) refs.set(n,{n,href:a.hash,distance});
	}
	return [...refs.values()].sort((a,b)=>a.distance-b.distance).slice(0,10);
}
async function open_search(side=false)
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
	if(!finder)
	{
		$("hint").textContent="正在打开搜索…";
		try
		{
			const {search_panel}=await import($("search-code").href);
			finder??=search_panel({library,files,by_path,el,link,previews,nearby,notify,go(hash,word)
			{
				if(modal.dataset.side) return compare_note(hash);
				match=word||"";
				if(location.hash===hash) route();else location.hash=hash;
			}});
		}
		catch { $("hint").textContent="搜索加载失败，请刷新页面重试";return; }
	}
	if(modal.open) finder.open();
}
$("search").onclick=()=>open_search();
$("close").onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal) modal.close();};
document.addEventListener("keydown",e=>
{
	if(e.key==="Escape" && !e.defaultPrevented && !document.querySelector("dialog[open]"))
	{
		if(e.target.closest("#qa-panel,#desk-qa")) return;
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
	delete document.documentElement.dataset.opening;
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
	applyDirection=direction_controls(value=>
	{
		direction=value;
		previews.interrupt();
		if(current) local_graph(current,layers,$("mini"),direction);
		if(!$("graph").hidden) graph?.set_direction(direction);
	});
	offline=offline_controls({rev,by_path,courses,groups,el,icon,link,notify,snapshot,removed:forget_snapshot,check_edition});
	journal=reading_history({by_path,position,el,icon,link,label:n=>pretty(entry_title(n))});
	questions=question_entry({
		context:reading_context,by_path,notify,compare:compare_note,
		graph:()=>graph?.reference(),interrupt:()=>previews.interrupt(),
		async equations()
		{
			const rows=await files.index("search.json");
			return {rows,notes,edition:rev};
		},
		async body(n)
		{
			const root=await note_body(n);
			if(snapshots.has(n) || by_path.get(n.p)?.version!==n.version) throw Error("stale");
			return root;
		},
		layout:desk.layout,refresh()
		{
			desk.refresh();
			graph?.refresh_materials();
		},
		inspect:hash=>previews.inspect($("graph"),hash),
		clearPreview:()=>previews.dismiss()
	});
	$("show-favorites").disabled=false;
	addEventListener("hashchange",()=>route(true));
	await route();
	check_edition();
}
start().catch(e=>{console.error(e);notify("笔记索引未加载，请刷新重试。");});
