// Only the entry points live in the reader. No account or question data
// is opened before an explicit request for the panel.
const $=id=>document.getElementById(id);
export function question_entry(host)
{
	const toggle=$("qa-toggle"),panel=$("qa-panel"),ask=$("qa-selection");
	let instance,loading,picked,timer,paused,serial=0;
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
		const box=range.getBoundingClientRect();
		if(!box.width || box.bottom<0 || box.top>innerHeight) return hide();
		picked={range:range.cloneRange(),pane:part.id==="paper"?"main":"reference"};
		ask.lastChild.textContent=panel.hidden?(formula?"问公式":"问这段"):"加入材料";
		ask.hidden=false;
		const x=Math.max(8,Math.min(innerWidth-ask.offsetWidth-8,box.left+box.width/2-ask.offsetWidth/2));
		const y=box.bottom+ask.offsetHeight+14<innerHeight?box.bottom+7:box.top-ask.offsetHeight-7;
		ask.style.left=x+"px";
		ask.style.top=Math.max(6,y)+"px";
	}
	function selected()
	{
		const selection=document.getSelection();
		if(!selection?.rangeCount || selection.isCollapsed) return;
		const range=selection.getRangeAt(0);
		const node=range.commonAncestorContainer;
		const parent=node.nodeType===1?node:node.parentElement;
		if(parent.closest("button,.preview")) return;
		const part=parent.closest("#paper,#reference");
		if(part) return {part,range};
	}
	document.addEventListener("selectionchange",()=>
	{
		hide();
		if(document.getSelection()?.isCollapsed) return;
		timer=setTimeout(()=>
		{
			const s=selected();
			if(s) offer(s.range,s.part);
		},160);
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
		if(!e.isPrimary || !ask.contains(e.target)) hide();
	},true);
	document.addEventListener("scroll",e=>{if(e.target!==panel && !panel.contains(e.target)) hide();},true);
	window.addEventListener("resize",hide);
	ask.onpointerdown=e=>e.preventDefault();
	ask.onclick=()=>
	{
		if(!picked) return;
		const ref=host.context(picked);
		if(ref) open({ref},"add");
		else hide();
	};
	toggle.disabled=false;
	toggle.onclick=()=>
	{
		if(!panel.hidden) close();
		else if(toggle.hasAttribute("aria-busy"))
		{
			serial++;toggle.removeAttribute("aria-busy");
		}
		else open();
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
