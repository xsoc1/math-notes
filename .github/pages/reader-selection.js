import {copy_text} from "./reading-context.js";
import {expand_paragraphs,whole_range} from "./selection.js";

const $=id=>document.getElementById(id);
const editable="input,textarea,[contenteditable]";
const panes="#paper,#reference";

function selected()
{
	const sel=document.getSelection();
	if(sel?.rangeCount!==1 || sel.isCollapsed) return;
	const range=sel.getRangeAt(0),node=range.commonAncestorContainer;
	const el=node.nodeType===1?node:node.parentElement;
	if(!el || el.closest("button,.preview,[hidden],"+editable)) return;
	const part=el.closest(panes);
	if(!part) return;
	return {range,part,pane:part.id==="paper"?"main":"reference",
		backwards:sel.focusNode===range.startContainer && sel.focusOffset===range.startOffset};
}

// Use the pane's actual rectangle: the two articles can swap sides or stack.
// On touch screens keep the controls at the farther edge, away from the
// system edit menu, the magnifier and the handles at both ends.
function place(bar,{part,range,backwards},touch)
{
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

export function reader_selection({context,notify,add})
{
	const bar=$("reader-selection"),ask=$("qa-selection"),copy=$("reader-copy"),toggle=$("qa-toggle");
	let picked,drag,timer,feedback,touch=false;
	function hide()
	{
		clearTimeout(timer);
		if(!picked) return;
		clearTimeout(feedback);
		copy.textContent="复制选段";
		for(const node of picked.marked) node.classList.remove("reader-selected");
		picked=null;
		bar.hidden=true;
	}
	function clear()
	{
		hide();
		if(selected()) document.getSelection().removeAllRanges();
	}
	function show()
	{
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
		ask.lastChild.textContent=$("qa-panel").hidden?"加入答疑":"加入材料";
		if(!place(bar,{...item,range},touch)) return;
		for(const node of marked) node.classList.add("reader-selected");
		picked={...item,range,marked};
	}
	function refresh()
	{
		hide();
		if(drag==null && selected()) timer=setTimeout(show,110);
	}
	function reposition()
	{
		if(!picked) return refresh();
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
		if(!ref) return notify("未能读取选区，请在同一篇笔记的正文中重新选择。");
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
	copy.onclick=async()=>
	{
		const item=picked;
		if(!item) return;
		const value=text(item);
		if(!value) return;
		try
		{
			await navigator.clipboard.writeText(value);
			if(picked!==item) return;
			clearTimeout(feedback);
			copy.textContent="复制成功";
			feedback=setTimeout(()=>copy.textContent="复制选段",1600);
		}
		catch {notify("请用系统菜单的「复制」或键盘快捷键复制选段。");}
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
		const node=e.target.closest("#paper .formula,#reference .formula");
		if(!node || node.closest("a,button,.preview,.call-title") || selected()) return;
		const range=document.createRange();
		range.selectNode(node);
		const sel=document.getSelection();
		sel.removeAllRanges();
		sel.addRange(range);
	});
	document.addEventListener("pointerdown",e=>
	{
		if(bar.contains(e.target) || toggle.contains(e.target)) return;
		hide();
		touch=e.pointerType==="touch" || e.pointerType==="pen";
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
		if(e.key!=="Escape" || e.isComposing || e.defaultPrevented || e.target.closest?.(editable) ||
			document.querySelector("dialog[open]") || !selected()) return;
		e.preventDefault();
		e.stopPropagation();
		clear();
	},true);
	window.addEventListener("resize",reposition);
	window.visualViewport?.addEventListener("resize",reposition);
	window.visualViewport?.addEventListener("scroll",reposition);
	window.addEventListener("blur",()=>{drag=null;hide();});
	return {hide,selected,attach};
}
