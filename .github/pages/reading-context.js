import {note_url} from "./common.js";
import {whole_range,passage_text} from "./selection.js";
import {outline_entries} from "./preview.js";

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

const excluded="button,.i,[hidden],.folded > :not(.call-title)";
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

// Only an explicit request for a citation needs the article-wide ordinals.
export function passage(article,range)
{
	const selected=fragment(article,range);
	if(!selected) return null;
	const {slice,start,element,copy}=selected;
	const owner=element.closest("[data-block]");
	// A reader can select a later section than the one at the screen's top.
	const at=owner?.dataset.block || outline_entries(article).findLast(({heading})=>
		heading.contains(start) || heading.compareDocumentPosition(start)&4)?.at;
	const formulas=[];
	if(copy.querySelector(".formula"))
	{
		let ordinal=0;
		for(const node of article.querySelectorAll(".formula:not(.preview *)"))
		{
			if(slice.intersectsNode(node) && !node.closest(excluded))
				formulas.push({ordinal,display:node.classList.contains("display"),source:formula_source(node)});
			ordinal++;
		}
		let i=0;
		for(const node of copy.querySelectorAll(".formula")) node.textContent="〔公式 "+(++i)+"〕";
		if(i!==formulas.length) return null;
	}
	const text=passage_text(copy);
	return text.trim()?{at,text,formulas}:null;
}

// Versioned locators also work for an explicit graph node or citation.
export function location_of(note,edition,at="")
{
	return {path:note.p,version:note.version,edition,at,href:note_url(note.p,at)};
}
