// Expand only the end points that fall inside an indivisible object. Never
// alter the user's live range or include content from another reading pane.
export function whole_range(root,range,atoms)
{
	if(range.collapsed || !root.contains(range.commonAncestorContainer)) return null;
	const slice=range.cloneRange();
	const atom=node=>(node.nodeType===1?node:node.parentElement)?.closest(atoms);
	const first=atom(slice.startContainer),last=atom(slice.endContainer);
	if(first && root.contains(first)) slice.setStartBefore(first);
	if(last && root.contains(last)) slice.setEndAfter(last);
	return slice;
}

// A native selection can end at the start of the next paragraph, or on
// whitespace between blocks. Expand only paragraphs with selected content.
export function expand_paragraphs(root,range)
{
	const atoms=".formula,.qa-math,.qa-cite";
	const slice=whole_range(root,range,atoms);
	if(!slice) return;
	function edge(node,reverse)
	{
		if(node.nodeType===3)
		{
			const start=node===slice.startContainer?slice.startOffset:0;
			const end=node===slice.endContainer?slice.endOffset:node.length;
			return node.data.slice(start,end).trim()?node.parentElement:null;
		}
		if(node.nodeType!==1) return;
		if(node.matches(atoms)) return node;
		if(node.matches("button,.i,.preview,.peek-more,[hidden],.folded > :not(.call-title)")) return;
		for(let child=reverse?node.lastChild:node.firstChild;child;child=reverse?child.previousSibling:child.nextSibling)
		{
			if(!slice.intersectsNode(child)) continue;
			const found=edge(child,reverse);
			if(found) return found;
		}
	}
	function paragraph(reverse)
	{
		const el=edge(slice.commonAncestorContainer,reverse);
		const block=el?.closest("p,li,pre,tr,h1,h2,h3,h4,h5,h6,.call-title,.qa-typing");
		return block && root.contains(block)?block:el;
	}
	const first=paragraph(false),last=paragraph(true);
	if(!first || !last) return;
	const selection=root.ownerDocument.getSelection();
	const backwards=selection.focusNode===range.startContainer && selection.focusOffset===range.startOffset;
	slice.setStart(first,0);
	slice.setEnd(last,last.childNodes.length);
	if(backwards && selection.setBaseAndExtent) selection.setBaseAndExtent(last,slice.endOffset,first,0);
	else
	{
		selection.removeAllRanges();
		selection.addRange(slice);
	}
}

// cloneContents() has no layout, and textContent alone joins adjacent cells,
// line breaks and paragraphs. Math has already been replaced by its source.
export function passage_text(fragment)
{
	const blocks="p,li,ol,ul,h1,h2,h3,h4,h5,h6,blockquote,pre,.call-title,.formula.display,div,table,thead,tbody,tr";
	function text(root)
	{
		if(root.nodeType===3) return root.data;
		if(root.nodeName==="BR") return "\n";
		if(root.nodeName==="PRE") return root.textContent;
		if(root.nodeName==="TR") return Array.from(root.children,text).join("\t");
		if(["TABLE","THEAD","TBODY","TFOOT"].includes(root.nodeName)) return Array.from(root.children,text).join("\n");
		let out="",previous;
		for(const child of root.childNodes)
		{
			const block=child.nodeType===1 && child.matches(blocks);
			let part=text(child);
			if(!part) continue;
			if(previous==="BR" && child.nodeType===3 && part.startsWith("\n")) part=part.slice(1);
			if(!part.trim() && (block || previous==="block" || previous==="cell") && child.nodeName!=="BR") continue;
			if(out && (block || previous==="block") && !out.endsWith("\n") && !part.startsWith("\n")) out+="\n";
			if(previous==="cell" && child.matches?.("td,th")) out+="\t";
			out+=part;
			previous=block?"block":child.matches?.("td,th")?"cell":child.nodeName;
		}
		return out;
	}
	return text(fragment);
}
