const $=id=>document.getElementById(id);

function place(card,link,y)
{
	const rect=[...link.getClientRects()].find(r=>r.top<=y && y<=r.bottom) || link.getBoundingClientRect();
	const edge=12;
	const panel=link.closest(".collection")?.getBoundingClientRect();
	const space=panel && innerWidth-panel.right-9-edge,beside=space>=320;
	// On narrow screens leave no intervening row to trigger while moving into the card.
	const gap=panel && !beside?0:9;
	card.style.maxWidth=beside?space+"px":"";
	const width=card.offsetWidth;
	const above=rect.top-gap-edge,below=innerHeight-rect.bottom-gap-edge;
	let left=rect.left-22,room=innerHeight-2*edge;
	card.style.top=card.style.bottom="auto";
	const sidebar=link.closest("#tree") && rect.right+gap+width+edge<=innerWidth;
	const outline=link.closest("#toc") && rect.left-gap>=width+edge;
	if(beside || sidebar || outline)
	{
		left=beside?panel.right+gap:sidebar?rect.right+gap:rect.left-gap-width;
		const upper=rect.top<innerHeight/2;
		const inset=Math.max(edge,(upper?rect.top:innerHeight-rect.bottom)-18);
		card.style[upper?"top":"bottom"]=inset+"px";
		room=innerHeight-inset-edge;
	}
	else if(below>=Math.min(370,innerHeight*.55) || below>=above)
	{
		card.style.top=rect.bottom+gap+"px";
		room=below;
	}
	else
	{
		card.style.bottom=innerHeight-rect.top+gap+"px";
		room=above;
	}
	card.style.left=Math.max(edge,Math.min(left,innerWidth-width-edge))+"px";
	card.style.setProperty("--room",room+"px");
}

// A lecture section can span hundreds of equations. Keep its first complete paragraphs.
function excerpt(part,href)
{
	let count=0,fields=0;
	const size=part.childElementCount;
	for(const node of [...part.children])
	{
		if(count>=12 || fields>=48) node.remove();
		else
		{
			count++;
			fields+=node.querySelectorAll(".formula").length;
		}
	}
	for(const node of part.querySelectorAll("[id]")) node.removeAttribute("id");
	for(const node of part.querySelectorAll(".folded")) node.classList.remove("folded");
	for(const node of part.querySelectorAll("pre.mermaid")) node.remove();
	if(count<size && part.textContent.trim())
	{
		const more=document.createElement("a");
		more.href=href;
		more.textContent="查看完整内容 →";
		part.append(more);
	}
}

export function link_previews({linked_note,preview_content,bookmarks,math_ready,pretty,icon})
{
	const card=$("peek"),body=$("peek-body"),open=$("peek-open");
	const course=document.createTextNode("");
	$("peek-course").append(course);
	let active,leave;
	const watch=new MutationObserver(()=>
	{
		if(active && (!active.link.isConnected || active.link.closest("[hidden]"))) dismiss();
	});

	function dismiss()
	{
		if(!active) return;
		clearTimeout(active.timer);
		clearTimeout(leave);
		watch.disconnect();
		const {link,title}=active;
		if(title) link.title=title;
		link.removeAttribute("aria-details");
		active=null;
		card.hidden=true;
		$("peek-save").hidden=true;
		body.removeAttribute("aria-busy");
		body.replaceChildren();
	}
	function schedule_close(e)
	{
		if(!active || card.contains(e.relatedTarget) || active.link.contains(e.relatedTarget)) return;
		if(card.hidden) dismiss();
		else
		{
			clearTimeout(leave);
			leave=setTimeout(dismiss,active.link.closest(".shelf")?280:180);
		}
	}
	async function show(job)
	{
		const {link,note,y}=job;
		if(!link.isConnected || link.closest("[hidden]")) return dismiss();
		const section=new URLSearchParams(link.hash.split("?")[1]).get("at");
		(link.closest("dialog") || document.body).append(card);
		course.data=note.course;
		$("peek-title").textContent=pretty(note.title);
		open.href=link.hash;
		link.setAttribute("aria-details","peek");
		card.hidden=false;
		body.setAttribute("aria-busy","true");
		place(card,link,y);
		try
		{
			const {part,entries,selected}=await preview_content(note,section);
			if(active!==job) return;
			excerpt(part,link.hash);
			if(!part.textContent.trim()) throw Error("Empty preview");
			bookmarks.preview(note,part,entries,selected);
			for(const label of part.querySelectorAll(".call-title")) label.insertAdjacentHTML("afterbegin",icon("gem"));
			const fields=[...part.querySelectorAll(".formula")].filter(f=>!f.firstElementChild);
			body.replaceChildren(part);
			if(fields.length)
			{
				await math_ready();
				if(active!==job) return;
				await MathJax.typesetPromise(fields);
				MathJax.typesetClear(fields);
			}
		}
		catch
		{
			if(active===job)
			{
				$("peek-save").hidden=true;
				body.textContent="预览未能加载，请点标题查看原文。";
			}
		}
		finally
		{
			if(active===job)
			{
				body.removeAttribute("aria-busy");
				body.scrollTop=0;
			}
		}
	}
	function enter(e)
	{
		if(e.pointerType==="touch" || e.buttons) return;
		if(card.contains(e.target)) return clearTimeout(leave);
		const link=e.target.closest('a[href^="#note/"]');
		if(!(link instanceof HTMLAnchorElement) || !link.closest("#reader,#results,#selection,.shelf")) return;
		if(e.type==="focusin" && !link.matches(":focus-visible")) return;
		if(link===active?.link) return clearTimeout(leave);
		dismiss();
		const note=linked_note(link.hash);
		if(!note) return;
		const job=active={link,note,y:e.clientY,title:link.title};
		const shelf=link.closest(".shelf");
		if(shelf) watch.observe(shelf,{childList:true,subtree:true,attributeFilter:["hidden"]});
		link.removeAttribute("title");
		job.timer=setTimeout(()=>show(job),240);
	}
	function exit(e)
	{
		if(active && (active.link.contains(e.target) || card.contains(e.target))) schedule_close(e);
	}
	document.addEventListener("pointerover",enter);
	document.addEventListener("pointerout",exit);
	document.addEventListener("focusin",enter);
	document.addEventListener("focusout",exit);
	document.addEventListener("scroll",e=>
	{
		// Tab can scroll a newly focused link into view before the delay expires.
		if(active && (!card.hidden || active.y!==undefined) && e.target.contains(active.link)) dismiss();
	},true);
	document.addEventListener("pointerdown",e=>{if(!card.contains(e.target)) dismiss();});
	document.addEventListener("keydown",e=>
	{
		if(e.key==="Escape" && active)
		{
			e.preventDefault();
			dismiss();
		}
	});
	window.addEventListener("resize",dismiss);
	window.addEventListener("blur",dismiss);
	document.addEventListener("close",e=>{if(active && e.target.contains(active.link)) dismiss();},true);
	card.onclick=e=>
	{
		const panel=card.closest("dialog"),a=e.target.closest("a");
		if(!panel || !a || e.ctrlKey || e.metaKey || e.shiftKey) return;
		// Follow the original row so "recent" resumes the saved reading position.
		if(panel.matches(".collection") && a.href===active?.link.href)
		{
			e.preventDefault();
			active.link.click();
		}
		else panel.close();
	};
	$("peek-close").onclick=dismiss;
	return dismiss;
}
