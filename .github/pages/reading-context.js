import {note_url} from "./common.js";
import {whole_range,passage_text} from "./selection.js";
import {outline_entries} from "./preview.js";
import {is_citation} from "./usage.js";

// The build checks the root input against the source, and saves a separate
// data-source when they differ. Descendant data-latex values are subexpressions.
export function formula_source(node)
{
	if(node.hasAttribute("data-source")) return node.dataset.source;
	if(node.hasAttribute("data-eq")) return node.textContent;
	const tex=node.querySelector(":scope > mjx-container > mjx-math")?.getAttribute("data-latex");
	if(tex==null) return null;
	return node.classList.contains("display")?"\\["+tex+"\\]":"\\("+tex+"\\)";
}

const excluded="button,.i,.peek-more,[hidden],.folded > :not(.call-title)";
function fragment(article,range)
{
	const slice=whole_range(article,range,".formula");
	if(!slice) return null;
	const container=slice.startContainer;
	if((container.nodeType===1?container:container.parentElement).closest(".preview,"+excluded)) return null;
	const start=slice.startContainer.childNodes[slice.startOffset] || slice.startContainer;
	const element=start.nodeType===1?start:start.parentElement;
	const copy=slice.cloneContents();
	for(const node of copy.querySelectorAll(excluded)) node.remove();
	if(copy.querySelector(".preview")) return null;
	return {slice,start,element,copy};
}

// Native copy events are synchronous. Only walk the selected fragment,
// including inside an offline lecture where no current locator is available.
export function copy_text(article,range)
{
	const selected=fragment(article,range);
	if(!selected) return null;
	for(const node of selected.copy.querySelectorAll(".formula"))
	{
		const source=formula_source(node);
		if(!source) throw Error("tex");
		node.textContent=source;
	}
	return passage_text(selected.copy);
}

// A preview can start hundreds of equations into a lecture. Its local
// indices must never be used to look up TeX in the full article.
export function passage(article,range,preview)
{
	const selected=fragment(article,range);
	if(!selected) return null;
	const {slice,start,element,copy}=selected;
	const owner=element.closest("[data-block]");
	// A reader can select a later section than the one at the screen's top.
	const at=owner?.dataset.block || preview?.section || outline_entries(article).findLast(({heading})=>
		heading.contains(start) || heading.compareDocumentPosition(start)&4)?.at || preview?.anchor;
	const fields=copy.querySelectorAll(".formula");
	const formulas=Array.from(fields,node=>({display:node.classList.contains("display"),source:formula_source(node)}));
	if(preview && formulas.some(f=>!f.source)) return null;
	if(!preview && formulas.length)
	{
		let ordinal=0,i=0;
		for(const node of article.querySelectorAll(".formula:not(.preview *)"))
		{
			if(slice.intersectsNode(node) && !node.closest(excluded)) formulas[i++].ordinal=ordinal;
			if(i===formulas.length) break;
			ordinal++;
		}
		if(i!==formulas.length) return null;
	}
	fields.forEach((node,i)=>node.textContent="〔公式 "+(i+1)+"〕");
	const text=passage_text(copy);
	if(!text.trim()) return null;
	const result={at,text,formulas};
	if(preview) result.links=[...new Set([...copy.querySelectorAll('a[href^="#note/"]')].filter(is_citation).map(a=>a.hash))];
	return result;
}

// Versioned locators also work for an explicit graph node or citation.
export function location_of(note,edition,at="")
{
	return {path:note.p,version:note.version,edition,at,href:note_url(note.p,at)};
}
