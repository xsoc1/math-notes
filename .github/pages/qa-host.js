// Only the entry points live in the reader. No account or question data
// is opened before an explicit request for the panel.
const $=id=>document.getElementById(id);
export function question_entry(host)
{
	const toggle=$("qa-toggle"),panel=$("qa-panel"),ask=$("qa-selection");
	let instance,loading,picked,timer,paused,drag,serial=0;
	function hide()
	{
		clearTimeout(timer);
		picked=null;
		ask.hidden=true;
	}
	function close(switching=false)
	{
		serial++;
		hide();
		toggle.removeAttribute("aria-busy");
		if(!panel.hidden)
		{
			paused=switching&&instance.pause()?{url:location.href,focus:current()?.hash}:null;
			if(!paused) instance.leave();
		}
		host.layout(false,switching);
	}
	function current()
	{
		if(!$("graph").hidden)
		{
			const hash=host.graph();
			return hash?{hash}:null;
		}
		return host.context()?{pane:"main"}:null;
	}
	function init()
	{
		const style=$("qa-style");
		const css=new Promise((resolve,reject)=>
		{
			if(style.sheet) return resolve();
			style.onload=resolve;
			style.onerror=()=>{style.removeAttribute("rel");reject(Error("qa.css"));};
			style.rel="stylesheet";
		});
		return Promise.all([import($("qa-code").href),css]).then(([{questions}])=>
			questions(panel,{...host,current,close}));
	}
	async function open(target=current(),action="open")
	{
		const id=++serial;
		hide();
		const overlay=$("peek").closest("dialog");
		overlay?.close();
		host.interrupt();
		toggle.setAttribute("aria-busy","true");
		try
		{
			loading??=init();
			instance=await loading;
			if(id!==serial) return;
			if(panel.hidden) host.layout(true);
			const resume=action==="open"&&paused?.url===location.href&&paused.focus===target?.hash;
			paused=null;
			if(resume) instance.resume();
			else await instance.open(target,action);
		}
		catch(error)
		{
			if(!instance) loading=null;
			if(id!==serial) return;
			host.notify("答疑栏未能打开，请检查网络后重试。");
		}
		finally {if(id===serial) toggle.removeAttribute("aria-busy");}
	}

	function offer(range,part,formula=false)
	{
		const bounds=part.closest("#scroll,#side-scroll").getBoundingClientRect();
		const top=bounds.top+(part.id==="paper"?$("pathbar").offsetHeight:0);
		const lines=[...range.getClientRects()].filter(r=>r.width && r.height && r.bottom>top && r.top<bounds.bottom &&
			r.right>bounds.left && r.left<bounds.right);
		if(!lines.length) return hide();
		const first=lines[0],last=lines.at(-1);
		const sel=document.getSelection();
		const backwards=!formula && sel.focusNode===range.startContainer && sel.focusOffset===range.startOffset;
		const end=backwards?first:last;
		picked={range:range.cloneRange(),pane:part.id==="paper"?"main":"reference",formula};
		ask.lastChild.textContent=panel.hidden?(formula?"问公式":"问这段"):"加入材料";
		ask.hidden=false;
		const middle=end.left+end.width/2;
		const x=Math.max(bounds.left+8,Math.min(bounds.right-ask.offsetWidth-8,middle-ask.offsetWidth/2));
		const above=first.top-ask.offsetHeight-12,below=last.bottom+12;
		const bottom=bounds.bottom-ask.offsetHeight-6;
		let y=backwards?above:below;
		if(y<top || y>bottom) y=backwards?below:above;
		if(y<top || y>bottom) y=backwards?bottom:top+6;
		ask.style.left=x+"px";
		ask.style.top=Math.max(top,y)+"px";
	}
	function selected()
	{
		const selection=document.getSelection();
		if(!selection?.rangeCount || selection.isCollapsed) return;
		const range=selection.getRangeAt(0);
		const node=range.commonAncestorContainer;
		const parent=node.nodeType===1?node:node.parentElement;
		if(!parent || parent.closest("button,.preview,[hidden]")) return;
		const part=parent.closest("#paper,#reference");
		if(part) return {part,range};
	}
	function refresh()
	{
		hide();
		if(drag!=null || !selected()) return;
		timer=setTimeout(()=>
		{
			const s=selected();
			if(s) offer(s.range,s.part);
		},110);
	}
	document.addEventListener("selectionchange",()=>
	{
		if(picked?.formula && document.getSelection()?.isCollapsed) return;
		refresh();
	});
	document.addEventListener("click",e=>
	{
		const node=e.target.closest("#paper .formula,#reference .formula");
		if(!node || node.closest("a,button,.preview,.call-title") || selected()) return;
		const range=document.createRange();
		range.selectNode(node);
		offer(range,node.closest("#paper,#reference"),true);
	});
	document.addEventListener("pointerdown",e=>
	{
		if(ask.contains(e.target) || toggle.contains(e.target)) return;
		hide();
		if(e.isPrimary && e.pointerType==="mouse" && e.target.closest("#paper,#reference")) drag=e.pointerId;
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
		if(e.target===panel || panel.contains(e.target)) return;
		if(picked || selected()) refresh();
	},true);
	window.addEventListener("resize",refresh);
	window.addEventListener("blur",()=>{drag=null;hide();});
	ask.onpointerdown=e=>e.preventDefault();
	function ask_about(item)
	{
		const ref=host.context(item);
		hide();
		if(!ref) return host.notify("未能读取选区，请在同一篇笔记的正文中重新选择。");
		document.getSelection()?.removeAllRanges();
		open({ref},"add");
	}
	ask.onclick=()=>{if(picked) ask_about(picked);};
	toggle.disabled=false;
	toggle.onpointerdown=e=>{if(panel.hidden && selected()) e.preventDefault();};
	toggle.onclick=()=>
	{
		if(!panel.hidden) close();
		else if(toggle.hasAttribute("aria-busy"))
		{
			serial++;toggle.removeAttribute("aria-busy");
		}
		else
		{
			const s=selected();
			if(s) ask_about({range:s.range,pane:s.part.id==="paper"?"main":"reference"});
			else open();
		}
	};
	const picking=()=>!!instance?.picking();
	document.addEventListener("keydown",e=>
	{
		if(e.key!=="Escape"||e.isComposing||!picking()||document.querySelector("dialog[open]")) return;
		e.preventDefault();e.stopPropagation();
		instance.endPick();
	},true);
	$("peek-ask").onclick=()=>
	{
		const hash=$("peek-open").hash;
		if(picking()) instance.take([{hash}]);
		else open({hash},"add");
	};
	$("path-list").addEventListener("click",e=>
	{
		const button=e.target.closest(".qa-path");
		if(!button) return;
		const row=button.parentElement;
		const path=[...row.querySelectorAll("a")].map(a=>({hash:a.hash,use:a.classList.contains("usage-link"),arrow:a.textContent}));
		if(picking()) instance.take(path,{path:true});
		else open({path},"path");
	});
	return {
		open,close,picking,
		sources:()=>instance?.sources()||[],
		take:hash=>instance.take([{hash}]),
		summary:summary=>picking()?instance.take([{summary}]):open({summary},"scope"),
		endPick:()=>instance?.endPick(),
		settle(){if(!panel.hidden) instance?.settle();},
		route(){hide();if(!panel.hidden) instance?.visit(current());}
	};
}
