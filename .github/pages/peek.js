const $=id=>document.getElementById(id);

function place(card,{link,y,point,touch,avoid})
{
	let rect=point || [...link.getClientRects()].find(r=>r.top<=y && y<=r.bottom) || link.getBoundingClientRect();
	const edge=12;
	// Leave the preview switch reachable unless a modal already covers the header.
	const top=edge+(card.closest("dialog")?0:document.querySelector("header").offsetHeight);
	const panel=link.closest(".collection,#comparison,#routes")?.getBoundingClientRect();
	const space=panel && innerWidth-panel.right-(touch?16:9)-edge,beside=space>=320;
	// On narrow screens leave no intervening row to trigger while moving into the card.
	const gap=touch?16:panel && !beside?0:9;
	// The highlighted graph branches and their labels finish painting after hover.
	const trail=avoid?.();
	const bounds=panel || trail || rect;
	const leftSpace=bounds.left-gap-edge,rightSpace=innerWidth-bounds.right-gap-edge;
	const vertical=trail && Math.max(trail.top-gap-top,innerHeight-trail.bottom-gap-edge)>=210;
	if(vertical) rect=trail;
	// A slightly narrower side card keeps the whole path visible on a tablet.
	const sideWidth=Math.max(leftSpace,rightSpace);
	if((touch && innerHeight<500 || trail && !vertical) && sideWidth>=(touch && trail?268:300))
	{
		const start=trail?Math.max(top,Math.min(rect.top-32,innerHeight-edge-400)):top;
		card.style.maxWidth=sideWidth+"px";
		card.style.left=(rightSpace>=leftSpace?bounds.right+gap:bounds.left-gap-card.offsetWidth)+"px";
		card.style.top=start+"px";
		card.style.bottom="auto";
		card.style.setProperty("--room",(innerHeight-start-edge)+"px");
		return;
	}
	card.style.maxWidth=beside?space+"px":"";
	const width=card.offsetWidth;
	const above=rect.top-gap-top,below=innerHeight-rect.bottom-gap-edge;
	let left=point?Math.max(link.getBoundingClientRect().left+edge,point.left-width+90):rect.left-22,room;
	card.style.top=card.style.bottom="auto";
	const sidebar=link.closest("#tree") && rect.right+gap+width+edge<=innerWidth;
	const outline=link.closest("#toc,#matches") && rect.left-gap>=width+edge;
	if(beside || sidebar || outline)
	{
		left=beside?panel.right+gap:sidebar?rect.right+gap:rect.left-gap-width;
		const upper=rect.top<innerHeight/2;
		const inset=Math.max(upper?top:edge,(upper?rect.top:innerHeight-rect.bottom)-18);
		card.style[upper?"top":"bottom"]=inset+"px";
		room=innerHeight-inset-(upper?edge:top);
	}
	else if(below>=above || (!touch && below>=Math.min(370,innerHeight*.55)))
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
	let active,pending,timer,blocked;
	const watch=new MutationObserver(()=>
	{
		if(active && (!active.link.isConnected || active.link.closest("[hidden]"))) dismiss();
	});

	const toggle=$("preview-toggle"),key="math-notes:previews:v1";
	let enabled=true;
	function set_enabled(value)
	{
		enabled=value;
		toggle.setAttribute("aria-checked",enabled);
		toggle.title=enabled?"关闭浮窗预览":"开启浮窗预览";
		if(!enabled) dismiss();
	}
	try {enabled=localStorage.getItem(key)!=="off";} catch {}
	set_enabled(enabled);
	toggle.onclick=()=>
	{
		set_enabled(!enabled);
		try {localStorage.setItem(key,enabled?"on":"off");} catch {}
	};
	window.addEventListener("storage",e=>
	{
		if(e.key===key || e.key===null) set_enabled(e.newValue!=="off");
	});

	function stay()
	{
		clearTimeout(timer);
		pending=null;
	}
	function dismiss()
	{
		stay();
		if(!active) return;
		watch.disconnect();
		const {link,title,focus}=active;
		if(title) link.setAttribute("title",title);
		link.removeAttribute("aria-details");
		active=null;
		focus?.(false);
		card.hidden=true;
		$("peek-save").hidden=true;
		body.removeAttribute("aria-busy");
		body.replaceChildren();
	}
	function schedule_close()
	{
		stay();
		if(active) timer=setTimeout(dismiss,active.graph || active.link.closest(".shelf")?280:180);
	}
	async function show(job)
	{
		dismiss();
		const {link,note,hash}=job;
		if(!link.isConnected || link.closest("[hidden]")) return;
		active=job;
		// A held path also works without the preview card.
		job.focus?.(true);
		if(!enabled) return;
		job.title=link.getAttribute("title");
		link.removeAttribute("title");
		const shelf=link.closest(".shelf,#pairs,#matches,#routes");
		if(shelf) watch.observe(shelf,{childList:true,subtree:true,attributeFilter:["hidden"]});
		const section=new URLSearchParams(hash.split("?")[1]).get("at");
		(link.closest("dialog") || document.body).append(card);
		course.data=note.course;
		$("peek-title").textContent=pretty(note.title);
		open.href=hash;
		link.setAttribute("aria-details","peek");
		card.classList.toggle("held",Boolean(job.touch));
		// Until the first finger lifts, the map must receive both fingers of a pinch.
		card.classList.toggle("holding-map",Boolean(job.touch && job.point));
		card.hidden=false;
		body.setAttribute("aria-busy","true");
		place(card,job);
		if(job.touch && job.avoid) requestAnimationFrame(()=>
		{
			// The highlighted labels now have their final positions.
			if(active===job) place(card,job);
		});
		try
		{
			const {part,entries,selected}=await preview_content(note,section);
			if(active!==job) return;
			excerpt(part,hash);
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
	function request(link,hash,y,point,avoid)
	{
		if(!enabled || pending?.touch || active?.touch) return;
		const same=job=>job?.link===link && job.hash===hash;
		if(same(active)) return stay();
		if(same(pending)) return;
		const note=linked_note(hash);
		if(!note) return;
		const graph=Boolean(point || link.dataset.preview);
		// Crossing another point on the way to the bookmark must not replace the card.
		if(graph && active?.graph) stay();
		else dismiss();
		const job=pending={link,note,hash,y,point,graph,avoid};
		timer=setTimeout(()=>show(job),240);
	}
	function source(target)
	{
		const link=target.closest('a[href^="#note/"],[data-preview]');
		if(link?.closest("#reader,#results,#selection,.shelf,#pairs,#matches,#routes")) return link;
	}
	function enter(e)
	{
		if(e.pointerType==="touch" || e.buttons) return;
		if(card.contains(e.target)) return stay();
		const link=source(e.target);
		if(!link) return;
		if(e.type==="focusin" && !link.matches(":focus-visible")) return;
		request(link,link.dataset.preview || link.getAttribute("href"),e.clientY);
	}
	function exit(e)
	{
		if(e.pointerType==="touch" || (pending || active)?.touch) return;
		const link=(pending || active)?.link;
		if(!link || card.contains(e.relatedTarget) || link.contains(e.relatedTarget)) return;
		if(link.contains(e.target) || card.contains(e.target)) schedule_close();
	}
	function point(canvas,hash,rect,avoid)
	{
		if((pending || active)?.touch) return;
		if(hash) request(canvas,hash,rect.y,rect,avoid);
		else if((pending || active)?.link===canvas) schedule_close();
	}
	// Only a completed hold consumes the tap. Scrolling and multi-touch stay native.
	function hold(e,link,hash,point,{consume,focus,avoid}={})
	{
		if(!e.isPrimary || !enabled && !focus) return;
		const note=linked_note(hash);
		if(!note) return;
		const job=pending={link,note,hash,point,focus,avoid,x:e.clientX,y:e.clientY,touch:true,pointer:e.pointerId};
		timer=setTimeout(()=>
		{
			consume?.();
			blocked=link;
			show(job);
		},460);
	}
	document.addEventListener("pointerdown",e=>
	{
		blocked=null;
		if(e.isPrimary && card.contains(e.target)) return;
		dismiss();
		if(e.pointerType!=="touch") return;
		const link=source(e.target);
		if(link) hold(e,link,link.dataset.preview || link.getAttribute("href"));
	},true);
	document.addEventListener("pointermove",e=>
	{
		const job=pending || active;
		if(job?.pointer===e.pointerId && Math.hypot(e.clientX-job.x,e.clientY-job.y)>=(job.point?5:9)) dismiss();
	},true);
	document.addEventListener("pointerup",e=>
	{
		if(pending?.pointer===e.pointerId) stay();
		if(active?.pointer===e.pointerId)
		{
			active.pointer=null;
			// The graph owns the path after a successful lift. Until then,
			// cancelling the hold (drag, pinch, pointercancel) clears both.
			active.focus=null;
			card.classList.remove("holding-map");
		}
	},true);
	function cancel(e)
	{
		if((pending || active)?.pointer===e.pointerId) dismiss();
	}
	document.addEventListener("pointercancel",cancel,true);
	document.addEventListener("lostpointercapture",cancel,true);
	document.addEventListener("contextmenu",e=>
	{
		const job=pending || active;
		if(job?.touch && job.link.contains(e.target)) e.preventDefault();
	});
	document.addEventListener("click",e=>
	{
		if(!blocked?.contains(e.target) || !e.detail) return;
		blocked=null;
		e.preventDefault();
		e.stopPropagation();
	},true);
	document.addEventListener("pointerover",enter);
	document.addEventListener("pointerout",exit);
	document.addEventListener("focusin",enter);
	document.addEventListener("focusout",exit);
	document.addEventListener("scroll",e=>
	{
		// Tab can scroll a newly focused link into view before the delay expires.
		const job=pending || active;
		if(job && (active || job.y!==undefined) && e.target.contains(job.link)) dismiss();
	},true);
	document.addEventListener("keydown",e=>
	{
		if(e.key==="Escape" && (active || pending))
		{
			if(active) e.preventDefault();
			dismiss();
		}
	},true);
	window.addEventListener("resize",dismiss);
	window.addEventListener("blur",dismiss);
	document.addEventListener("close",e=>
	{
		const job=pending || active;
		if(job && e.target.contains(job.link)) dismiss();
	},true);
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
	return {dismiss,point,hold};
}
