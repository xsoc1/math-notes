// Reading a saved article or showing its status must not load the download manager.
export const current_copy=(note,item)=>!!note.version && note.version===item?.version && !item.damaged;
export const meta=response=>response && JSON.parse(decodeURIComponent(response.headers.get("X-Note")));
export const base=()=>new URL("./",location.href).href;
export const prefix=()=>"math-notes:"+base();
export const entry=p=>base()+"saved/"+encodeURIComponent(p);
const lookup=p=>caches.match(entry(p),{cacheName:prefix()+"pages"});
export const available=()=>isSecureContext && "serviceWorker" in navigator && "caches" in window;
export const saved_info=async p=>meta(await lookup(p));
export async function saved_search(version)
{
	if(!available() || !navigator.serviceWorker.controller) return;
	const index=await caches.match("search.json?v="+version,{cacheName:prefix()+"assets"});
	return index?.json();
}
export async function saved_html(p,version)
{
	if(!available()) return;
	const item=await lookup(p);
	if(!version || meta(item)?.version===version) return item?.text();
}

export function offline_controls(options)
{
	const {icon,notify}=options;
	const button=document.getElementById("save-offline");
	const date=time=>new Date(time).toLocaleDateString("zh-CN");
	const reopen="math-notes:offline-reopen:"+location.pathname;
	let current,saved,panel,loading;
	async function manager()
	{
		if(panel) return panel;
		loading??=import(document.getElementById("offline-code").href).then(({offline_library})=>
			panel=offline_library({...options,show,reopen})).catch(()=>
		{
			loading=null;
			notify("离线阅读加载失败，请刷新页面重试");
		});
		return loading;
	}
	async function open(key,index)
	{
		const ui=await manager();
		ui?.open(key,index);
	}
	async function show(note=current)
	{
		current=note;
		if(!note) return;
		button.disabled=true;
		const ready=available();
		const data=ready?await saved_info(note.p).catch(()=>null):null;
		if(note!==current) return;
		saved=data;
		const busy=panel?.busy()||false;
		button.disabled=busy || !ready;
		const text=!ready?"此浏览器不支持离线阅读":busy?"正在保存…":!data?"保存离线副本":
			current_copy(note,data)?"已保存 · 查看离线阅读":"更新离线副本（保存于 "+date(data.time)+"）";
		button.title=text;
		button.setAttribute("aria-label",text);
		button.setAttribute("aria-pressed",Boolean(data));
		button.setAttribute("aria-busy",busy);
		button.innerHTML=icon(current_copy(note,data)?"check":"download");
	}

	document.getElementById("open-offline").onclick=document.getElementById("recent-offline").onclick=()=>open();
	button.onclick=async ()=>
	{
		if(!current || panel?.busy()) return;
		if(current_copy(current,saved)) return open();
		const single=current;
		button.disabled=true;
		const ui=await manager();
		if(ui) ui.download({single});
		else show();
	};
	addEventListener("pageshow",()=>show());
	try {if(sessionStorage.getItem(reopen)) {sessionStorage.removeItem(reopen);open();}} catch {}
	return {show,open,replace(catalog)
	{
		Object.assign(options,catalog);
		panel?.replace(catalog);
		current=current && options.by_path.get(current.p);
	}};
}
