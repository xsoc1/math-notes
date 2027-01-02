import {note_url,normalize} from "./common.js";
import {section_nodes,target} from "./preview.js";
import {statements} from "./favorites.js";
import {is_citation,cited_path} from "./usage.js";
import {locate_titles} from "./search.js";
import {formula_source as formula} from "./reading-context.js";

const short=(s,limit)=>s.length<=limit?s:s.slice(0,limit-1)+"…";

export function selection_text(selection,tex)
{
	return selection.text.replace(/〔公式 (\d+)〕/g,(token,i)=>
	{
		const f=selection.formulas[Number(i)-1];
		if(!f) return token;
		const source=f.source ?? tex[f.ordinal];
		if(!source) throw Error("tex");
		return source;
	});
}

function text_of(node)
{
	const copy=node.cloneNode(true);
	for(const other of copy.querySelectorAll(".preview,button,.i,.mermaid,.footnote-backref")) other.remove();
	for(const math of copy.querySelectorAll(".formula")) math.replaceWith(formula(math));
	for(const end of copy.querySelectorAll("p,li,tr,br,.call-title")) end.append("\n");
	return copy.textContent.trim().replace(/\n{3,}/g,"\n\n");
}

function material(n,at,label,text,{links,origin,selection=false,clipped=false})
{
	if(!text.trim()) throw Error("empty");
	const header=n.title+(label?" · "+label:"");
	const limit=10000-header.length-20;
	if(selection && text.length>limit) throw Error("selection_size");
	if(text.length>limit){text=short(text,limit);clipped=true;}
	const href=note_url(n.p,at);
	return {path:n.p,version:n.version,at,href,target:origin||href,selection,title:n.title,header,label,text,clipped,
		links:[...links].slice(0,24)};
}

export function materials(host)
{
	const maps=new Map();
	async function formulas(n,total)
	{
		if(!maps.has(n.version))
		{
			if(maps.size>=24) maps.delete(maps.keys().next().value);
			const promise=fetch("tex/"+n.version+".json").then(async r=>
			{
				if(!r.ok) throw Error();
				const doc=await r.json();
				if(doc.version!==n.version || doc.formulas.length!==total) throw Error();
				return doc.formulas;
			}).catch(()=>{maps.delete(n.version);throw Error("tex");});
			maps.set(n.version,promise);
		}
		return maps.get(n.version);
	}
	function locate(item)
	{
		return item.ref || host.context(item);
	}
	async function read(item)
	{
		const ref=locate(item),n=ref && host.by_path.get(ref.path);
		if(!n || n.version!==ref.version) throw Error("stale");
		// Preview packets already contain the complete selected TeX. Do not
		// fetch and parse a full lecture just to add one line on a tablet.
		if(ref.pane==="preview" && ref.selection)
			return material(n,ref.at,"选区",selection_text(ref.selection,[]),{selection:true,links:ref.selection.links});
		const root=await host.body(n),entries=[...statements(root,n)];
		const nodes=[...root.querySelectorAll(".formula:not(.preview *)")];
		const tex=nodes.some(f=>formula(f)==null)?await formulas(n,nodes.length):[];
		if(tex.length) nodes.forEach((f,i)=>f.dataset.source=tex[i]);
		const primary=entries.find(entry=>entry.primary);
		let start=ref.at?target(root,ref.at):primary?.node;
		let at=ref.at || primary?.at || "";
		if(item.tex)
		{
			const exact=nodes.find(f=>formula(f).slice(2,-2).replace(/\s+/g," ")===item.tex);
			if(!exact) throw Error("missing");
			start=exact.closest("p,li,tr,blockquote,h2,h3,h4") || exact.parentElement;
			const id=exact.closest("[data-block]");
			const heading=[...root.querySelectorAll("[data-heading]")].findLast(h=>
				h.contains(exact) || (h.compareDocumentPosition(exact)&4));
			at=id?.dataset.block || heading?.dataset.heading || "";
		}
		if(ref.at && !start) throw Error("missing");
		const available=start?section_nodes(start):root.children;
		const picked=[],links=new Set();
		let text="",clipped=false;
		for(const node of available)
		{
			if(node.matches("h1,.preview,.return-box") || node.matches("blockquote") &&
				/^(在哪些地方用到|哪些笔记用到了本条|回链)/.test(node.querySelector(".call-title")?.textContent||"")) continue;
			const part=text_of(node);
			if(!part) continue;
			if(picked.length && (text.length+part.length>3600 || picked.length>=14)){clipped=true;break;}
			picked.push(node);
			text+=(text?"\n\n":"")+part;
		}
		if(start && start.matches("p") && start.nextElementSibling?.matches("p:has(>.formula.display:only-child)"))
		{
			picked.push(start.nextElementSibling);
			text+="\n\n"+text_of(start.nextElementSibling);
		}
		if(ref.selection)
		{
			text=selection_text(ref.selection,tex).trim();
			clipped=false;
		}
		if(primary && (primary.at!==at || ref.selection)) links.add(note_url(n.p,primary.at));
		if(ref.selection) links.add(note_url(n.p,at));
		// A theorem's proof often cites the next source (e.g. Fubini →
		// Tonelli). Suggest it without appending the proof to this request.
		if(primary && start===primary.node)
		{
			const proof=[...root.querySelectorAll("h2,h3,p>strong:first-child")].find(h=>/证明|推导/.test(h.textContent));
			if(proof) picked.push(...section_nodes(proof));
			if(proof?.tagName==="STRONG")
			{
				for(let node=proof.parentElement;node && !node.matches("h1,h2,h3");node=node.nextElementSibling)
					picked.push(node);
			}
		}
		for(const node of picked)
			for(const a of node.querySelectorAll('a[href^="#note/"]'))
				if(is_citation(a) && a.hash!==note_url(n.p,at)) links.add(a.hash);
		const heading=start?.matches("h1,h2,h3,h4")?text_of(start):entries.find(e=>e.node===start)?.text;
		const label=item.label || (ref.selection?"选区":item.hash && cited_path(item.hash)?"引用原段":heading?short(heading,58):n.course);
		const origin=item.hash || (!ref.selection && primary?.node===start?note_url(n.p):null);
		return material(n,at,label,text,{links,origin,clipped,selection:!!ref.selection});
	}
	function expand(item)
	{
		if(item.ref?.selection && item.ref.pane!=="preview" && host.by_path.get(item.ref.path)?.kind)
			return [item,{hash:note_url(item.ref.path),label:"所在陈述"}];
		const via=item.hash && cited_path(item.hash);
		if(!via || !host.by_path.has(via)) return [item];
		return [{hash:note_url(via),label:"被引陈述"},{...item,label:item.label||"引用原段"}];
	}
	function choose(query)
	{
		const points=Array.from(host.by_path.values(),n=>({n}));
		return locate_titles(points,normalize(query)).slice(0,16).map(({n})=>n);
	}
	return {read,locate,expand,choose};
}

export function outbound(thread,id)
{
	const sources=thread.sources.map(({header,text,original,clipped},i)=>
		({id:"S"+(i+1),text:header+(original?"（读者已编辑）":"")+(clipped?"（节选）":"")+"\n"+text}));
	const history=thread.turns.filter(t=>thread.include.includes(t.id)).map(t=>({question:t.request.question,answer:t.answer}));
	return {requestId:id,model:thread.model,limit:thread.limit,mode:thread.mode,question:thread.draft.trim(),sources,history};
}
