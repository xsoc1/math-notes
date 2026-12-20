import {cited_path} from "./usage.js";

const $=id=>document.getElementById(id);
const tolerance=5,preview_delay=240;

// Measure from the start of a pause, not from the last event. A slow sweep
// in small steps must not look like a stationary pointer with a little jitter.
export function pointer_intent(delay,fire)
{
	let target,x,y,timer;
	function clear()
	{
		clearTimeout(timer);
		target=timer=null;
	}
	function move(item,e)
	{
		if(!item || e.buttons || e.pointerType==="touch") return clear();
		if(target===item && (timer===null || Math.hypot(e.clientX-x,e.clientY-y)<tolerance)) return;
		clear();
		target=item;
		x=e.clientX;y=e.clientY;
		timer=setTimeout(()=>{timer=null;fire(item);},delay);
	}
	return {move,clear};
}

const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
const distance=(rect,x,y)=>Math.hypot(x-clamp(x,rect.left,rect.right),y-clamp(y,rect.top,rect.bottom));
const overlap=(a,b)=>Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*
	Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));

// Score the margins once, after the math has settled. Keep a clear path
// beyond the pointer in the direction it was traveling. Never chase it.
export function preview_margin(field,width,height,job,source,keep=[])
{
	const {x,y,heading}=job,top=field.top,bottom=field.bottom-height;
	if(bottom<top||width>field.right-field.left) return;
	const middle=clamp(y-height*.32,top,bottom);
	let best,cost=Infinity;
	for(const left of [field.left,field.right-width])
		for(const start of [middle,top,bottom])
		{
			const rect={left,right:left+width,top:start,bottom:start+height};
			const gap=distance(rect,x,y);
			if(gap<48||overlap(rect,source)) continue;
			let score=Math.abs(gap-195)*.28+Math.abs(start-middle)*.18;
			if(gap<96) score+=3*(96-gap);
			if(x>=left-20&&x<=rect.right+20) score+=190;
			if(heading) for(const step of [55,105,165,240,310])
			{
				const d=distance(rect,x+heading.x*step,y+heading.y*step);
				score+=Math.max(0,42-d)*(step<180?6:2);
			}
			for(const r of keep)
			{
				const area=overlap(rect,r);
				if(area) score+=170+area*500/Math.max(1,Math.min(width*height,r.width*r.height));
			}
			if(score<cost){cost=score;best=rect;}
		}
	return best;
}

function margin_preview(card,job,rect,box)
{
	const {link}=job;
	if(job.touch||job.keyboard||!Number.isFinite(job.x)||!link.closest("#paper,#reference")) return;
	// Preserve the whole line, since adjacent links often occur in the same proof.
	const column=link.closest("p,li,td,#paper,#reference").getBoundingClientRect();
	const lane=new DOMRect(column.left,rect.top-9,column.width,rect.height+18);
	const field={left:16,right:innerWidth-16,top:document.querySelector("header").getBoundingClientRect().bottom+12,bottom:innerHeight-14};
	if(field.bottom-field.top<195||field.right-field.left<560) return;
	let width=clamp(Math.floor((field.right-field.left)*.32),300,448),room=field.bottom-field.top;
	const side=Math.max(lane.left-field.left,field.right-lane.right)-1;
	const vertical=Math.max(lane.top-field.top,field.bottom-lane.bottom)-1;
	if(side>=300) width=Math.min(width,Math.floor(side));
	else if(vertical>=195) room=Math.min(room,Math.floor(vertical));
	card.style.maxWidth=width+"px";
	card.style.setProperty("--room",room+"px");
	const margin=preview_margin(field,card.offsetWidth,card.offsetHeight,job,rect,box?[lane,box]:[lane]);
	if(!margin)
	{
		card.style.maxWidth="";
		card.style.removeProperty("--room");
		return;
	}
	card.style.left=Math.round(margin.left)+"px";
	card.style.top=Math.round(margin.top)+"px";
	card.style.bottom="auto";
	return true;
}

// Only the reader, saved items and search results use a floating card.
// Graph previews occupy a reserved region and never need pointer positioning.
function place(card,job)
{
	const {link,y,touch}=job;
	let rect=[...link.getClientRects()].find(r=>r.top<=y && y<=r.bottom) || link.getBoundingClientRect();
	const edge=12;
	const top=edge+(card.closest("dialog")?0:document.querySelector("header").offsetHeight);
	const panel=link.closest("dialog")?.getBoundingClientRect();
	const space=panel && innerWidth-panel.right-(touch?16:9)-edge,beside=space>=320;
	const gap=touch?16:panel && !beside?0:9;
	const box=link.closest("#paper .call")?.getBoundingClientRect();
	if(margin_preview(card,job,rect,box)) return;
	if(box && Math.max(box.top-top,innerHeight-edge-box.bottom)>=Math.min(350,card.offsetHeight)+gap)
		rect=box;
	const bounds=panel||rect;
	const leftSpace=bounds.left-gap-edge,rightSpace=innerWidth-bounds.right-gap-edge;
	const sideWidth=Math.max(leftSpace,rightSpace);
	if(touch&&innerHeight<500&&sideWidth>=300)
	{
		card.style.maxWidth=sideWidth+"px";
		card.style.left=(rightSpace>=leftSpace?bounds.right+gap:bounds.left-gap-card.offsetWidth)+"px";
		card.style.top=top+"px";
		card.style.bottom="auto";
		card.style.setProperty("--room",(innerHeight-edge-top)+"px");
		return;
	}
	card.style.maxWidth=beside?space+"px":rect===box && box.width>=310?box.width+"px":"";
	const width=card.offsetWidth;
	const above=rect.top-gap-top,below=innerHeight-rect.bottom-gap-edge;
	let left=rect===box?rect.left:rect.left-22,room;
	card.style.top=card.style.bottom="auto";
	const sidebar=link.closest("#tree") && rect.right+gap+width+edge<=innerWidth;
	const outline=link.closest("#toc") && rect.left-gap>=width+edge;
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

function clean_excerpt(part,href,more)
{
	for(const node of part.querySelectorAll(".folded")) node.classList.remove("folded");
	for(const node of part.querySelectorAll("pre.mermaid")) node.remove();
	if(more && part.textContent.trim())
	{
		const link=document.createElement("a");
		link.href=href;
		link.textContent="查看完整内容 →";
		part.append(link);
	}
}

export function link_previews({linked_note,preview_content,prepare_preview,warm_note,bookmarks,fill_math,pretty,icon,pinned,compare_note})
{
	const card=$("peek"),body=$("peek-body"),open=$("peek-open");
	const kind=$("peek-kind"),save=$("peek-save"),reduced=matchMedia("(prefers-reduced-motion: reduce)");
	const course=document.createTextNode("");
	$("peek-course").append(course);
	const warm=pointer_intent(90,item=>enabled?preload(item):warm_note(item)),preview=pointer_intent(preview_delay,show);
	const rail=$("graph-rail"),slot=$("rail-slot");
	let active,pending,timer,holdWarm,blocked,effect,leaving,inspector;
	let mouseX,mouseY,heading,lastMove=0,paused=false;
	function moving(e)
	{
		return !paused && !e.buttons && e.pointerType!=="touch";
	}
	const watch=new MutationObserver(()=>
	{
		if(active && (!active.link.isConnected || active.link.closest("[hidden]"))) dismiss();
	});

	const toggle=$("preview-toggle"),key="math-notes:previews:v1";
	let enabled=true;
	function mode(graph)
	{
		const label=graph?"预览侧栏":"浮窗预览";
		toggle.firstElementChild.firstChild.data=label.slice(0,2);
		toggle.firstElementChild.lastElementChild.textContent=label.slice(2);
		toggle.setAttribute("aria-label",label);
		toggle.title=(enabled?"关闭":"开启")+label;
	}
	function set_enabled(value)
	{
		enabled=value;
		toggle.setAttribute("aria-checked",enabled);
		mode(!$("graph").hidden);
		rail.hidden=!enabled;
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

	function prepare(job)
	{
		if(!job.ready)
		{
			job.section=new URLSearchParams(job.hash.split("?")[1]).get("at");
			job.ready=prepare_preview(job.note,job.section);
		}
		return job.ready;
	}
	function preload(job)
	{
		if(document.body.classList.contains("qa-open") && job.link.closest("#graph")) return;
		if(job===pending && enabled && !navigator.connection?.saveData) prepare(job);
	}
	function cancel_pending()
	{
		warm.clear();
		preview.clear();
		clearTimeout(timer);
		clearTimeout(holdWarm);
		pending=null;
	}
	function stay()
	{
		cancel_pending();
		clearTimeout(leaving?.timer);
		leaving=null;
	}
	function hide()
	{
		if(effect)
		{
			effect.onfinish=null;
			effect.cancel();
		}
		effect=null;
		card.hidden=true;
		if(card.parentElement===slot) inspector?.clear();
		card.inert=false;
		save.hidden=true;
		body.replaceChildren();
	}
	function dismiss()
	{
		cancel_pending();
		retire(false);
	}
	// Adjusting a map or crossing a gap cancels an unconfirmed hover,
	// not the excerpt the reader is using in the fixed column.
	function interrupt()
	{
		if(active?.docked&&active.pointer==null) stay();
		else dismiss();
	}
	function retire(fade,keep=false)
	{
		clearTimeout(leaving?.timer);
		leaving=null;
		if(!active)
		{
			if(!card.hidden && !fade) hide();
			return;
		}
		watch.disconnect();
		const {link,title,focus,stage}=active;
		stage?.remove();
		if(title) link.setAttribute("title",title);
		link.removeAttribute("aria-details");
		active=null;
		focus?.(false);
		if(keep) return;
		if(!fade || card.hidden || reduced.matches) return hide();
		// No click or drag should land on a departing card.
		card.inert=true;
		const {opacity,transform}=getComputedStyle(card);
		effect?.cancel();
		effect=card.animate([{opacity,transform},{opacity:0,transform}],{duration:80,easing:"ease-out",fill:"forwards"});
		effect.onfinish=hide;
	}
	function leave(e)
	{
		if(!active||active.docked) return;
		// An unfinished request loses its right to display immediately. Once
		// visible, allow the pointer to cross the gap to the bookmark button.
		if(card.hidden) return retire(false);
		const rect=leaving?.rect || card.getBoundingClientRect();
		if(!leaving)
		{
			leaving={rect,distance:active.x==null?Infinity:distance(rect,active.x,active.y)};
			leaving.timer=setTimeout(()=>retire(true),active.link.closest(".shelf")?280:180);
		}
		if(e?.clientX===undefined) return;
		const next=distance(rect,e.clientX,e.clientY);
		if(next>leaving.distance+tolerance) return retire(true);
		if(Math.hypot(e.clientX-active.x,e.clientY-active.y)>32&&next>=leaving.distance&&
			distance(rect,active.x,active.y)-next<8) return retire(true);
		if(next<leaving.distance)
		{
			// Approaching a card beside a long path can take several hundred ms.
			clearTimeout(leaving.timer);
			leaving.timer=setTimeout(()=>retire(true),180);
			leaving.distance=next;
		}
	}
	// Keep the current title, favorite target and equations together until the
	// next excerpt is complete. A superseded request never owns the visible UI.
	async function show(job)
	{
		const {link,note,hash}=job;
		if(!link.isConnected||link.closest("[hidden]")) return;
		const docked=job.docked=Boolean(link.closest("#graph"));
		if(docked && document.body.classList.contains("qa-open"))
		{
			stay();
			job.focus?.(true);
			if(job.focus) active=job;
			return;
		}
		stay();
		retire(false,docked&&card.parentElement===slot);
		active=job;
		job.focus?.(true);
		if(!enabled) return;
		job.title=link.getAttribute("title");
		link.removeAttribute("title");
		const shelf=!docked&&link.closest(".shelf,#results");
		if(shelf) watch.observe(shelf,{childList:true,subtree:true,attributeFilter:["hidden"]});
		const host=docked?slot:link.closest("dialog")||$("peek-layer");
		const via=cited_path(hash);
		let subtitle=note.course;
		if(via) subtitle+=" · 引用《"+via.split("/").at(-1).replace(/\.md$/,"")+"》";
		let badge=via?"使用处":"",result;
		try
		{
			const packet=await prepare(job);
			if(active!==job) return;
			result=await preview_content(note,job.section,packet);
			if(active!==job) return;
			const {part,selected,more}=result;
			clean_excerpt(part,hash,more);
			if(!part.textContent.trim()) throw Error("Empty preview");
			const caption=selected?.primary&&selected.host;
			if(!via&&caption&&!caption.childElementCount)
			{
				const match=caption.textContent.trim().match(/^(定义|定理|引理|命题|推论)\s*·\s*(?:对照原书\s*)?(§.+)$/);
				if(match)
				{
					badge=match[1];
					subtitle+=" · "+match[2];
					caption.remove();
				}
			}
			for(const label of part.querySelectorAll(".call-title")) label.insertAdjacentHTML("afterbegin",icon("gem"));
			// Equation batches require connected nodes. Lay out in a hidden
			// sibling rather than temporarily replacing the previous preview.
			for(const node of part.querySelectorAll("[id]")) node.removeAttribute("id");
			if(part.querySelector("[data-eq],mjx-container"))
			{
				const stage=job.stage=document.createElement("div");
				stage.className="peek-stage";
				stage.inert=true;
				stage.append(part);
				host.append(stage);
				const fields=stage.querySelectorAll("[data-eq]");
				if(fields.length) await fill_math(fields);
				if(active!==job) return;
				void stage.offsetHeight;
				await document.fonts.ready;
				if(active!==job) return;
				part.append(...stage.childNodes);
			}
		}
		catch(error)
		{
			if(active!==job) return;
			result=null;
			badge="";
			if(job.initial){dismiss();return;}
			body.textContent=error.cause?.message==="changed"?"笔记目录已变更，请刷新阅读站后重新定位。":
				!navigator.onLine?"这篇笔记暂时无法离线预览，请联网后再试。":"预览未能加载，请点标题查看原文。";
		}
		finally
		{
			job.stage?.remove();
			job.stage=null;
		}
		if(active!==job) return;
		if(!link.isConnected||link.closest("[hidden]")) return dismiss();
		if(card.parentElement!==host) host.append(card);
		if(result)
		{
			const {part,entries,selected}=result;
			bookmarks.preview(note,part,entries,selected);
			body.replaceChildren(part);
		}
		else save.hidden=true;
		course.data=docked?inspector.caption(note,via,badge,subtitle):subtitle;
		kind.hidden=docked||!badge;
		kind.textContent=badge;
		kind.classList.toggle("gold",!via&&note.kind!=="定义");
		$("peek-title").textContent=pretty(note.title);
		open.href=hash;
		$("peek-parallel").hidden=$("reader").hidden||$("sheet").hidden;
		card.classList.toggle("held",Boolean(job.touch));
		card.style.cssText="";
		$("peek-course").title=docked?course.data:"";
		link.setAttribute("aria-details","peek");
		card.hidden=false;
		body.scrollTop=0;
		if(docked)
		{
			inspector.show(note,via);
			return;
		}
		place(card,job);
		if(!reduced.matches)
			effect=card.animate([{opacity:0,transform:"translateY(3px)"},{opacity:1,transform:"none"}],
				{duration:135,easing:"cubic-bezier(.2,.72,.32,1)"});
	}
	function request(link,hash,e)
	{
		if(pending?.touch || active?.touch&&!active.docked) return;
		const same=job=>job?.link===link && job.hash===hash;
		if(same(active))
		{
			// The pointer may resume sweeping a long link during a slow fetch.
			if(card.hidden && !active.docked && !active.keyboard && Math.hypot(active.x-e.clientX,active.y-e.clientY)>=tolerance)
				retire(false);
			else
			{
				if(leaving || pending) stay();
				if(!card.hidden) {active.x=e.clientX;active.y=e.clientY;}
				return;
			}
		}
		if(!same(pending))
		{
			if(pending) cancel_pending();
			const note=linked_note(hash);
			if(!note) return;
			if(!enabled)
			{
				if(!link.closest("#graph")&&!link.dataset.preview) warm.move(note,e);
				return;
			}
			pending={link,note,hash};
		}
		if(active) leave(e);
		if(e.type==="focusin")
		{
			if(!pending.keyboard)
			{
				const job=pending;
				job.keyboard=true;
				preview.clear();
				preload(job);
				timer=setTimeout(()=>show(job),preview_delay);
			}
			return;
		}
		if(pending.keyboard) return;
		pending.x=e.clientX;
		pending.y=e.clientY;
		pending.heading=heading;
		warm.move(pending,e);
		preview.move(pending,e);
	}
	function source(target)
	{
		const link=target.closest('a[href^="#note/"],[data-preview]');
		if(link?.closest("#reader,#results,#selection,.shelf,#pairs,#matches,#routes,.sky-links,#qa-panel")) return link;
	}
	function enter(e)
	{
		if(e.type==="pointermove" && !moving(e)) return;
		if(e.target.id==="map" || e.target.id==="star-map" || pending?.touch || active?.touch&&!active.docked) return;
		if(card.contains(e.target)||rail.contains(e.target)) return stay();
		const link=source(e.target);
		if(!link)
		{
			if(leaving) leave(e);
			return;
		}
		if(e.type==="focusin" && !link.matches(":focus-visible")) return;
		request(link,link.dataset.preview || link.getAttribute("href"),e);
	}
	function exit(e)
	{
		if(e.pointerType==="touch" || (pending || active)?.touch) return;
		if(card.contains(e.relatedTarget)) return stay();
		const link=(pending || active)?.link;
		if(!link) return warm.clear();
		if(link.contains(e.relatedTarget)) return;
		if(link.contains(e.target) || card.contains(e.target))
		{
			cancel_pending();
			leave(e);
		}
	}
	function point(canvas,hash,e)
	{
		if(pending?.touch||!enabled) return;
		if(hash) request(canvas,hash,e);
		else
		{
			if(pending?.link===canvas) cancel_pending();
			if(active?.link===canvas) leave(e);
		}
	}
	// Only a completed hold consumes the tap. Scrolling and multi-touch stay native.
	function hold(e,link,hash,{consume,focus}={})
	{
		if(!e.isPrimary || !enabled && !focus) return;
		const note=linked_note(hash);
		if(!note) return;
		const job=pending={link,note,hash,focus,x:e.clientX,y:e.clientY,touch:true,pointer:e.pointerId};
		// A drag, pinch or quick tap gets a chance to cancel before any preview I/O.
		if(enabled) holdWarm=setTimeout(()=>preload(job),120);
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
		if(e.isPrimary&&(card.contains(e.target)||rail.contains(e.target))) return;
		interrupt();
		if(e.pointerType!=="touch") return;
		const link=source(e.target);
		if(link) hold(e,link,link.dataset.preview || link.getAttribute("href"));
	},true);
	document.addEventListener("pointermove",e=>
	{
		if(e.pointerType!=="touch")
		{
			// WebKit sends pointermove at the old coordinates when scrolling
			// puts a different row under the pointer. Ignore it after a drag too.
			if(mouseX!==e.clientX || mouseY!==e.clientY)
			{
				paused=Boolean(e.buttons);
				const dx=e.clientX-mouseX,dy=e.clientY-mouseY,d=Math.hypot(dx,dy);
				if(paused||e.timeStamp-lastMove>300) heading=null;
				else if(d>=3) heading={x:dx/d,y:dy/d};
				lastMove=e.timeStamp;
			}
			mouseX=e.clientX;mouseY=e.clientY;
			return;
		}
		const job=pending || active;
		if(job?.pointer===e.pointerId&&Math.hypot(e.clientX-job.x,e.clientY-job.y)>=(job.link.tagName==="CANVAS"?5:9)) interrupt();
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
		}
	},true);
	function cancel(e)
	{
		if((pending || active)?.pointer===e.pointerId) interrupt();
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
	// A wheel scroll can put a new row under an unmoved pointer and generate
	// pointerover. Only actual movement or keyboard focus starts a new pause.
	document.addEventListener("pointermove",enter);
	document.addEventListener("pointerout",exit);
	document.addEventListener("focusin",enter);
	document.addEventListener("focusout",exit);
	function scroll(e)
	{
		if(card.contains(e.target)||rail.contains(e.target)) return;
		const job=pending || active;
		// A late equation above a deep link can change scrollTop while the
		// same link stays under the mouse. Real input releases the reading pin.
		if(e.type==="scroll" && job && !job.touch && !job.keyboard && pinned(e.target) &&
			e.target.contains(job.link) && job.link.contains(document.elementFromPoint(job.x,job.y))) return;
		paused=true;
		if(e.type==="wheel") {mouseX=e.clientX;mouseY=e.clientY;}
		warm.clear();
		// Tab can scroll a newly focused link into view before the delay expires.
		if(job && !pending?.keyboard && (e.type==="wheel" || e.target.contains(job.link)))
		{
			if(active?.docked) cancel_pending();
			else dismiss();
		}
	}
	document.addEventListener("wheel",scroll,{capture:true,passive:true});
	document.addEventListener("scroll",scroll,true);
	document.addEventListener("keydown",e=>
	{
		if(e.key==="Escape" && (active || pending))
		{
			if(active) e.preventDefault();
			dismiss();
		}
	},true);
	window.addEventListener("resize",interrupt);
	window.addEventListener("blur",interrupt);
	document.addEventListener("close",e=>
	{
		const job=pending || active;
		if(job && e.target.contains(job.link)) dismiss();
	},true);
	card.onclick=e=>
	{
		const panel=card.closest("dialog"),a=e.target.closest("a");
		if(!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
		if(active?.link.closest("#side-scroll") && a.hash?.startsWith("#note/"))
		{
			e.preventDefault();
			return compare_note(a.hash);
		}
		if(!panel) return;
		// Follow the original row so "recent" resumes the saved reading position.
		if((panel.matches(".collection") || panel.dataset.side) && a.href===active?.link.href)
		{
			e.preventDefault();
			active.link.click();
		}
		else panel.close();
	};
	$("peek-close").onclick=dismiss;
	$("peek-parallel").onclick=()=>
	{
		const hash=open.hash;
		card.closest("dialog")?.close();
		compare_note(hash);
	};
	function inspect(link,hash,initial=false)
	{
		const note=linked_note(hash);
		if(!enabled||!note) return false;
		if(active?.docked&&!card.hidden&&active.link===link&&active.note===note&&active.hash===hash) return true;
		show({link,hash,note,initial});
		return true;
	}
	return {dismiss,interrupt,point,hold,moving,inspect,mode,attach(panel){inspector=panel;}};
}
