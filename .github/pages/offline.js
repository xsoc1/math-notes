// Publish each snapshot only after all its dependencies have been saved.
// Unlike the numeric IDs in the build, the vault path survives a reindex.
const $=id=>document.getElementById(id);
const base=new URL("./",location.href).href,prefix="math-notes:"+base;
const home=base+"index.html",entry=p=>base+"saved/"+encodeURIComponent(p);
const available=()=>isSecureContext && "serviceWorker" in navigator && "caches" in window;
const meta=response=>response && JSON.parse(decodeURIComponent(response.headers.get("X-Note")));
const page=(html,data)=>new Response(html,{headers:{
	"Content-Type":"text/html; charset=utf-8","X-Note":encodeURIComponent(JSON.stringify(data))
}});
const lookup=p=>caches.match(entry(p),{cacheName:prefix+"pages"});

export async function saved_html(p)
{
	if(!available()) return;
	const item=await lookup(p);
	return item?.text();
}

async function download(file)
{
	const res=await fetch(file);
	if(!res.ok) throw Error(file+" "+res.status);
	return res;
}

async function collect(cache,files)
{
	const queue=[...new Set(files)];
	for(let i=0;i<queue.length;i+=6)
	{
		const done=await Promise.allSettled(queue.slice(i,i+6).map(async file=>
		{
			if(!new URL(file,base).href.startsWith(base)) throw Error("external resource");
			if(!await cache.match(file)) await cache.put(file,await download(file));
		}));
		const failure=done.find(r=>r.status==="rejected");
		if(failure) throw failure.reason;
	}
}
const files_of=html=>
{
	const files=new Set();
	for(const [,name] of html.matchAll(/ data-eq="([\w-]+):\d+"/g)) files.add("notes/"+name+".json");
	for(const [,src] of html.matchAll(/<img [^>]*?\bsrc="([^"]+)"/g)) files.add(src.replaceAll("&amp;","&"));
	if(html.includes('class="mermaid"')) files.add("mermaid.min.js");
	return [...files];
};
async function catalogue(cache)
{
	const keys=await cache.keys();
	const entries=await Promise.all(keys.map(async k=>meta(await cache.match(k))));
	return entries.filter(Boolean);
}
async function prune(pages,assets)
{
	const current=await catalogue(pages);
	if(!current.some(x=>x.p)) await pages.delete(home);
	const keep=new Set(current.filter(x=>x.p || current.length>1).flatMap(x=>x.files).map(f=>new URL(f,base).href));
	for(const req of await assets.keys()) if(!keep.has(req.url)) await assets.delete(req);
}
async function store(note,rev,html,pages,assets)
{
	const existing=meta(await pages.match(home));
	let shell;
	if(existing?.rev!==rev)
	{
		const [manifest,response]=await Promise.all([
			download("offline.json?v="+rev).then(r=>r.json()),download("index.html?v="+rev)
		]);
		const index=await response.text();
		if(manifest.rev!==rev || !index.includes("library.json?v="+rev+'"')) throw Error("changed");
		await collect(assets,manifest.assets);
		const library=await assets.match("library.json?v="+rev);
		if((await library.json()).rev!==rev) throw Error("changed");
		shell=page(index.replace("<html ","<html data-offline=\"1\" "),{rev,files:manifest.assets});
	}
	const files=files_of(html);
	await collect(assets,files);
	if(shell) await pages.put(home,shell);
	await pages.put(entry(note.p),page(html,{p:note.p,title:note.title,rev,files,time:Date.now()}));
}

export function offline_library({rev,by_path,el,icon,link,notify,snapshot,removed})
{
	const button=$("save-offline"),panel=$("offline"),list=$("offline-items"),status=$("offline-status");
	let busy=false,current,saved;
	const date=time=>new Date(time).toLocaleDateString("zh-CN");
	async function show(note=current)
	{
		current=note;
		if(!note) return;
		button.disabled=true;
		const ready=available();
		const data=ready?meta(await lookup(note.p).catch(()=>null)):null;
		if(note!==current) return;
		saved=data;
		button.disabled=busy || !ready;
		const text=!ready?"此浏览器不支持离线阅读":busy?"正在保存…":!data?"保存离线副本":
			data.rev===rev?"已保存 · 查看离线阅读":"更新离线副本（保存于 "+date(data.time)+"）";
		button.title=text;
		button.setAttribute("aria-label",text);
		button.setAttribute("aria-pressed",Boolean(data));
		button.setAttribute("aria-busy",busy);
		button.innerHTML=icon(data && data.rev===rev?"check":"download");
	}
	async function change(operation)
	{
		const pages=await caches.open(prefix+"pages"),assets=await caches.open(prefix+"assets");
		const action=async ()=>
		{
			try {await operation(pages,assets);}
			finally {await prune(pages,assets);}
		};
		if(navigator.locks) await navigator.locks.request(prefix,action);
		else await action();
	}
	async function render()
	{
		list.replaceChildren();
		let items=[];
		try
		{
			if(!available()) throw Error();
			items=(await catalogue(await caches.open(prefix+"pages"))).filter(item=>item.p).sort((a,b)=>b.time-a.time);
			status.textContent=items.length?items.length+" 篇 · 保存在此浏览器，清除网站数据会移除副本":"仅保存选中的笔记及阅读所需的资源。";
		}
		catch {status.textContent="此浏览器无法访问离线存储。";}
		$("offline-empty").hidden=!!items.length;
		list.hidden=!items.length;
		for(const item of items)
		{
			const row=el("li"),n=by_path.get(item.p);
			const a=n?link(n,""):el("div","","saved-entry");
			a.append(el("b",item.title),el("time",date(item.time)),el("small",n?n.course+(item.rev===rev?"":" · 打开后可更新副本"):"原笔记已移动"));
			a.onclick=e=>{if(!e.ctrlKey && !e.metaKey) panel.close();};
			const remove=el("button");
			remove.innerHTML=icon("x");
			remove.title="移除离线副本";
			remove.setAttribute("aria-label","移除离线副本："+item.title);
			remove.onclick=async ()=>
			{
				remove.disabled=true;
				try
				{
					await change(pages=>pages.delete(entry(item.p)));
					if(n) removed(n);
					await show();
					await render();
				}
				catch {status.textContent="移除失败，请重试。";remove.disabled=false;}
			};
			row.append(a,remove);
			list.append(row);
		}
	}
	function open()
	{
		$("recent").close();
		document.body.classList.remove("drawer");
		panel.showModal();
		render();
	}
	$("open-offline").onclick=$("recent-offline").onclick=open;
	$("offline-close").onclick=()=>panel.close();
	panel.onclick=e=>{if(e.target===panel) panel.close();};
	button.onclick=async ()=>
	{
		if(!current || busy) return;
		if(saved?.rev===rev) return open();
		const note=current;
		busy=true;
		show();
		notify("正在保存笔记和公式…");
		try
		{
			await navigator.serviceWorker.register("./sw.js",{scope:"./"});
			const worker=await navigator.serviceWorker.ready;
			if(worker.scope!==base) throw Error("scope");
			const html=await snapshot(note);
			await change((pages,assets)=>store(note,rev,html,pages,assets));
			notify("已保存《"+note.title+"》，可在「离线阅读」中打开");
			if(panel.open) render();
		}
		catch(e)
		{
			notify(e.name==="QuotaExceededError"?"空间不足，未保存。可先移除旧的离线副本。":
				e.message==="changed"?"站点已更新，请刷新后重新保存":"保存未完成，请检查网络和浏览器存储后重试");
		}
		finally {busy=false;show();}
	};
	addEventListener("pageshow",()=>show());
	return {show,open};
}
