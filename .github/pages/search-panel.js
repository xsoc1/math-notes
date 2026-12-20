import {normalize,note_url} from "./common.js";
import {ranked,snippet} from "./search.js";
import {search_blocks} from "./search-blocks.js";
import {saved_search} from "./saved.js";

const $=id=>document.getElementById(id);

export function search_panel({library,files,by_path,el,link,previews,nearby,notify,go})
{
	const modal=$("modal"),query=$("query"),results=$("results");
	let notes,index,job,search_timer,highlight=0;
	const rendered=new WeakMap();
	async function read_block(key,signal)
	{
		const response=await fetch("search/"+key+".json",{signal});
		if(!response.ok) throw Error("search block "+response.status);
		return response.json();
	}
	function replace(next)
	{
		cancel();
		notes=next.notes;
		index=search_blocks(next.shards,read_block,()=>files.index("search.json"),
			()=>saved_search(next.indexes["search.json"]).catch(()=>null));
	}
	replace(library);
	function paint(text,word)
	{
		const span=el("span");
		const pos=normalize(text).indexOf(word);
		if(pos<0||!word) span.textContent=text;
		else span.append(text.slice(0,pos),el("mark",text.slice(pos,pos+word.length)),text.slice(pos+word.length));
		return span;
	}
	function display(terms,extend=false,failed=false)
	{
		const full=index.rows;
		const hits=terms.length?ranked(notes,terms,full):modal.dataset.side?nearby():[];
		const hint=hits.length?"本篇引用":"快速访问";
		if(!terms.length && !hits.length) for(const n of [by_path.get("README.md"),by_path.get("跨主题阅读索引.md"),...notes.filter(n=>n.nav && n.title.includes("总览")).slice(0,4)])
			if(n) hits.push({n});
		const status=failed?"正文检索未完成":job?"正在检索正文…":"";
		const count=hits.length?hits.length+" 篇笔记":"";
		$("hint").textContent=terms.length?[count,status].filter(Boolean).join(" · ")||"没有匹配的笔记，试试更短的关键词":hint;
		if(modal.dataset.side) $("hint").prepend("选择对照笔记 · ");
		// Title hits are usable before the full-text index arrives. Leave the
		// unchanged prefix in place so a pending hover or long press survives.
		const initial=extend?Math.max(30,results.childElementCount):30;
		let shown=0;
		if(extend) for(const row of results.children)
		{
			const next=hits[shown],prev=rendered.get(row);
			if(!next || prev.n!==next.n || prev.word!==next.word || prev.zone!==next.zone || prev.alias!==next.alias) break;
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
					go(row.hash,word);
				};
				rendered.set(row,hits[shown]);
				if(!shown++) row.classList.add("focused");
				results.append(row);
			}
		}
		more(initial);
		results.onscroll=()=>{if(results.scrollTop+results.clientHeight>results.scrollHeight-120) more();};
	}
	function cancel()
	{
		clearTimeout(search_timer);
		search_timer=null;
		job?.abort();
		job=null;
	}
	async function search()
	{
		cancel();
		previews.dismiss();
		const terms=normalize(query.value).trim().split(" ").filter(Boolean);
		if(!terms.length) return display(terms);
		job=new AbortController();
		const {signal}=job;
		display(terms);
		let early=false;
		try
		{
			await index.load(terms,signal,(start,count)=>
			{
				// Show the first matching text immediately, then sort once
				// when all candidates are in, not after every network packet.
				if(early || signal.aborted) return;
				if(!ranked(notes.slice(start,start+count),terms,index.rows).some(hit=>hit.word)) return;
				early=true;
				display(terms,true);
			});
		}
		catch
		{
			if(signal.aborted) return;
			job=null;
			display(terms,true,true);
			notify("正文索引加载失败，请重新搜索");
			return;
		}
		if(signal.aborted) return;
		job=null;
		display(terms,true);
	}
	modal.addEventListener("close",cancel);
	query.oninput=query.oncompositionend=e=>
	{
		cancel();
		if(!e.isComposing) search_timer=setTimeout(search,90);
	};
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
	return {open:search,replace(next)
	{
		replace(next);
		if(modal.open) search();
	}};
}
