const $=id=>document.getElementById(id);
const key="math-notes:reading:v1",limit=100;

function visit_time(stamp)
{
	const date=new Date(stamp),now=new Date(),yesterday=new Date(now);
	yesterday.setDate(now.getDate()-1);
	const time=date.toTimeString().slice(0,5);
	if(date.toDateString()===now.toDateString()) return time;
	if(date.toDateString()===yesterday.toDateString()) return "昨天 "+time;
	const year=date.getFullYear()===now.getFullYear()?"":date.getFullYear()+"/";
	return year+(date.getMonth()+1)+"/"+date.getDate();
}

export function reading_history({by_path,position,el,icon,link,label})
{
	const panel=$("recent"),list=$("visits"),clear=$("clear-recent");
	let storage,rows=[],active,timer,resume;
	try {storage=localStorage;} catch {}

	// Read before merging: other tabs may have opened or removed notes.
	function entries()
	{
		if(!storage) return rows;
		let raw;
		try {raw=storage.getItem(key);}
		catch {storage=null;return rows;}
		let data;
		try {data=JSON.parse(raw);} catch {}
		rows=Array.isArray(data)?data.filter(r=>by_path.has(r?.p) && Number.isFinite(r.time) && r.time>0 && r.time<8.64e15).slice(0,limit):[];
		return rows;
	}
	function write(next)
	{
		rows=next;
		try
		{
			if(!rows.length) localStorage.removeItem(key);
			else storage?.setItem(key,JSON.stringify(rows));
		}
		catch {storage=null;}
	}
	function record(p)
	{
		const others=entries().filter(r=>r.p!==p);
		active={p,time:Date.now()};
		write([{...active,pos:position()},...others.slice(0,limit-1)]);
	}
	function save(pos)
	{
		clearTimeout(timer);
		if(!active) return;
		const all=entries();
		const row=all.find(r=>r.p===active.p && r.time===active.time);
		// A cleared entry or a newer visit in another tab must win.
		if(!row) {active=null;return;}
		pos=pos||position();
		if(JSON.stringify(row.pos)===JSON.stringify(pos)) return;
		row.pos=pos;
		write(all);
	}
	function schedule()
	{
		if(!active) return;
		clearTimeout(timer);
		timer=setTimeout(save,400);
	}
	$("scroll").addEventListener("scroll",schedule);
	$("sheet").addEventListener("click",e=>{if(e.target.closest(".call-title")) schedule();});
	addEventListener("pagehide",()=>save());
	document.addEventListener("visibilitychange",()=>{if(document.hidden) save();});

	function restore(p,initial)
	{
		const wanted=initial || resume===p;
		resume=null;
		if(!wanted) return;
		const pos=entries().find(r=>r.p===p)?.pos;
		if(!Number.isFinite(pos?.top) || !Array.isArray(pos.folds) || !pos.folds.every(v=>typeof v==="boolean")) return;
		if(pos.index!=null && (!Number.isInteger(pos.index) || !Number.isFinite(pos.offset))) return;
		return pos;
	}
	function render()
	{
		list.replaceChildren();
		for(const {p,time} of entries())
		{
			const note=by_path.get(p);
			const row=el("li"),a=link(note,""),name=label(note);
			const stamp=el("time",visit_time(time));
			stamp.dateTime=new Date(time).toISOString();
			stamp.title=new Date(time).toLocaleString("zh-CN");
			a.append(el("b",name),stamp,el("small",note.trail.join(" › ")));
			a.onclick=e=>
			{
				if(e.ctrlKey || e.metaKey || e.shiftKey) return;
				resume=p;
				panel.close();
			};
			const remove=el("button");
			remove.innerHTML=icon("x");
			remove.title="移除记录";
			remove.setAttribute("aria-label","移除记录："+name);
			const index=list.childElementCount;
			remove.onclick=()=>
			{
				write(entries().filter(r=>r.p!==p));
				render();
				(list.children[index]?.lastElementChild || list.lastElementChild?.lastElementChild || $("close-recent")).focus({preventScroll:true});
			};
			row.append(a,remove);
			list.append(row);
		}
		clear.hidden=list.hidden=!list.childElementCount;
		$("no-visits").hidden=!list.hidden;
		$("retention").textContent=storage?"仅保存在此浏览器 · 最多 "+limit+" 篇":"本地存储不可用，仅本页临时保留";
	}
	$("show-recent").disabled=false;
	$("show-recent").onclick=()=>
	{
		render();
		panel.showModal();
		list.scrollTop=0;
	};
	$("close-recent").onclick=()=>panel.close();
	panel.onclick=e=>{if(e.target===panel) panel.close();};
	clear.onclick=()=>
	{
		if(!confirm("清空全部阅读记录和保存的阅读位置？")) return;
		write([]);
		render();
		$("close-recent").focus();
	};
	addEventListener("storage",e=>{if(panel.open && (e.key===key || e.key===null)) render();});
	return {record,restore,leave(pos){save(pos);active=null;}};
}
