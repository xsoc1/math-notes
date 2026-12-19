// Course membership and order come from the same reading_list as the reader.
export const track_id=(key,index)=>key+"/"+index;
export function download_tracks(courses,groups)
{
	const result=new Map();
	for(const key of groups.flatMap(g=>g.keys))
		courses.get(key).forEach((track,index)=>
		{
			if(!track.count) return;
			const id=track_id(key,index);
			result.set(id,{id,key,index,notes:[...track.sections.values()].flat()});
		});
	return result;
}

export function files_of(html)
{
	const files=new Set();
	for(const [,name] of html.matchAll(/ data-eq="([\w-]+):\d+"/g)) files.add("notes/"+name+".json");
	for(const [,src] of html.matchAll(/<img [^>]*?\bsrc="([^"]+)"/g)) files.add(src.replaceAll("&amp;","&"));
	if(html.includes('class="mermaid"')) files.add("mermaid.min.js");
	return [...files];
}

export const current_copy=(note,item)=>!!note.version && note.version===item?.version && !item.damaged;
export function changes(notes,items)
{
	const pending=[];
	let missing=0,bytes=0;
	for(const n of notes)
	{
		const old=items.get(n.p);
		if(current_copy(n,old)) continue;
		if(!old) missing++;
		pending.push(n);
		bytes+=n.bytes;
	}
	return {pending,missing,changed:pending.length-missing,bytes};
}
export function chosen({single,all,ids},tracks,state,by_path)
{
	if(single) return [single];
	const result=new Set();
	for(const id of all?state.tracked:ids)
		for(const n of tracks.get(id)?.notes||[]) result.add(n);
	if(all) for(const p of state.items.keys()) if(by_path.has(p)) result.add(by_path.get(p));
	return [...result];
}

// Never download the unmodified neighbours of one edited article.
export function jobs_for(packs,pending,items)
{
	const by_id=new Map(pending.map(n=>[n.id,n])),grouped=new Map();
	for(const [file,ids] of packs)
	{
		if(!ids.every(id=>by_id.has(id))) continue;
		const notes=ids.map(id=>by_id.get(id));
		if(notes.some(n=>items.get(n.p)?.version===n.version)) continue;
		grouped.set(notes[0],{file,notes});
		for(const n of notes.slice(1)) grouped.set(n,null);
	}
	return pending.map(n=>grouped.has(n)?grouped.get(n):{notes:[n]}).filter(Boolean);
}

// Keep the cache lock until every in-flight write has settled, including on
// cancellation or a quota error. Avoid thousands of live responses on tablets.
export async function pool(entries,limit,work,signal)
{
	let i=0,failure;
	async function lane()
	{
		while(i<entries.length && !failure)
		{
			try
			{
				signal?.throwIfAborted();
				await work(entries[i++]);
			}
			catch(err) {failure??=err;}
		}
	}
	await Promise.all(Array.from({length:Math.min(entries.length,limit)},lane));
	if(failure) throw failure;
}

// Reuse unchanged search rows even when numeric note IDs shift. Reassemble
// the normal search.json locally, so the search UI needs no special mode.
export async function merge_rows(before,rows,after,read,signal)
{
	const found=new Map(before.map((key,i)=>[key,rows[i]]));
	const missing=[...new Set(after.filter(key=>!found.has(key)))];
	await pool(missing,4,async key=>found.set(key,await read(key)),signal);
	return after.map(key=>found.get(key));
}

const meta=response=>response && JSON.parse(decodeURIComponent(response.headers.get("X-Note")));
const page=(html,data)=>new Response(html,{headers:{
	"Content-Type":"text/html; charset=utf-8","X-Note":encodeURIComponent(JSON.stringify(data))
}});
const json=data=>new Response(JSON.stringify(data),{headers:{"Content-Type":"application/json; charset=utf-8"}});
const base=()=>new URL("./",location.href).href;
const prefix=()=>"math-notes:"+base();
const entry=p=>base()+"saved/"+encodeURIComponent(p);
const lookup=p=>caches.match(entry(p),{cacheName:prefix()+"pages"});
const manifest_path=rev=>"offline.json?v="+rev;
export const available=()=>isSecureContext && "serviceWorker" in navigator && "caches" in window;
export const saved_info=async p=>meta(await lookup(p));
export async function saved_html(p,version)
{
	if(!available()) return;
	const item=await lookup(p);
	if(!version || meta(item)?.version===version) return item?.text();
}
async function download(file,signal)
{
	if(!new URL(file,base()).href.startsWith(base())) throw Error("external resource");
	const res=await fetch(file,{signal});
	if(!res.ok) throw Error(file+" "+res.status);
	return res;
}

const absolute=file=>new URL(file,base()).href;
// The service worker never serves offline.json. This local-only directory
// spares WebKit a separate Cache.match (including the body) for every note.
// It is disposable: invalidate it before any writes and recover from the
// page headers after an interrupted download.
const directory="offline.json?local";
async function inventory(pages,assets,home)
{
	const keys=new Set((await assets.keys()).map(req=>req.url));
	const shell=meta(await pages.match(home)),items=new Map();
	const missing=data=>data.files.some(f=>!keys.has(absolute(f)));
	if(shell) shell.damaged=missing(shell);
	const requests=(await pages.keys()).filter(req=>req.url!==home);
	const index=await assets.match(directory);
	if(index)
	{
		const rows=await index.json().catch(()=>null);
		const paths=new Set(requests.map(req=>req.url));
		if(rows?.length===paths.size && rows.every(item=>paths.delete(entry(item.p))))
			for(const item of rows) items.set(item.p,item);
	}
	if(!items.size) await pool(requests,8,async req=>
	{
		const data=meta(await pages.match(req));
		if(data?.p) items.set(data.p,data);
	});
	for(const item of items.values()) item.damaged=missing(item);
	return {items,shell,keys,tracked:new Set(shell?.tracks)};
}
async function prune(pages,assets,home,state)
{
	if(!state.items.size) await pages.delete(home);
	const keep=new Set(state.items.size?state.shell?.files:[]);
	for(const item of state.items.values()) for(const f of item.files) keep.add(f);
	const used=new Set([...keep].map(absolute));
	await pool([...state.keys].filter(k=>!used.has(k)),4,key=>assets.delete(key));
	if(state.items.size) await assets.put(directory,json([...state.items.values()])).catch(()=>{});
}

async function search_update(assets,shell,manifest,signal)
{
	if(!shell) return;
	const prior=await assets.match(manifest_path(shell.rev));
	const search=shell.files.find(f=>f.startsWith("search.json?"));
	if(!prior || !search) return;
	const old=await assets.match(search);
	if(!old) return;
	const {rows}=await prior.json();
	const source=await old.json();
	if(!rows || source.length!==rows.length) return;
	const data=await merge_rows(rows,source,manifest.rows,async key=>
		(await download("rows/"+key+".json",signal)).json(),signal);
	return json(data);
}

// Two caches: pages by vault path, shared dependencies by content URL.
// Update the shell only after its indexes, fonts and code are all available.
export function offline_store({rev,by_path,tracks,snapshot,removed})
{
	const home=base()+"index.html";
	async function access(action)
	{
		const pages=await caches.open(prefix()+"pages"),assets=await caches.open(prefix()+"assets");
		async function run()
		{
			const state=await inventory(pages,assets,home);
			if(!action) return state;
			if(state.keys.delete(absolute(directory))) await assets.delete(directory);
			try {return await action(state,pages,assets);}
			finally {await prune(pages,assets,home,state);}
		}
		return navigator.locks?navigator.locks.request(prefix(),run):run();
	}
	async function save_tracks(state,pages)
	{
		if(state.tracked.size===(state.shell.tracks?.length||0) &&
			state.shell.tracks?.every(id=>state.tracked.has(id))) return;
		const shell={...state.shell,tracks:[...state.tracked]};
		const index=await (await pages.match(home)).text();
		await pages.put(home,page(index,shell));
		state.shell=shell;
	}
	async function remove(paths)
	{
		return access(async (state,pages)=>
		{
			for(const id of state.tracked)
				if(tracks.get(id)?.notes.some(n=>paths.has(n.p))) state.tracked.delete(id);
			// A deliberately removed note must not return with "update all".
			if(state.shell && paths.size<state.items.size) await save_tracks(state,pages);
			await pool([...paths],4,async p=>
			{
				await pages.delete(entry(p));
				state.items.delete(p);
				if(by_path.has(p)) removed(by_path.get(p));
			});
		});
	}
	async function save(selection,signal,progress)
	{
		await navigator.serviceWorker.register("./sw.js",{scope:"./"});
		if((await navigator.serviceWorker.ready).scope!==base()) throw Error("scope");
		return access(async (state,pages,assets)=>
		{
			const {pending}=changes(chosen(selection,tracks,state,by_path),state.items);
			const total=pending.length,inflight=new Map(),path=manifest_path(rev);
			let done=0;
			progress(done,total,true);
			const cached=await assets.match(path);
			const manifest=await (cached||await download(path,signal)).json();
			if(manifest.rev!==rev) throw Error("changed");
			const put=async (file,res)=>
			{
				await assets.put(file,res);
				state.keys.add(absolute(file));
			};
			const fetch_asset=async file=>
			{
				const patch=file.startsWith("search.json?") && await search_update(assets,state.shell,manifest,signal);
				await put(file,patch||await download(file,signal));
			};
			const collect=(files,limit)=>pool(files,limit,async file=>
			{
				if(state.keys.has(absolute(file))) return;
				if(!inflight.has(file)) inflight.set(file,fetch_asset(file).finally(()=>inflight.delete(file)));
				await inflight.get(file);
			},signal);
			for(const id of selection.ids||[]) state.tracked.add(id);
			if(state.shell?.rev!==rev || state.shell.damaged || !cached)
			{
				const index=await (await download("index.html?v="+rev,signal)).text();
				if(!index.includes("library.json?v="+rev+'"')) throw Error("changed");
				await collect(manifest.assets,5);
				const library=await assets.match("library.json?v="+rev);
				if((await library.json()).rev!==rev) throw Error("changed");
				if(!cached) await put(path,json(manifest));
				const shell={rev,files:[...manifest.assets,path],tracks:[...state.tracked]};
				await pages.put(home,page(index.replace("<html ",'<html data-offline="1" '),shell));
				state.shell=shell;
			}
			else if(selection.ids?.length) await save_tracks(state,pages);
			progress(done,total,false);
			await pool(jobs_for(manifest.packs,pending,state.items),3,async ({file,notes})=>
			{
				const rows=file && await (await download(file,signal)).json();
				for(const [i,n] of notes.entries())
				{
					signal.throwIfAborted();
					if(rows && rows[i]?.[0]!==n.version) throw Error("changed");
					// If a dependency alone was evicted, repair it from the
					// existing snapshot without fetching the article again.
					const item=state.items.get(n.p);
					const local=item?.version===n.version?await saved_html(n.p,n.version):null;
					const html=rows?rows[i][1]:local??await snapshot(n,signal);
					const files=files_of(html);
					await collect(files,2);
					signal.throwIfAborted();
					const saved={p:n.p,title:n.title,version:n.version,rev,files,time:Date.now()};
					await pages.put(entry(n.p),page(html,saved));
					state.items.set(n.p,saved);
					removed(n);
					progress(++done,total,false,saved);
				}
			},signal);
			return done;
		});
	}
	return {read:()=>access(),save,remove};
}
