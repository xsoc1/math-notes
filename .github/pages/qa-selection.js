import {whole_range,passage_text} from "./selection.js";
import {el,button,small,collection,copy} from "./qa-ui.js";

// KaTeX renders a visual tree and an accessibility tree. Neither is the
// original expression; use the token retained by the answer renderer.
export function answer_text(content,range)
{
	const slice=whole_range(content,range,".qa-math,.qa-cite");
	if(!slice) return "";
	const fragment=slice.cloneContents();
	for(const math of fragment.querySelectorAll(".qa-math")) math.replaceWith(math.dataset.tex);
	for(const cite of fragment.querySelectorAll(".qa-cite")) cite.replaceWith("["+cite.textContent+"]");
	return passage_text(fragment).trim();
}

function selection_in(root)
{
	const sel=root.ownerDocument.getSelection();
	if(sel?.rangeCount!==1 || sel.isCollapsed || !sel.anchorNode) return;
	const range=sel.getRangeAt(0),node=sel.anchorNode;
	const content=(node.nodeType===1?node:node.parentElement)?.closest(".qa-answer");
	if(!content || !root.contains(content)) return;
	if(content.contains(range.commonAncestorContainer)) return {range,content};
	// Overshooting the first or last line may include the speaker or action
	// row. Clip to this answer, but do not combine two turns or panes.
	if(!content.closest(".qa-turn")?.contains(range.commonAncestorContainer)) return;
	const clipped=range.cloneRange();
	if(!content.contains(range.startContainer)) clipped.setStart(content,0);
	if(!content.contains(range.endContainer)) clipped.setEnd(content,content.childNodes.length);
	return {range:clipped,content};
}

// Start from a word on a touch screen; there is no need to drag a handle
// across a fraction or all the way to the end of a proof.
function expand_paragraphs(feed)
{
	const selected=selection_in(feed);
	if(!selected) return;
	const {range,content}=selected;
	const block=(node,offset)=>
	{
		const child=node.childNodes[offset] || node;
		const element=child.nodeType===1?child:child.parentElement;
		const part=element.closest("p,li,pre,tr,h1,h2,h3,h4,h5,h6,.qa-typing");
		return part && content.contains(part)?part:element;
	};
	const first=block(range.startContainer,range.startOffset);
	const last=block(range.endContainer,range.endOffset-1);
	const expanded=range.cloneRange();
	expanded.setStart(first,0);
	expanded.setEnd(last,last.childNodes.length);
	const selection=feed.ownerDocument.getSelection();
	selection.removeAllRanges();
	selection.addRange(expanded);
}

// Keep the controls at the composer, out of the way of native selection
// handles. A selection is scoped to one answer, never the surrounding chat.
export function answer_selection(panel,feed,tools,{follow,notify})
{
	let picked,drag,timer,pending;
	const count=el("span");
	const expand=button("选整段",()=>{expand_paragraphs(feed);refresh();},"qa-plain");
	const copyPart=button("复制选段",()=>use(text=>copy(text,notify)),"qa-plain");
	const ask=button("追问选段",()=>use(follow),"qa-plain qa-quote");
	const cancel=small("取消选择",clear,"x");
	const bar=collection("qa-attachments qa-selection-actions",count,expand,copyPart,ask,cancel);
	bar.setAttribute("role","group");
	bar.setAttribute("aria-label","回答选区");
	bar.hidden=true;
	tools.after(bar);
	bar.onpointerdown=e=>e.preventDefault();

	// The stream keeps accumulating in the turn. Only the latest paint is
	// needed after selection ends, including a possible final typeset reply.
	const holding=()=>drag!=null || Boolean(selection_in(feed));
	function paint(render)
	{
		if(holding()) pending=render;
		else
		{
			pending=null;
			render();
		}
	}
	function resume()
	{
		const render=pending;
		pending=null;
		render?.();
	}
	function unmark()
	{
		for(const node of picked?.math || []) node.classList.remove("qa-selected");
	}
	function hide()
	{
		if(!picked) return;
		unmark();
		picked=null;
		bar.hidden=true;
		tools.hidden=false;
	}
	function clear()
	{
		clearTimeout(timer);
		drag=null;
		if(selection_in(feed)) document.getSelection().removeAllRanges();
		hide();
		resume();
	}
	function refresh()
	{
		const s=selection_in(feed);
		if(!s || feed.closest("[hidden]"))
		{
			hide();
			if(drag==null) resume();
			return;
		}
		const text=answer_text(s.content,s.range);
		if(!text) return hide();
		unmark();
		const math=[...s.content.querySelectorAll(".qa-math")].filter(m=>s.range.intersectsNode(m));
		for(const node of math) node.classList.add("qa-selected");
		picked={content:s.content,text,math};
		count.textContent="已选 "+text.length+" 字";
		tools.hidden=true;
		bar.hidden=false;
	}
	function schedule()
	{
		clearTimeout(timer);
		if(drag!=null) return;
		if(!selection_in(feed))
		{
			hide();
			resume();
			return;
		}
		timer=setTimeout(refresh,70);
	}
	document.addEventListener("selectionchange",schedule);
	feed.addEventListener("pointerdown",e=>
	{
		if(!e.isPrimary || !e.target.closest(".qa-answer") || e.target.closest("button")) return;
		clearTimeout(timer);
		hide();
		drag=e.pointerId;
	});
	function release(e)
	{
		if(drag!==e.pointerId) return;
		drag=null;
		schedule();
	}
	document.addEventListener("pointerup",release,true);
	document.addEventListener("pointercancel",release,true);
	document.addEventListener("keydown",e=>
	{
		if(e.key!=="Escape" || e.isComposing || !picked || document.querySelector("dialog[open]")) return;
		e.preventDefault();
		e.stopPropagation();
		clear();
	},true);
	window.addEventListener("blur",()=>{drag=null;schedule();});
	document.addEventListener("copy",e=>
	{
		if(!e.clipboardData || e.defaultPrevented || e.target.closest?.("input,textarea,[contenteditable]")) return;
		const s=selection_in(panel);
		if(!s) return;
		const text=answer_text(s.content,s.range);
		if(!text) return;
		e.clipboardData.setData("text/plain",text);
		e.preventDefault();
	});
	function quote(content)
	{
		const s=selection_in(feed);
		if(s?.content===content) return answer_text(content,s.range);
		return picked?.content===content?picked.text:"";
	}
	function use(action)
	{
		if(!picked) return;
		const text=quote(picked.content);
		if(text) action(text);
	}
	return {clear,quote,holding,paint};
}
