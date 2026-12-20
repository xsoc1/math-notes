import {icon} from "./icons.js";
import {note_url} from "./common.js";
import {title,tracks,entry_title,subject} from "./reading.js";

export const pretty=s=>s.replace(/([a-zA-Z])(?=[\u3400-\u9fff])/g,"$1 ").replace(/([\u3400-\u9fff])(?=[a-zA-Z])/g,"$1 ");
export function elements(document)
{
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
	const nav_link=(href,label,cls)=>
	{
		const node=el("a",label,cls);
		node.href=href;
		return node;
	};
	return {el,link,nav_link};
}

// The published overview and a tab that adopts a new catalog use the same ordering and links.
export function catalog_view(document,notes,by_path,{courses,groups,extras})
{
	const $=id=>document.getElementById(id);
	const {el,link,nav_link}=elements(document);
	const tree=$("tree");
	const section_rows=new Map();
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
			const pages=extras.get(key).filter(n=>n!==cross);
			for(const n of pages)
			{
				n.trail=key==="仓库"?["仓库总览"]:["索引与配套资料",title(key)];
			}
			if(key==="仓库") for(const n of pages) add_page(other.list,n);
			else chapter_pages(branch(other.list,title(key),"chapter").list,pages);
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
	const course_url=(key,i)=>"#course/"+encodeURIComponent(key)+"/"+i;
	function overview(root)
	{
		const banner=el("div","","banner");
		const count=notes.filter(n=>n.kind).length.toLocaleString("en-US");
		banner.append(el("h1","仓库总览"),el("p",courses.size+" 门课程  ·  "+count+" 篇结构化笔记  ·  "+notes.filter(n=>n.lecture!=null).length+" 篇讲义"));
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
	function draw(root,key,index)
	{
		const selected=key!==undefined;
		const path=el("div","","catalog-path");
		const toggle=el("button");
		toggle.title="切换侧栏";
		toggle.innerHTML=icon("panel");
		path.append(toggle);
		if(selected)
		{
			path.append(nav_link("#home","仓库总览"));
			path.insertAdjacentHTML("beforeend",icon("arrow"));
			path.append(el("span",title(key)));
		}
		else if(by_path.has("README.md")) path.append(link(by_path.get("README.md"),"仓库说明"));
		const download=el("button",selected?"离线下载":"离线阅读");
		download.id="browse-offline";
		download.setAttribute("aria-haspopup","dialog");
		download.insertAdjacentHTML("afterbegin",icon("download"));
		path.append(download);
		root.replaceChildren(path);
		if(selected) course_view(root,key,index);
		else overview(root);
	}
	directory();
	return {draw,reveal,highlight_row,section:(key,i)=>section_rows.get(course_url(key,i))};
}
