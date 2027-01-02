import {reader_selection} from "./reader-selection.js";

// Only the entry points live in the reader. No account or question data
// is opened before an explicit request for the panel.
const $=id=>document.getElementById(id);
export function question_entry(host)
{
	const toggle=$("qa-toggle"),panel=$("qa-panel");
	let instance,loading,paused,serial=0;
	const picking=()=>!!instance?.picking();
	const pausedHere=()=>paused && paused.url===location.href && paused.focus===current()?.hash;
	const excerpt=reader_selection({context:host.context,notify:host.notify,pausedHere,add(ref)
	{
		if(!picking()) return open({ref},"add");
		$("peek").closest("dialog")?.close();
		host.interrupt();
		instance.take([{ref}]);
	}});
	function close(switching=false)
	{
		serial++;
		excerpt.hide();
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
		excerpt.hide();
		const overlay=$("peek").closest("dialog");
		overlay?.close();
		host.interrupt();
		toggle.setAttribute("aria-busy","true");
		try
		{
			loading??=init();
			instance=await loading;
			if(id!==serial) return;
			// Switching to Preview to collect a passage is not closing the
			// conversation. Only resume on the same page and graph focus.
			const resume=action==="open"?paused?.url===location.href && paused.focus===target?.hash:
				action==="add" && target.ref?.pane==="preview" && pausedHere();
			paused=null;
			if(panel.hidden) host.layout(true);
			if(resume) instance.resume();
			if(!resume || action==="add") await instance.open(target,action);
		}
		catch(error)
		{
			if(!instance) loading=null;
			if(id!==serial) return;
			host.notify("答疑栏未能打开，请检查网络后重试。");
		}
		finally {if(id===serial) toggle.removeAttribute("aria-busy");}
	}

	toggle.disabled=false;
	toggle.onclick=()=>
	{
		if(!panel.hidden) close();
		else if(toggle.hasAttribute("aria-busy"))
		{
			serial++;toggle.removeAttribute("aria-busy");
		}
		else
		{
			const s=excerpt.selected();
			if(s) excerpt.attach(s);
			else open();
		}
	};
	document.addEventListener("keydown",e=>
	{
		if(e.key!=="Escape"||e.defaultPrevented||e.isComposing||!picking()||document.querySelector("dialog[open]")) return;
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
		route(){excerpt.hide();if(!panel.hidden) instance?.visit(current());}
	};
}
