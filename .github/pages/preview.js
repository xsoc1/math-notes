import {anchor_key} from "./common.js";
import {citation_target} from "./usage.js";

export const preview_key=at=>anchor_key(at || "").toLowerCase();

// The library only needs a small row of font hints, not a second list of
// lecture headings. Sections sharing a file are looked up by their full key.
export function preview_slot(key,size)
{
	// The note link (no section) normally needs no extra equation batches.
	if(!key) return 0;
	let slot=0;
	for(const c of key) slot=(31*slot+c.codePointAt(0))>>>0;
	return 1+slot%(size-1);
}

export function* anchors(root)
{
	for(const node of root.querySelectorAll("[data-heading],[data-block],[data-alt]"))
	{
		if(node.closest(".preview")) continue;
		const {heading,block,alt}=node.dataset;
		for(const key of [heading,block,alt]) if(key) yield [key.toLowerCase(),node];
	}
}

// Count before pruning the outline: an omitted subheading in the book's
// front matter can have the very same title as a chapter further down.
function* heading_targets(root)
{
	const seen=new Map();
	for(const heading of root.querySelectorAll("[data-heading]"))
	{
		if(heading.closest(".preview")) continue;
		const key=heading.dataset.heading;
		const index=(seen.get(key)||0)+1;
		seen.set(key,index);
		yield {heading,at:index===1?key:"小节:"+index+":"+key};
	}
}

export function outline_entries(root)
{
	const entries=[...heading_targets(root)].filter(({heading})=>heading.matches("h2,h3,h4"));
	if(entries.length<=30) return entries;
	const chapters=entries.filter(({heading})=>heading.tagName!=="H4");
	return chapters.length?chapters:entries;
}

export function target(root,at)
{
	if(at.startsWith("引用:")) return citation_target(root,at);
	const key=preview_key(at);
	for(const [name,node] of anchors(root)) if(key===name) return node;
	if(at.startsWith("小节:"))
		for(const entry of heading_targets(root)) if(entry.at===at) return entry.heading;
}

export function* section_nodes(start,peek=false)
{
	if(!start) return;
	yield start;
	const heading="h1,h2,h3,h4,h5,h6";
	// A standalone bold label can introduce paragraphs, equations and a list of axioms.
	const bold=peek && start.matches("p") && start.childNodes.length===1 && start.firstChild.nodeName==="STRONG";
	if(start.matches(heading) || bold)
	{
		for(let node=start.nextElementSibling;node;node=node.nextElementSibling)
		{
			if(bold && (!node.matches("p,ol,ul,.table-wrap") || node.firstChild?.nodeName==="STRONG")) break;
			if(node.matches(heading) && node.tagName<=start.tagName) break;
			yield node;
		}
	}
	else if(peek && start.matches("p") && start.nextElementSibling?.matches("p:has(> .formula.display:only-child)"))
		yield start.nextElementSibling;
}

// Use the same boundaries for static excerpts and the original-article fallback.
// Stop at a paragraph boundary, even when its final equation exceeds the budget.
export function excerpt(root,entries,key,start)
{
	if(!key) start=entries.find(entry=>entry.primary)?.node;
	const selected=start && entries.findLast(entry=>entry.node.contains(start));
	const nodes=[];
	let fields=0;
	for(const node of key || start?section_nodes(start,true):root.children)
	{
		if(!start && node===root.firstElementChild && node.matches("h1")) continue;
		if(nodes.length>=12 || fields>=48) return {nodes,selected,more:true};
		nodes.push(node);
		fields+=node.querySelectorAll(".formula").length;
	}
	return {nodes,selected};
}

export function unpack(template,packet)
{
	template.innerHTML=packet.html;
	const part=template.content,entries=[];
	for(const host of part.querySelectorAll("[data-peek-save]"))
	{
		entries.push({...JSON.parse(host.dataset.peekSave),host});
		delete host.dataset.peekSave;
	}
	// A block can be inside a theorem whose title is outside the excerpt.
	const selected=entries.find(entry=>entry.at===packet.selected?.at) || packet.selected;
	return {part,entries,selected,more:packet.more};
}
