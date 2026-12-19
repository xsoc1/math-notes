import {tracks as labels,subject,title,entry_title} from "./reading.js";
import {available,changes,chosen,current_copy,download_tracks,offline_store,saved_info,track_id} from "./downloads.js";

const $=id=>document.getElementById(id);
const date=time=>new Date(time).toLocaleDateString("zh-CN");
const label=track=>title(track.key)+" · "+labels[track.index];
const size=bytes=>bytes<1048576?Math.ceil(bytes/1024)+" KB":(bytes/1048576).toFixed(1)+" MB";
const reopen="math-notes:offline-reopen:"+location.pathname;
const error_text=e=>e.name==="QuotaExceededError"?"存储空间不足，请先移除不需要的离线副本。":
	e.message==="changed"?"站点已更新，请刷新后继续。":"保存未完成，请检查网络和浏览器存储后重试。";

export function offline_library({rev,by_path,courses,groups,el,icon,link,notify,snapshot,removed,check_edition})
{
	const owner=new Map();
	let tracks,store;
	const panel=$("offline"),button=$("save-offline"),list=$("offline-items"),status=$("offline-status");
	const choices=$("offline-choices"),pick=$("offline-pick"),shelf=$("offline-saved");
	const action=$("offline-action"),update=$("offline-update"),bar=$("offline-progress");
	const filter=$("offline-filter"),query=$("offline-query"),remove=$("offline-remove");
	const selected=new Set();
	let current,saved,state,downloading,busy=false,browsing=false,stale=false,message="",retry,loadID=0;
	let rows=[],cursor=0,finished;
	function replace(catalog)
	{
		({rev,courses,groups}=catalog);
		tracks=download_tracks(courses,groups);
		owner.clear();
		for(const t of tracks.values()) for(const n of t.notes) owner.set(n.p,t);
		for(const id of selected) if(!tracks.has(id)) selected.delete(id);
		// Keep any in-progress transfer on the catalog it started with.
		store=offline_store({rev,by_path:new Map(by_path),tracks,snapshot,removed});
		current=current && by_path.get(current.p);
		stale=false;
		message="";
		if(panel.open && !busy) refresh();
	}
	replace({rev,courses,groups});
	async function show(note=current)
	{
		current=note;
		if(!note) return;
		button.disabled=true;
		const ready=available();
		const data=ready?await saved_info(note.p).catch(()=>null):null;
		if(note!==current) return;
		saved=data;
		button.disabled=busy || !ready;
		const text=!ready?"此浏览器不支持离线阅读":busy?"正在保存…":!data?"保存离线副本":
			current_copy(note,data)?"已保存 · 查看离线阅读":"更新离线副本（保存于 "+date(data.time)+"）";
		button.title=text;
		button.setAttribute("aria-label",text);
		button.setAttribute("aria-pressed",Boolean(data));
		button.setAttribute("aria-busy",busy);
		button.innerHTML=icon(current_copy(note,data)?"check":"download");
	}

	function more()
	{
		const fragment=document.createDocumentFragment();
		for(const item of rows.slice(cursor,cursor+40))
		{
			const row=el("li"),n=by_path.get(item.p),track=owner.get(item.p);
			const a=n?link(n,""):el("div","","saved-entry");
			const info=track?label(track):n?.course;
			a.append(el("b",n?entry_title(n):item.title),el("time",date(item.time)),
				el("small",n?info+(current_copy(n,item)?"":" · 待更新"):"原笔记已移动"));
			a.onclick=e=>{if(!e.ctrlKey && !e.metaKey) panel.close();};
			const drop=el("button");
			drop.innerHTML=icon("x");
			drop.title="移除离线副本";
			drop.disabled=busy;
			drop.setAttribute("aria-label","移除离线副本："+item.title);
			drop.onclick=()=>discard([item.p]);
			row.append(a,drop);
			fragment.append(row);
			cursor++;
		}
		list.append(fragment);
	}
	list.onscroll=()=>
	{
		if(cursor<rows.length && list.scrollHeight-list.scrollTop<list.clientHeight+300) more();
	};
	function entries()
	{
		const track=tracks.get(filter.value);
		const ordered=t=>t.notes.map(n=>state.items.get(n.p)).filter(Boolean);
		if(track) rows=ordered(track);
		else
		{
			// Parallel transfer order is not a reading order. Keep individual
			// saves by date and course downloads in their chapter sequence.
			rows=[...state.items.values()].filter(item=>!state.tracked.has(owner.get(item.p)?.id)).sort((a,b)=>b.time-a.time);
			for(const t of tracks.values()) if(state.tracked.has(t.id)) rows.push(...ordered(t));
		}
		const term=query.value.trim().toLowerCase();
		if(term) rows=rows.filter(x=>((by_path.get(x.p)?.title||x.title)+" "+x.p).toLowerCase().includes(term));
		list.replaceChildren();
		list.scrollTop=cursor=0;
		more();
		list.hidden=!rows.length;
		$("offline-empty").hidden=!!rows.length;
		$("offline-empty").replaceChildren(el("b",state.items.size?"没有匹配的笔记":"还没有离线笔记"),
			state.items.size?"换个关键词或课程试试。":"在「按课程下载」中选择课程，或在笔记上方点下载。");
	}
	function filters(id)
	{
		filter.replaceChildren(new Option("全部笔记",""));
		for(const t of tracks.values())
		{
			const count=t.notes.filter(n=>state.items.has(n.p)).length;
			if(count) filter.add(new Option(label(t)+"（"+count+"）",t.id));
		}
		filter.value=id||"";
		if(filter.selectedIndex<0) filter.selectedIndex=0;
	}
	const plan=selection=>changes(chosen(selection,tracks,state,by_path),state.items);
	const needs_shell=()=>state.shell?.rev!==rev || state.shell.damaged;
	function controls()
	{
		const picking=!browsing,ids=[...selected];
		action.hidden=browsing && !downloading && !retry;
		remove.hidden=picking || !filter.value || !!query.value || busy;
		update.disabled=busy || !state;
		update.hidden=!state?.items.size && !stale;
		choices.querySelectorAll("input").forEach(input=>input.disabled=busy);
		list.querySelectorAll("button").forEach(b=>b.disabled=busy);
		pick.disabled=shelf.disabled=!state;
		bar.hidden=!downloading;
		if(busy || !state)
		{
			action.disabled=!downloading || downloading.signal.aborted;
			action.textContent=downloading?"暂停":"下载所选";
			return;
		}
		const total=plan({all:true}).pending.length;
		const refresh=needs_shell();
		update.textContent=stale?"刷新查看更新":total?"更新全部 · "+total:refresh?"更新目录":"检查更新";
		update.classList.toggle("has-update",!!(total || refresh || stale));
		const {pending,changed,missing,bytes}=plan({ids});
		const view=finished && !ids.length && !retry;
		action.disabled=stale || (!ids.length && !retry && !view);
		action.textContent=view?"查看已下载":retry?"继续下载":ids.length && !pending.length?"纳入更新":
			!missing && changed?"更新所选":"下载所选";
		const count=[missing && "新增 "+missing+" 篇",changed && "更新 "+changed+" 篇"].filter(Boolean).join("，");
		status.textContent=message || (browsing?"仅保存在此浏览器，清除网站数据会移除副本。":
			count?count+(changed?"":" · 正文约 "+size(bytes)):
			ids.length?"已有全部副本，可将后续新增篇目纳入更新。":
			choices.querySelector("input")?"勾选要下载的课程与类型，可多选。":"所有课程都已下载。");
	}
	function select_tab(saved_tab,group)
	{
		browsing=saved_tab;
		pick.setAttribute("aria-pressed",!browsing);
		shelf.setAttribute("aria-pressed",browsing);
		$("offline-courses").hidden=browsing;
		$("offline-shelf").hidden=!browsing;
		if(browsing)
		{
			if(group) {filter.value=group;query.value="";}
			entries();
		}
		controls();
	}
	function cell(t)
	{
		if(!t) return el("span","—","not-offered");
		const {pending,changed,missing}=changes(t.notes,state.items),count=t.notes.length;
		if(!pending.length && state.tracked.has(t.id))
		{
			selected.delete(t.id);
			const done=el("button","已下载 "+count,"track-saved");
			done.insertAdjacentHTML("afterbegin",icon("check"));
			done.title="查看"+label(t);
			done.onclick=()=>{message="";select_tab(true,t.id);};
			return done;
		}
		const box=el("label"),input=el("input"),text=el("span",count+" 篇");
		const hint=changed?changed+" 篇待更新":missing<count?"已存 "+(count-missing)+" 篇":"";
		if(hint) text.append(el("small",hint));
		input.type="checkbox";
		input.value=t.id;
		input.checked=selected.has(t.id);
		input.setAttribute("aria-label",label(t)+"，"+count+" 篇"+(hint?"，"+hint:""));
		input.onchange=()=>
		{
			if(input.checked) selected.add(t.id);
			else selected.delete(t.id);
			message="";retry=null;finished=null;controls();
		};
		box.append(input,text);
		return box;
	}
	function render()
	{
		const top=choices.scrollTop;
		choices.replaceChildren();
		for(const key of groups.flatMap(g=>g.keys))
		{
			const row=el("div","","track-row"),name=el("b",title(key));
			name.prepend(el("span",subject(key,courses.get(key))[0],"sign"));
			row.append(name,...labels.map((_,i)=>cell(tracks.get(track_id(key,i)))));
			choices.append(row);
		}
		choices.scrollTop=top;
		$("offline-count").textContent=state.items.size;
		panel.style.setProperty("--saved-rows",Math.min(state.items.size,8));
		if(!choices.querySelector("input")) finished=true;
		filters(filter.value);
		select_tab(browsing);
	}
	async function refresh(auto=false,preset)
	{
		const id=++loadID;
		panel.setAttribute("aria-busy","true");
		pick.disabled=shelf.disabled=update.disabled=action.disabled=true;
		$("offline-courses").inert=$("offline-shelf").inert=true;
		try
		{
			if(!available()) throw Error();
			const data=await store.read();
			if(id!==loadID) return;
			state=data;
			if(auto) browsing=!!state.items.size;
			render();
			if(preset)
			{
				const input=Array.from(choices.querySelectorAll("input")).find(el=>el.value===preset);
				if(input) input.scrollIntoView({block:"nearest"});
				else select_tab(true,preset);
			}
		}
		catch
		{
			if(id!==loadID) return;
			state=null;
			status.textContent="此浏览器无法访问离线存储。";
			controls();
		}
		finally
		{
			if(id===loadID)
			{
				panel.removeAttribute("aria-busy");
				$("offline-courses").inert=$("offline-shelf").inert=!state;
			}
		}
	}
	async function discard(paths)
	{
		if(busy) return;
		busy=true;message="";retry=null;finished=null;controls();
		try {await store.remove(new Set(paths));}
		catch {message="移除失败，请重试。";}
		finally {busy=false;show();await refresh();}
	}
	remove.onclick=()=>
	{
		const track=tracks.get(filter.value);
		if(track && !query.value && confirm("移除「"+label(track)+"」的 "+rows.length+" 篇离线副本？"))
			discard(rows.map(item=>item.p));
	};
	let last=0;
	function progress(done,total,preparing,item)
	{
		if(state && item) state.items.set(item.p,item);
		if(!preparing && done && done<total && performance.now()-last<100) return;
		last=performance.now();
		if(state) $("offline-count").textContent=state.items.size;
		status.textContent=preparing?"正在准备离线目录和阅读资源…":"已保存 "+done+" / "+total+" 篇";
		if(preparing) bar.removeAttribute("value");
		else {bar.max=total||1;bar.value=done;}
		$("open-offline").setAttribute("aria-busy","true");
	}
	async function download(selection)
	{
		if(busy) return;
		busy=true;retry=null;finished=null;
		downloading=new AbortController();
		show();controls();
		progress(0,0,true);
		if(!panel.open) notify("正在保存笔记和公式…");
		try
		{
			await check_edition();
			if(selection.single)
			{
				selection.single=by_path.get(selection.single.p);
				if(!selection.single) throw Error("changed");
			}
			const done=await store.save(selection,downloading.signal,progress);
			message=selection.single?"已保存《"+selection.single.title+"》，可在「离线阅读」中打开":
				done?"已保存 "+done+" 篇，可在「已下载」中阅读。":"离线目录已更新。";
			if(!selection.single)
			{
				selected.clear();
				finished=selection.ids?.length===1?selection.ids[0]:true;
			}
		}
		catch(e)
		{
			stale=e.message==="changed";
			message=downloading.signal.aborted?"已暂停。已完成的笔记可以离线阅读。":error_text(e);
			if(!selection.single && !stale) retry=selection;
		}
		finally
		{
			downloading=null;busy=false;
			$("open-offline").removeAttribute("aria-busy");
			show();
			if(panel.open) await refresh();
			else notify(message);
		}
	}
	action.onclick=()=>
	{
		if(downloading) {downloading.abort();action.disabled=true;return;}
		if(finished && !selected.size && !retry)
		{
			message="";query.value="";
			filter.value=finished===true?"":finished;
			return select_tab(true);
		}
		download(retry||{ids:[...selected]});
	};
	update.onclick=async ()=>
	{
		if(stale)
		{
			try {sessionStorage.setItem(reopen,"1");} catch {}
			location.reload();
			return;
		}
		if(plan({all:true}).pending.length || needs_shell()) return download({all:true});
		update.disabled=true;
		try
		{
			const before=rev;
			await check_edition();
			if(before!==rev) return;
			const res=await fetch("offline.json",{cache:"no-cache"});
			if(!res.ok) throw Error();
			stale=(await res.json()).rev!==rev;
			message=stale?"发现新版本，刷新后可查看变动。":"已下载的笔记均为最新。";
		}
		catch {message="未能检查更新，请联网后重试。";}
		controls();
	};
	function open(key,index)
	{
		$("recent").close();
		document.body.classList.remove("drawer");
		panel.showModal();
		if(busy) return;
		message="";finished=null;
		filter.value=query.value="";
		if(key)
		{
			selected.clear();selected.add(track_id(key,index));
			retry=null;browsing=false;
		}
		status.textContent="正在读取离线目录…";
		refresh(!key && !retry,key && track_id(key,index));
		check_edition();
	}
	pick.onclick=()=>{message="";select_tab(false);};
	shelf.onclick=()=>{message="";select_tab(true);};
	filter.onchange=query.oninput=()=>{message="";entries();controls();};
	$("open-offline").onclick=$("recent-offline").onclick=()=>open();
	$("offline-close").onclick=()=>panel.close();
	panel.onclick=e=>{if(e.target===panel) panel.close();};
	button.onclick=()=>
	{
		if(!current || busy) return;
		if(current_copy(current,saved)) return open();
		download({single:current});
	};
	addEventListener("pageshow",()=>show());
	try {if(sessionStorage.getItem(reopen)) {sessionStorage.removeItem(reopen);open();}} catch {}
	return {show,open,replace};
}
