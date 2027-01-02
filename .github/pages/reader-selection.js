import {copy_text} from "./reading-context.js";
import {expand_paragraphs,whole_range} from "./selection.js";

const $=id=>document.getElementById(id);
const editable="input,textarea,[contenteditable]";
const panes="#paper,#reference,#peek-body";

function selected()
{
	const sel=document.getSelection();
	if(sel?.rangeCount!==1 || sel.isCollapsed) return;
	let range=sel.getRangeAt(0);
	const node=range.commonAncestorContainer;
	const el=node.nodeType===1?node:node.parentElement;
	if(!el || el.closest("button,.preview,.peek-error,.peek-more,[hidden],[inert],"+editable)) return;
	let part=el.closest(panes);
	// A tablet handle may overshoot into the title or neighboring graph
	// rows. Clip at the edge of the excerpt where the gesture started.
	if(!part && $("peek-body").contains(sel.anchorNode))
	{
		part=$("peek-body");
		if(part.closest("[hidden],[inert],.peek-error")) return;
		range=range.cloneRange();
		if(!part.contains(range.startContainer)) range.setStart(part,0);
		if(!part.contains(range.endContainer)) range.setEnd(part,part.childNodes.length);
		if(range.collapsed) return;
	}
	if(!part) return;
	const pane=part.id==="peek-body"?"preview":part.id==="paper"?"main":"reference";
	return {range,part,pane,
		backwards:sel.focusNode===range.startContainer && sel.focusOffset===range.startOffset};
}

// Use the pane's actual rectangle: the two articles can swap sides or stack.
// On touch screens keep the controls at the farther edge, away from the
// system edit menu, the magnifier and the handles at both ends.
function place(bar,{part,range,backwards,pane},touch)
{
	// The same preview is also mounted inside modal dialogs. Put the controls
	// in its existing header so they stay in the top layer without reflow.
	if(pane==="preview")
	{
		const head=$("peek").querySelector(".peek-head");
		bar.style.cssText="";
		bar.classList.remove("compact");
		bar.setAttribute("aria-label","预览选区");
		head.append(bar);
		bar.hidden=false;
		return true;
	}
	const bounds=part.closest("#scroll,#side-scroll").getBoundingClientRect();
	const view=window.visualViewport;
	const left=Math.max(bounds.left,view?.offsetLeft??0);
	const right=Math.min(bounds.right,view?view.offsetLeft+view.width:window.innerWidth);
	const top=Math.max(bounds.top+(part.id==="paper"?$("pathbar").offsetHeight:0),view?.offsetTop??0);
	const bottom=Math.min(bounds.bottom,view?view.offsetTop+view.height:window.innerHeight);
	let first,last,high=bottom,low=top;
	for(const r of range.getClientRects())
	{
		if(!r.width || !r.height || r.bottom<=top || r.top>=bottom || r.right<=left || r.left>=right) continue;
		first??=r;
		last=r;
		high=Math.min(high,r.top);
		low=Math.max(low,r.bottom);
	}
	if(!first) return false;
	bar.classList.toggle("compact",right-left<328);
	bar.style.maxWidth=Math.max(0,right-left-16)+"px";
	bar.hidden=false;
	const w=bar.offsetWidth,h=bar.offsetHeight;
	const end=backwards?first:last;
	const middle=touch?(left+right)/2:end.left+end.width/2;
	const x=Math.max(left+8,Math.min(right-w-8,middle-w/2));
	const above=high-h-12,below=low+12;
	const limit=bottom-h-8;
	let y=backwards?above:below;
	if(y<top || y>limit) y=backwards?below:above;
	if(touch || y<top || y>limit) y=high-top>bottom-low?top+8:limit;
	bar.style.left=x+"px";
	bar.style.top=Math.max(top,y)+"px";
	return true;
}

// Rotation can transfer scrolling from the whole bottom panel to just
// the excerpt. Reveal the range in the new scroller, not the page behind it.
function reveal_preview({part,range})
{
	const head=$("peek").querySelector(".peek-head");
	for(const box of [part,$("rail-slot"),$("rail-scroll")])
	{
		if(!box.contains(part) || box.scrollHeight<=box.clientHeight) continue;
		const bounds=box.getBoundingClientRect(),r=range.getBoundingClientRect();
		const top=Math.max(bounds.top,head.getBoundingClientRect().bottom)+6,bottom=bounds.bottom-6;
		if(top>=bottom || !r.height) continue;
		const tall=r.height>bottom-top;
		if(tall && r.top<bottom && r.bottom>top) continue;
		if(tall || r.top<top) box.scrollTop+=r.top-top;
		else if(r.bottom>bottom) box.scrollTop+=r.bottom-bottom;
	}
}

export function reader_selection({context,notify,add,pausedHere})
{
	const bar=$("reader-selection"),ask=$("qa-selection"),copy=$("reader-copy"),toggle=$("qa-toggle");
	const home=bar.parentNode,next=bar.nextSibling;
	let picked,drag,timer,feedback,resize,touch=false;
	function hide()
	{
		clearTimeout(timer);
		if(!picked) return;
		clearTimeout(feedback);
		clearTimeout(resize);
		copy.textContent="复制选段";
		for(const node of picked.marked) node.classList.remove("reader-selected");
		bar.hidden=true;
		if(picked.pane==="preview")
		{
			home.insertBefore(bar,next);
			bar.setAttribute("aria-label","正文选区");
		}
		picked=null;
	}
	function clear()
	{
		hide();
		if(selected()) document.getSelection().removeAllRanges();
	}
	function show()
	{
		hide();
		const item=selected();
		if(!item) return;
		const {part}=item;
		const range=whole_range(part,item.range,".formula");
		const root=range.commonAncestorContainer;
		const marked=[];
		if(root.nodeType===1)
		{
			for(const node of root.querySelectorAll('.formula,a[href^="#note/"],.preview'))
			{
				if(!range.intersectsNode(node)) continue;
				if(node.classList.contains("preview")) return;
				marked.push(node);
			}
		}
		const adding=!$("qa-panel").hidden || item.pane==="preview" && pausedHere?.();
		ask.lastChild.textContent=adding?"加入材料":"加入答疑";
		if(!place(bar,{...item,range},touch)) return;
		for(const node of marked) node.classList.add("reader-selected");
		picked={...item,range,marked};
	}
	function refresh()
	{
		const item=drag==null && selected();
		// Keep the header still while the reader extends a selection. The
		// next tap must already refer to the latest native handles.
		if(picked?.pane==="preview" && item?.pane==="preview")
		{
			clearTimeout(timer);
			picked.range=item.range.cloneRange();
		}
		else hide();
		if(item) timer=setTimeout(show,110);
	}
	function reposition(event)
	{
		if(!picked) return refresh();
		if(picked.pane==="preview")
		{
			if(event?.type==="resize")
			{
				clearTimeout(resize);
				resize=setTimeout(()=>reveal_preview(picked),110);
			}
			return;
		}
		clearTimeout(timer);
		bar.hidden=true;
		timer=setTimeout(()=>
		{
			if(!place(bar,picked,touch)) hide();
		},110);
	}
	function attach(item)
	{
		const ref=context({range:item.range,pane:item.pane});
		if(!ref) return notify(item.pane==="preview"?"预览来源已变化或原文不可用，请重新打开预览。":
			"未能读取选区，请在同一篇笔记的正文中重新选择。");
		clear();
		add(ref);
	}
	function text({part,range})
	{
		try {return copy_text(part,range);}
		catch(error)
		{
			if(error.message!=="tex") throw error;
			notify("未能取得公式原文，请重新打开笔记后再复制。");
			return "";
		}
	}
	bar.onpointerdown=e=>e.preventDefault();
	$("reader-clear").onclick=clear;
	$("reader-paragraph").onclick=()=>
	{
		if(picked) expand_paragraphs(picked.part,selected()?.range || picked.range);
	};
	function copied(item,label)
	{
		if(picked!==item) return;
		clearTimeout(feedback);
		copy.textContent=label;
		feedback=setTimeout(()=>copy.textContent="复制选段",1600);
	}
	copy.onclick=async()=>
	{
		const item=picked;
		if(!item) return;
		const value=text(item);
		if(!value) return;
		try
		{
			await navigator.clipboard.writeText(value);
			copied(item,"复制成功");
		}
		catch
		{
			copied(item,"复制失败");
			notify("请用系统菜单的「复制」或键盘快捷键复制选段。");
		}
	};
	document.addEventListener("copy",e=>
	{
		if(!e.clipboardData || e.defaultPrevented || e.target.closest?.(editable)) return;
		const item=selected();
		if(!item) return;
		const value=text(item);
		if(value==null) return;
		if(value) e.clipboardData.setData("text/plain",value);
		e.preventDefault();
	});
	ask.onclick=()=>{if(picked) attach(picked);};
	toggle.onpointerdown=e=>{if($("qa-panel").hidden && selected()) e.preventDefault();};

	document.addEventListener("selectionchange",refresh);
	document.addEventListener("click",e=>
	{
		const node=e.target.closest("#paper .formula,#reference .formula,#peek-body .formula");
		if(!node || node.closest("a,button,.preview") || selected()) return;
		if(node.closest(".call-title") && !node.closest("#peek-body")) return;
		const range=document.createRange();
		range.selectNode(node);
		const sel=document.getSelection();
		sel.removeAllRanges();
		sel.addRange(range);
	});
	document.addEventListener("pointerdown",e=>
	{
		if(bar.contains(e.target) || toggle.contains(e.target)) return;
		touch=e.pointerType==="touch" || e.pointerType==="pen";
		// A finger on the selected passage can be moving a handle or
		// scrolling a wide equation. Let selectionchange decide when it ends.
		if(picked?.pane==="preview" && touch && picked.part.contains(e.target)) return;
		if(picked?.pane==="preview" && !$("peek").contains(e.target)) clear();
		else hide();
		if(e.isPrimary && !touch && e.target.closest(panes)) drag=e.pointerId;
	},true);
	function release(e)
	{
		if(e.pointerId!==drag) return;
		drag=null;
		refresh();
	}
	document.addEventListener("pointerup",release,true);
	document.addEventListener("pointercancel",release,true);
	document.addEventListener("scroll",e=>
	{
		const item=picked || selected();
		if(item && (e.target.contains(item.part) || item.part.contains(e.target))) reposition();
	},true);
	document.addEventListener("keydown",e=>
	{
		if(e.key!=="Escape" || e.isComposing || e.defaultPrevented) return;
		const item=selected();
		if(!item || item.pane!=="preview" && (e.target.closest?.(editable) || document.querySelector("dialog[open]"))) return;
		e.preventDefault();
		e.stopPropagation();
		clear();
	},true);
	window.addEventListener("resize",reposition);
	window.visualViewport?.addEventListener("resize",reposition);
	window.visualViewport?.addEventListener("scroll",reposition);
	window.addEventListener("blur",()=>{drag=null;if(picked?.pane!=="preview") hide();});
	return {hide,selected,attach};
}
