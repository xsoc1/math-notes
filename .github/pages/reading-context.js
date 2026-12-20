import {note_url} from "./common.js";

// A consumer supplies a range explicitly. Never inspect a global selection,
// include adjacent paragraphs, or turn MathJax's display glyphs into TeX.
export function passage(article,range)
{
	if(range.collapsed || !article.contains(range.commonAncestorContainer)) return null;
	const start=range.startContainer;
	const element=start.nodeType===1?start:start.parentElement;
	if(element.closest(".preview,button")) return null;
	const owner=element.closest("[data-block],[data-heading]");
	const at=owner?.dataset.block || owner?.dataset.heading;
	const slice=range.cloneRange();
	const end=range.endContainer;
	const first=element.closest(".formula");
	const last=(end.nodeType===1?end:end.parentElement).closest(".formula");
	if(first) slice.setStartBefore(first);
	if(last) slice.setEndAfter(last);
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
	return {at,text:copy.textContent,formulas};
}

// Versioned locators also work for an explicit graph node or citation.
export function location_of(note,edition,at="")
{
	return {path:note.p,version:note.version,edition,at,href:note_url(note.p,at)};
}
