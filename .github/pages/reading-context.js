import {note_url} from "./common.js";
import {whole_range,passage_text} from "./selection.js";
import {outline_entries} from "./preview.js";

// A consumer supplies a range explicitly. Never inspect a global selection,
// include adjacent paragraphs, or turn MathJax's display glyphs into TeX.
export function passage(article,range)
{
	const slice=whole_range(article,range,".formula");
	if(!slice) return null;
	const start=range.startContainer.childNodes[range.startOffset] || range.startContainer;
	const element=start.nodeType===1?start:start.parentElement;
	if(element.closest(".preview,button")) return null;
	const owner=element.closest("[data-block]");
	// A reader can select a later section than the one at the screen's top.
	const at=owner?.dataset.block || outline_entries(article).findLast(({heading})=>
		heading.contains(start) || heading.compareDocumentPosition(start)&4)?.at;
	const copy=slice.cloneContents();
	if(copy.querySelector(".preview")) return null;
	for(const button of copy.querySelectorAll("button,.i")) button.remove();
	const formulas=[];
	if(copy.querySelector(".formula"))
	{
		let ordinal=0;
		for(const node of article.querySelectorAll(".formula:not(.preview *)"))
		{
			if(slice.intersectsNode(node))
				formulas.push({ordinal,display:node.classList.contains("display"),
					source:node.dataset.source ?? (node.hasAttribute("data-eq")?node.textContent:null)});
			ordinal++;
		}
		let i=0;
		for(const node of copy.querySelectorAll(".formula")) node.replaceWith("〔公式 "+(++i)+"〕");
	}
	const text=passage_text(copy);
	return text.trim()?{at,text,formulas}:null;
}

// Versioned locators also work for an explicit graph node or citation.
export function location_of(note,edition,at="")
{
	return {path:note.p,version:note.version,edition,at,href:note_url(note.p,at)};
}
