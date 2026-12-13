import {normalize,note_url,anchor_key} from "./common.js";
import {local_graph,full_graph} from "./graph.js";

const $=id=>document.getElementById(id);
const icons={
	book:"M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20",
	graph:"M14 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM8 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM22 16a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM6 15l4-7m3-1 4 6m-9 5 8-1",
	search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
	menu:"M3 6h18M3 12h18M3 18h18",
	moon:"M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z",
	sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
	github:"M12 1a11.2 11.2 0 0 0-3.54 21.83c.56.11.77-.24.77-.54v-2.1c-3.13.68-3.8-1.31-3.8-1.31-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.14.08 1.73 1.16 1.73 1.16 1.01 1.73 2.65 1.23 3.29.94.1-.73.39-1.23.71-1.51-2.5-.28-5.12-1.25-5.12-5.55 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.44.11-2.99 0 0 .95-.3 3.09 1.16a10.69 10.69 0 0 1 5.62 0c2.15-1.46 3.09-1.16 3.09-1.16.62 1.55.23 2.71.12 2.99a4.35 4.35 0 0 1 1.15 3.03c0 4.31-2.63 5.26-5.13 5.54.41.35.77 1.03.77 2.08v3.09c0 .3.2.66.78.54A11.2 11.2 0 0 0 12 1Z",
	folder:"M2 6a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z",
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
const sync_theme=()=>$("theme").innerHTML=icon(dark()?"sun":"moon");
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
const depth=name=>name.replace(/^\d+[_ ]+/,"").replaceAll("_"," ");
const pretty=s=>s.replace(/([a-zA-Z])(?=[\u3400-\u9fff])/g,"$1 ").replace(/([\u3400-\u9fff])(?=[a-zA-Z])/g,"$1 ");
const order=["泛函分析","拓扑学 Munkres","高等概率论","数学物理方程","李代数","SL谱理论","变分法","代数几何初步","2026浙大暑期学校","MATLAB","AI教学工程","结构化笔记","讲义"];
const rank=s=>order.includes(s)?order.indexOf(s):100;
function chapter(title)
{
	const match=title.match(/^第([一二三四五六七八九十])章/);
	return match?"一二三四五六七八九十".indexOf(match[1])+1:0;
}
const collator=new Intl.Collator("zh-CN",{numeric:true});
const tree=$("tree");
function directory()
{
	const root={folders:new Map(),pages:[]};
	for(const n of notes)
	{
		let group=root;
		for(const folder of n.p.split("/").slice(0,-1))
		{
			if(!group.folders.has(folder)) group.folders.set(folder,{folders:new Map(),pages:[]});
			group=group.folders.get(folder);
		}
		group.pages.push(n);
	}
	function branch(parent,group)
	{
		for(const [name,child] of [...group.folders].sort(([a],[b])=>rank(a)-rank(b)||collator.compare(a,b)))
		{
			const folder=el("details"),summary=el("summary"),title=el("span",depth(name));
			summary.innerHTML=icon("arrow")+icon("folder");
			summary.append(title);
			summary.title=depth(name);
			const children=el("div");
			folder.append(summary,children);
			parent.append(folder);
			branch(children,child);
		}
		group.pages.sort((a,b)=>a.seq-b.seq||chapter(a.title)-chapter(b.title)||collator.compare(a.title,b.title));
		for(const n of group.pages)
		{
			const row=link(n,"");
			row.innerHTML=icon("page");
			row.append(el("span",n.p==="README.md"?"仓库说明":pretty(n.title)));
			parent.append(row);
			n.row=row;
		}
	}
	branch(tree,root);
	const cross=by_path.get("跨主题阅读索引.md")?.row;
	if(cross)
	{
		cross.classList.add("pin");
		cross.querySelector("svg").remove();
		cross.insertAdjacentHTML("afterbegin",icon("graph"));
		tree.prepend(cross);
	}
	const home=nav_link("#home","仓库总览","pin");
	home.id="home";
	home.insertAdjacentHTML("afterbegin",icon("book"));
	tree.prepend(home);
	$("totals").append(notes.length.toLocaleString("en-US")+" 篇笔记");
}
function reveal(n)
{
	tree.querySelector(".selected")?.classList.remove("selected");
	n.row.classList.add("selected");
	for(let f=n.row.closest("details");f;f=f.parentElement.closest("details")) f.open=true;
	n.row.scrollIntoView({block:"nearest"});
}
const close_tree=()=>document.body.classList.remove("drawer");
$("fold").onclick=()=>tree.querySelectorAll("details[open]").forEach(d=>d.open=false);
$("toggle").onclick=()=>document.body.classList.toggle("collapsed");
$("shade").onclick=close_tree;
$("menu").onclick=()=>
{
	document.body.classList.toggle("drawer");
	if(current && $("catalog").hidden) reveal(current);
};
$("copy").onclick=async()=>
{
	const href=location.hash?location.href:new URL(note_url(current.p),location.href).href;
	try {await navigator.clipboard.writeText(href);notify("已复制笔记链接");}
	catch {prompt("复制笔记链接",href);}
};
const scroll=$("scroll"),paper=$("paper"),toc=$("toc");
const load_json=async path=>(await request(path+"?v="+rev)).json();
async function content(id)
{
	if(!sources.has(id))
	{
		if(sources.size>30) sources.delete(sources.keys().next().value);
		sources.set(id,request("notes/"+id+".html?v="+rev).then(r=>r.text()).catch(e=>{sources.delete(id);throw e;}));
	}
	return sources.get(id);
}
function target(root,at)
{
	const key=anchor_key(at);
	return [...root.querySelectorAll("[data-heading],[data-block],[data-alt]")].find(e=>!e.closest(".preview") &&
		(e.dataset.heading===key || e.dataset.alt===key || e.dataset.block?.toLowerCase()===key.toLowerCase()));
}
function jump(node)
{
	if(!node) return notify("没有找到该段落，已打开笔记");
	node.closest(".folded")?.classList.remove("folded");
	node.scrollIntoView({block:"start"});
	node.classList.remove("flash");
	requestAnimationFrame(()=>node.classList.add("flash"));
}
async function preview(a)
{
	const tmp=el("div"),box=el("div","","preview");
	tmp.innerHTML=await content(a.dataset.doc);
	const section=a.dataset.section;
	if(section)
	{
		const start=target(tmp,section);
		if(!start) return;
		let end=start.nextElementSibling;
		box.append(start);
		if(start.matches("h1,h2,h3,h4,h5,h6"))
		{
			while(end && (!end.matches("h1,h2,h3,h4,h5,h6") || end.tagName>start.tagName))
			{
				let next=end.nextElementSibling;
				box.append(end);end=next;
			}
		}
	}
	else box.append(...tmp.childNodes);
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
	let active=titles.findLastIndex(t=>t.getBoundingClientRect().top<=top);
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
		const row=el("a",h.textContent.replace(/[　\s]+/g," "),h.tagName);
		row.href=note_url(n.p,h.dataset.heading);
		row.title=row.textContent;
		row.onclick=e=>
		{
			if(e.ctrlKey||e.metaKey) return;
			e.preventDefault();
			history.pushState(null,"",row.href);
			jump(h);
		};
		toc.append(row);
	}
	$("outline").hidden=!titles.length;
	track();
}
function amend(n)
{
	let h=paper.querySelector("h1");
	if(!h) {h=el("h1",n.title);paper.prepend(h);}
	if(n.kind)
	{
		let num="";
		if(h.firstChild?.nodeType===3)
			h.firstChild.data=pretty(h.firstChild.data.replace(/^([A-Z]*\d+(?:\.\d+)+)\s+/,(_,v)=>{num=v;return "";}));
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
function surroundings(n)
{
	$("read").href=note_url(n.p);
	$("source").href="https://github.com/xsoc1/math-notes/blob/main/"+n.p.split("/").map(encodeURIComponent).join("/");
	$("crumbs").replaceChildren();
	const parts=n.p.split("/").slice(0,-1);
	for(const s of parts.length?parts:["仓库总览"])
	{
		if($("crumbs").children.length) $("crumbs").insertAdjacentHTML("beforeend",icon("arrow"));
		$("crumbs").append(el("span",depth(s)));
	}
	$("expand").href=$("focus-graph").href="#graph/"+encodeURIComponent(n.p);
	local_graph(n,notes,$("mini"));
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
async function typeset(id)
{
	const fields=paper.querySelectorAll(".formula");
	if(!fields.length) return;
	try
	{
		await window.MathJax.startup.promise;
		if(id!==route_id) return;
		if(fields.length<270) await MathJax.typesetPromise([...fields]);
		else
		{
			const local=new IntersectionObserver(entries=>
			{
				const visible=entries.filter(e=>e.isIntersecting).map(e=>e.target);
				for(const f of visible) local.unobserve(f);
				if(visible.length && observer===local) MathJax.typesetPromise(visible);
			},{root:scroll,rootMargin:"800px"});
			observer=local;
			for(const node of fields) observer.observe(node);
		}
	}
	catch {notify("公式排版未完成，请刷新页面重试");}
}
async function open_note(n,at,id)
{
	const keyword=match;match="";
	if(current!==n || (observer && !paper.querySelector("mjx-container")))
	{
		const html=await content(n.id);
		if(id!==route_id) return;
		current=n;
		document.title=n.title+" · 数学笔记";
		window.MathJax.typesetClear?.([paper]);
		observer?.disconnect();
		titles=[];
		paper.innerHTML=html;
		scroll.scrollTop=0;
		reveal(n);
		surroundings(n);
		await Promise.allSettled([...paper.querySelectorAll("a.embed")].map(preview));
		if(id!==route_id) {if(current===n) current=null;return;}
		amend(n);
		outline(n);
		await Promise.all([typeset(id),diagrams(paper.querySelectorAll(".mermaid")).catch(()=>notify("图表未加载"))]);
	}
	if(id!==route_id) return;
	if(at) jump(target(paper,at));
	else if(keyword)
	{
		const item=[...paper.querySelectorAll("p,li,td,h2,h3,.call-title")].find(node=>normalize(node.textContent).includes(keyword));
		if(item) jump(item);else scroll.scrollTop=0;
	}
	else scroll.scrollTop=0;
	track();
}
paper.onclick=e=>
{
	const a=e.target.closest("a");
	if(!a) return;
	if(a.hash.startsWith("#fn"))
	{
		e.preventDefault();
		jump($(a.hash.slice(1)));
	}
};
const tracks=["结构化笔记","讲义"];
const subjects={
	"泛函分析":["H","度量空间、线性算子与谱理论"],
	"拓扑学 Munkres":["τ","集合、连续性与拓扑空间"],
	"高等概率论":["P","测度论基础与概率论辅导"],
	"数学物理方程":["∂","调和方程、热传导与波动方程"],
	"李代数":["𝔤","李括号、表示与根系"],
	"SL谱理论":["λ","Sturm–Liouville 问题"],
	"变分法":["δ","变分法基本引理"],
	"代数几何初步":["V","Reid 代数几何讲义"],
	"代数几何课程记录":["X","2026 浙大暑期学校"],
	"黎曼几何课程记录":["K","2026 浙大暑期学校"],
	"MATLAB":["M","数值计算、程序设计与实验"]
};
const names={"SL谱理论":"SL 谱理论","代数几何课程记录":"代数几何 · 暑校","黎曼几何课程记录":"黎曼几何 · 暑校"};
const title=key=>names[key]||key;
const course_url=(key,i)=>"#course/"+encodeURIComponent(key)+"/"+i;
const courses=new Map();
const nav_link=(href,label,cls)=>
{
	const node=el("a",label,cls);
	node.href=href;
	return node;
};
function collect_courses()
{
	for(const n of notes)
	{
		if(!n.kind && n.lecture==null) continue;
		const key=n.course==="2026浙大暑期学校"?n.p.split("/")[1]:n.course;
		if(!courses.has(key)) courses.set(key,[[],[]]);
		courses.get(key)[n.kind?0:1].push(n);
	}
}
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
	const keys=[...new Set([...Object.keys(subjects),...courses.keys()])].filter(k=>courses.has(k));
	for(const both of [true,false])
	{
		const group=keys.filter(k=>Boolean(courses.get(k)[0].length)===both);
		if(!group.length) continue;
		root.append(el("h2",both?"结构化笔记与讲义":"其他课程讲义"));
		for(const key of group)
		{
			const row=el("div","","subject"),name=el("div","","subject-name");
			const [sign,summary]=subjects[key]||[key[0],""];
			const mark=el("span",sign,"sign");
			mark.setAttribute("aria-hidden","true");
			name.append(el("h3",title(key)),el("small",summary));
			row.append(mark,name);
			courses.get(key).forEach((items,i)=>
			{
				if(!items.length) return;
				const href=items.length===1?note_url(items[0].p):course_url(key,i);
				const a=nav_link(href,tracks[i],i?"lectures":"structured");
				a.setAttribute("aria-label",title(key)+" · "+tracks[i]+" "+items.length+" 篇");
				a.insertAdjacentHTML("afterbegin",icon(i?"book":"library"));
				a.append(el("span",items.length+" 篇"));
				a.insertAdjacentHTML("beforeend",icon("arrow"));
				row.append(a);
			});
			root.append(row);
		}
	}
}
function course_view(root,key,index)
{
	const pair=courses.get(key);
	const items=pair[index];
	const tabs=el("div","","switcher");
	pair.forEach((list,i)=>
	{
		if(!list.length) return;
		const a=nav_link(course_url(key,i),tracks[i]+" · "+list.length+" 篇");
		if(i===index) a.setAttribute("aria-current","page");
		tabs.append(a);
	});
	root.append(el("h1",title(key)),tabs);
	const groups=new Map();
	for(const n of items)
	{
		const folder=n.p.split("/").at(-2);
		const name=/^(结构化笔记|课程讲义|讲义)$/.test(folder)?"":folder;
		if(!groups.has(name)) groups.set(name,[]);
		groups.get(name).push(n);
	}
	for(const name of [...groups.keys()].sort(collator.compare))
	{
		const pages=groups.get(name);
		let list=root;
		if(name)
		{
			const details=el("details"),summary=el("summary");
			summary.innerHTML=icon("arrow");
			summary.append(el("b",name.replace(/_/g," ")),el("small",pages.length+" 篇"));
			details.append(summary);
			root.append(details);
			list=details;
		}
		pages.sort((a,b)=>index?a.lecture-b.lecture:a.seq-b.seq||collator.compare(a.info,b.info));
		for(const n of pages)
		{
			const a=link(n,pretty(n.title));
			a.className="entry";
			a.insertAdjacentHTML("afterbegin",icon("page"));
			if(n.kind) a.append(el("small",n.kind));
			else a.insertAdjacentHTML("beforeend",icon("arrow"));
			list.append(a);
		}
	}
}
let catalog_hash,catalog_scroll=0;
function show_catalog()
{
	const [,raw,track]=location.hash.split("/");
	const key=decodeURIComponent(raw||""),index=Number(track);
	const selected=courses.get(key)?.[index]?.length;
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
	tree.querySelector(".selected")?.classList.remove("selected");
	$("home").classList.add("selected");
	tree.scrollTop=0;
	scroll.scrollTop=reuse?catalog_scroll:0;
}

async function route()
{
	const id=++route_id;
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
			if(!graph) graph=full_graph(notes,data,link,icon);
			graph.open(by_path.get(decodeURIComponent(location.hash.slice(7))));
			return;
		}
		const catalog=!location.hash || location.hash==="#home" || location.hash.startsWith("#course/");
		$("reader").classList.toggle("browsing",catalog);
		$("catalog").hidden=!catalog;
		$("sheet").hidden=$("rail").hidden=catalog;
		if(catalog)
		{
			show_catalog();
			return;
		}
		const [path,query]=location.hash.slice(6).split("?");
		const n=by_path.get(decodeURIComponent(path)+".md");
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
		await open_note(n,new URLSearchParams(query).get("at"),id);
		document.title=current?.title+" · 数学笔记";
	}
	catch(e) {console.error(e);notify("加载失败，请刷新页面重试");}
}
const modal=$("modal"),query=$("query"),results=$("results");
let full,indexing,search_timer,highlight=0,shown=0;
function paint(text,word)
{
	const span=el("span");
	const pos=normalize(text).indexOf(word);
	if(pos<0||!word) span.textContent=text;
	else span.append(text.slice(0,pos),el("mark",text.slice(pos,pos+word.length)),text.slice(pos+word.length));
	return span;
}
function search()
{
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
	results.replaceChildren();
	highlight=shown=0;
	function more()
	{
		for(const {n} of hits.slice(shown,shown+30))
		{
			const row=link(n,""),title=el("b");
			title.append(paint(n.p==="README.md"?"仓库说明":n.title,terms.find(t=>n.name.includes(t))));
			row.append(title,el("small",n.p.split("/").slice(0,-1).map(depth).join(" › ")||"仓库"));
			const body=full?.[n.id];
			const word=terms.find(t=>body?.includes(t)&&!n.name.includes(t));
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
	results.scrollTop=0;
	more();
	results.onscroll=()=>{if(results.scrollTop+results.clientHeight>results.scrollHeight-120) more();};
}
function open_search()
{
	if(!notes) return;
	modal.showModal();query.select();query.focus();
	if(!full && !indexing)
	{
		indexing=load_json("search.json").then(rows=>full=rows.map(normalize)).catch(()=>notify("正文索引加载失败，请重新搜索")).finally(()=>{indexing=null;search();});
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
	if(e.key==="Escape") close_tree();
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
	const lib=await (await request("./library.json?catalog=1")).json();
	rev=lib.rev;
	notes=lib.notes;
	for(const n of notes)
	{
		n.name=normalize(n.title);
		n.tags=normalize([n.aliases,n.p,n.info].join(" "));
		n.back=[];
		by_path.set(n.p,n);
	}
	for(const n of notes) for(const id of n.links) notes[id].back.push(n.id);
	collect_courses();
	directory();
	addEventListener("hashchange",route);
	await route();
}
start().catch(e=>{console.error(e);paper.textContent="笔记索引未加载，请刷新重试。";});
