import {normalize,note_url} from "./common.js";

const $=id=>document.getElementById(id);
const key="math-notes:favorites:v1";
const format="math-notes/favorites";
const valid=item=>typeof item?.p==="string" && typeof item.at==="string" && typeof item.text==="string";

export function backup(items)
{
	return JSON.stringify({format,version:1,items},null,2);
}

// The build and the shelf agree on the exact, unmodified TeX in a saved label.
// Only insert markup supplied by the reader, never the imported text itself.
export const title_math=text=>text.match(/\\\(.*?\\\)/g) || [];
export function render_title(node,formulas)
{
	const text=node.textContent,tokens=title_math(text);
	if(!tokens.length || tokens.some(t=>!formulas[t])) return false;
	let offset=0;
	const part=node.ownerDocument.createDocumentFragment();
	for(const token of tokens)
	{
		const start=text.indexOf(token,offset),span=node.ownerDocument.createElement("span");
		span.innerHTML=formulas[token];
		part.append(text.slice(offset,start),span);
		offset=start+token.length;
	}
	node.replaceChildren(part,text.slice(offset));
	return true;
}

// Trust only paths and anchor IDs from the file. In particular, never pass an
// imported title to MathJax. Reconstruct every label from the current library.
export function merge_favorites(data,items,by_path,index,label)
{
	if(data?.format!==format || data.version!==1 || !Array.isArray(data.items) ||
		!data.items.every(x=>valid(x) && x.p.endsWith(".md"))) throw Error("invalid backup");
	const id=x=>JSON.stringify([x.p,x.at]);
	const seen=new Set(items.map(id)),added=[];
	let missing=0,repeated=0;
	for(const {p,at} of data.items)
	{
		const k=id({p,at});
		if(seen.has(k)) {repeated++;continue;}
		const note=by_path.get(p);
		const entry=note && at && index[note.id]?.find(x=>x[0]===at);
		if(!note || at && !entry) {missing++;continue;}
		added.push(at?{p,at,text:entry[1],primary:entry[2]}:{p,at,text:label(note)});
		seen.add(k);
	}
	return {merged:items.concat(added),count:added.length,missing,repeated};
}
const statement=/定义|定理|命题|引理|推论|公理|判据|原理|不等式|结论|性质|\b(?:definition|theorem|proposition|lemma|corollary|axiom)\b/i;
const mathematical=/^\^(?:def(?:inition)?|thm|theorem|lemma|prop(?:osition)?|corollary|axiom|formula)-/i;

// Generated anchors and saved titles use the original lecture text, not
// the glyphs and spacing chosen by the math renderer.
export function source_text(node)
{
	if(!node.querySelector(".formula[data-source]")) return node.textContent;
	const copy=node.cloneNode(true);
	for(const f of copy.querySelectorAll(".formula[data-source]")) f.replaceWith(f.dataset.source);
	return copy.textContent;
}

export function* statements(paper,n)
{
	const main=n.kind && paper.querySelector(".call:not(.preview *) > .call-title");
	const used=new Set(Array.from(paper.querySelectorAll("[data-block]"),b=>b.dataset.block.toLowerCase()));
	for(const title of paper.querySelectorAll(".call-title,p>strong:first-child,h2,h3,h4,h5,h6"))
	{
		if(title.closest(".preview")) continue;
		const box=title.matches(".call-title"),bold=title.matches("strong");
		const node=box || bold?title.parentElement:title;
		let text=source_text(title).trim().replace(/\s+/g," ");
		if(title!==main)
		{
			if(n.nav || /^(例|注|习题|讲解题|反例|证明|分篇|Exercise|Chapter|Part )/.test(text)) continue;
			if(!statement.test(text) && !(box && mathematical.test(node.dataset.block))) continue;
			if(bold && (node.firstChild!==title || text.replace(/^补充/,"").search(statement)!==0)) continue;
			if(!box && !bold)
			{
				if(n.kind || node.nextElementSibling?.matches(".call,p:has(>strong:first-child)")) continue;
				if(!/(定义|定理|引理|命题|推论|判据|公理|原理|不等式)($|[（(：:]|\s*\d)|\b(theorem|definition|lemma|proposition|corollary|axiom)\b/i.test(text)) continue;
			}
		}
		if(bold && /^(Theorem|Definition|Proposition(-Definition)?|Lemma|Corollary)$/i.test(text))
		{
			const excerpt=source_text(node).trim().replace(/\s+/g," ");
			text=excerpt.slice(0,68);
			const end=excerpt.indexOf("\\)",text.length-1);
			if(text.lastIndexOf("\\(")>text.lastIndexOf("\\)") && end!==-1) text=excerpt.slice(0,end+2);
			if(text.length<excerpt.length) text+="…";
		}
		let at=node.dataset.block || node.dataset.heading;
		if(!at)
		{
			const base="^web-"+normalize(text).replace(/[^\p{L}\p{N}]+/gu,"-").slice(0,90).replace(/-$/,"");
			at=base;
			for(let i=2;used.has(at);i++) at=base+"-"+i;
			used.add(at);
			node.dataset.block=at;
		}
		yield {node,host:box?title:node,at,text,primary:title===main};
	}
}

export function favorites({by_path,el,icon,label,notify,math_ready,entries_index})
{
	const panel=$("favorites"),list=$("saved-items"),filter=$("filter-favorites"),whole=$("favorite-note");
	const peek=$("peek-save"),targets=new WeakMap();
	let storage,items=[];
	try {storage=localStorage;} catch {}
	function read()
	{
		if(!storage) return;
		let raw;
		try {raw=storage.getItem(key);}
		catch {storage=null;return;}
		let data;
		try {data=JSON.parse(raw);} catch {}
		items=Array.isArray(data)?data.filter(valid):[];
	}
	function update(button)
	{
		const item=targets.get(button);
		if(!item) return;
		const {p,at,text,primary}=item;
		const saved=items.some(x=>x.p===p && x.at===at);
		const kind=primary?by_path.get(p).kind:text.match(/^(定义|定理|引理|推论|命题)/)?.[1];
		const scope=at?kind || "条目":"整篇";
		button.setAttribute("aria-pressed",saved);
		button.title=(saved?"取消收藏":"收藏")+(at?"："+text:"整篇笔记");
		button.setAttribute("aria-label",button.title);
		if(button===whole || button===peek || button.id==="side-save") button.querySelector("span").textContent=saved?"已收藏":"收藏"+scope;
	}
	function sync()
	{
		for(const button of document.querySelectorAll("#favorite-note,#peek-save,#side-save,.save-item")) update(button);
	}
	function bind(button,n,entry)
	{
		const item=entry?{p:n.p,at:entry.at,text:entry.text,primary:entry.primary}:{p:n.p,at:"",text:label(n)};
		targets.set(button,item);
		button.onclick=e=>
		{
			e.stopPropagation();
			change(item);
		};
		update(button);
	}
	function inline(n,entry)
	{
		const button=el("button","","save-item");
		button.innerHTML=icon("bookmark");
		button.dataset.at=entry.at;
		button.dataset.label=entry.text;
		bind(button,n,entry);
		entry.host.classList.add("save-target");
		entry.host.append(button);
	}
	function change(item,remove=false)
	{
		read();
		const index=items.findIndex(x=>x.p===item.p && x.at===item.at);
		if(index>=0) items.splice(index,1);
		else if(!remove) items.unshift(item);
		try
		{
			if(items.length) storage?.setItem(key,JSON.stringify(items));
			else storage?.removeItem(key);
		}
		catch {storage=null;}
		sync();
		if(panel.open) render();
		else notify(!storage?"浏览器无法保存更改，仅本页有效":index>=0?"已取消收藏":item.at?"已收藏此条目":"已收藏整篇笔记");
	}
	function mount(n,paper,cached,button=whole)
	{
		read();
		button.disabled=false;
		bind(button,n);
		if(cached) paper.querySelectorAll(".save-item").forEach(update);
		else for(const entry of statements(paper,n)) inline(n,entry);
	}
	function preview(n,part,entries,selected)
	{
		bind(peek,n,selected);
		peek.hidden=false;
		for(const entry of entries)
			if(entry!==selected && part.contains(entry.host)) inline(n,entry);
	}
	function search()
	{
		const word=normalize(filter.value.trim());
		let count=0;
		for(const row of list.children)
		{
			row.hidden=!row.dataset.match.includes(word);
			if(!row.hidden) count++;
		}
		$("no-matches").hidden=!items.length || count>0;
		list.hidden=!count;
	}
	async function formulas(nodes)
	{
		if(!nodes.length) return;
		try
		{
			const {math}=await entries_index();
			nodes=nodes.filter(node=>node.isConnected && !render_title(node,math));
		}
		catch {} // An old title or a missing index can still use the TeX renderer.
		if(!nodes.length) return;
		try
		{
			await math_ready();
			if(!panel.open || !nodes[0].isConnected) return;
			await MathJax.typesetPromise(nodes);
			MathJax.typesetClear(nodes);
		}
		catch {notify("收藏标题中的公式未能排版");}
	}
	function render()
	{
		list.replaceChildren();
		const math=[];
		for(const item of items)
		{
			const {p,at,text,primary}=item,n=by_path.get(p);
			const row=el("li"),entry=el(n?"a":"div","","saved-entry");
			const name=n?label(n):p.split("/").pop();
			const prefix=text.match(/^(定义|定理|命题|引理|推论)\s+(?=\d)/)?.[1];
			const kind=!at?"整篇":(primary?n?.kind:prefix) || "条目";
			const title=el("b",at && !primary?text.slice(prefix?.length || 0):name);
			const detail=!n?"原笔记已移动或移除":!at?n.trail.join(" › "):n.course+" › "+(primary?text:name);
			const sub=el("small",detail);
			if(n)
			{
				entry.href=note_url(p,at);
				entry.onclick=e=>{if(!e.ctrlKey && !e.metaKey && !e.shiftKey) panel.close();};
			}
			for(const node of [title,sub]) if(node.textContent.includes("\\(")) math.push(node);
			entry.append(el("span",kind,at?"part":"entire"),title,sub);
			row.dataset.match=normalize([kind,name,text,detail].join(" "));
			const remove=el("button");
			remove.innerHTML=icon("x");
			remove.title="取消收藏";
			remove.setAttribute("aria-label","取消收藏："+kind+" "+title.textContent);
			remove.onclick=()=>
			{
				const next=row.nextElementSibling || row.previousElementSibling;
				change(item,true);
				const target=next && [...list.children].find(r=>!r.hidden && r.dataset.match===next.dataset.match);
				(target?.lastElementChild || $("close-favorites")).focus({preventScroll:true});
			};
			row.append(entry,remove);
			list.append(row);
		}
		$("no-favorites").hidden=!!items.length;
		filter.hidden=!items.length;
		$("saved-count").textContent=items.length+" 项收藏";
		$("export-favorites").disabled=!items.length;
		$("saved-storage").textContent=storage?"仅保存在此浏览器":"本地存储不可用，仅本页有效";
		search();
		formulas(math);
	}
	read();
	$("show-favorites").onclick=()=>
	{
		read();
		filter.value="";
		$("transfer-status").hidden=true;
		render();
		panel.showModal();
		list.scrollTop=0;
	};
	function result(text)
	{
		$("transfer-status").hidden=false;
		$("transfer-status").textContent=text;
	}
	$("export-favorites").onclick=()=>
	{
		read();
		const file=new Blob([backup(items)],{type:"application/json"});
		const a=el("a");
		a.download="数学笔记收藏-"+new Date().toISOString().slice(0,10)+".json";
		a.href=URL.createObjectURL(file);
		a.click();
		setTimeout(()=>URL.revokeObjectURL(a.href),30000);
	};
	const picker=$("favorites-file"),restore=$("import-favorites");
	restore.onclick=()=>picker.click();
	picker.onchange=async ()=>
	{
		const file=picker.files[0];
		if(!file) return;
		picker.value="";
		if(file.size>16*1024*1024) return result("文件过大，请选择从本站导出的收藏 JSON。");
		restore.disabled=true;
		try
		{
			let data,index,next;
			try {data=JSON.parse((await file.text()).replace(/^\uFEFF/,""));}
			catch {return result("无法读取 JSON，原收藏已保留。");}
			try {index=(await entries_index()).bookmarks;}
			catch {return result("无法核对收藏位置，请联网后重试。");}
			read();
			try {next=merge_favorites(data,items,by_path,index,label);}
			catch {return result("请选择从本站导出的收藏 JSON，原收藏已保留。");}
			const {merged,count,missing,repeated}=next;
			if(count)
			{
				try {storage.setItem(key,JSON.stringify(merged));}
				catch {return result("浏览器无法写入，导入已取消，原收藏已保留。");}
				items=merged;
				filter.value="";
				sync();
				render();
			}
			result("新增 "+count+" 项"+(repeated?"，跳过 "+repeated+" 项重复收藏":"")+(missing?"，"+missing+" 项原位置已变更，未导入":"")+"。");
		}
		finally {restore.disabled=false;}
	};
	filter.oninput=search;
	$("close-favorites").onclick=()=>panel.close();
	panel.onclick=e=>{if(e.target===panel) panel.close();};
	addEventListener("storage",e=>
	{
		if(e.key!==key && e.key!==null) return;
		read();
		sync();
		if(panel.open) render();
	});
	return {mount,preview};
}
