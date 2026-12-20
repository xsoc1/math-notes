// A number identifies a note only inside one catalog. Read text and excerpts
// by content version, and use vault paths to reconcile different catalogs.
export function reader_data(library,get=fetch,announce=()=>{})
{
	const initial_rev=library.rev;
	let live=library,pending,checking;
	async function refresh(previous)
	{
		if(live!==previous) return live;
		if(!pending) pending=get("library.json",{cache:"no-cache"}).then(async response=>
		{
			if(!response.ok) throw Error("library.json "+response.status);
			const next=await response.json();
			if(next.rev===live.rev) return live;
			const existing=new Set(live.notes.map(n=>n.p));
			live={...next,by_path:new Map(next.notes.map(n=>[n.p,n]))};
			// The catalog, graph, search and offline packs share this edition's
			// IDs. UI state (selection, reading position) follows paths instead.
			announce(next.notes.filter(n=>!existing.has(n.p)),next);
			return live;
		}).finally(()=>{pending=null;});
		return pending;
	}
	// Coalesce foreground checks. Hovering never starts an update probe.
	function check()
	{
		if(!checking) checking=get("edition.json",{cache:"no-cache"}).then(async response=>
		{
			if(!response.ok) return;
			const {rev}=await response.json();
			if(rev!==live.rev) await refresh(live);
		}).catch(()=>{}).finally(()=>{checking=null;});
		return checking;
	}

	async function body(note,signal)
	{
		let edition=live;
		for(let attempt=0;attempt<2;attempt++)
		{
			const n=edition.by_path?edition.by_path.get(note.p):note;
			if(!n) break;
			const url="notes/"+n.version+".html";
			const response=await get(url,{signal});
			if(response.ok)
			{
				const raw=await response.text(),marker="<!--"+n.version+"-->";
				if(raw.endsWith(marker)) return {html:raw.slice(0,-marker.length),version:n.version};
			}
			else if(response.status!==404) throw Error(url+" "+response.status);
			if(attempt) break;
			const next=await refresh(edition);
			if(next===edition || next.by_path.get(note.p)?.version===n.version) break;
			edition=next;
		}
		throw Error("changed");
	}
	async function pack(note,slot)
	{
		// Changed lectures may have different excerpt slots. A missing packet
		// falls back to locating the original anchor in the verified article.
		const response=await get("previews/"+note.previewKey+"-"+slot+".json");
		if(!response.ok) throw Error("preview "+response.status);
		return response.json();
	}

	async function index(file)
	{
		const search=file==="search.json";
		// A legacy search array cannot identify its own edition. Versioned
		// objects can travel in parallel with a foreground update check.
		if(search && checking) await checking;
		for(let attempt=0;attempt<2;attempt++)
		{
			const edition=live,key=edition.indexes[file];
			const response=await get(file+"?v="+key);
			if(!response.ok) throw Error(file+" "+response.status);
			const data=await response.json();
			if(checking) await checking;
			const matches=()=>search?data.length===live.notes.length && key===live.indexes[file]:
				data.version===live.indexes[file];
			if(matches()) return data;
			if(attempt) break;
			await refresh(edition);
			if(matches()) return data;
			if(live===edition) break;
		}
		throw Error("changed");
	}
	function published(path)
	{
		if(live.rev!==initial_rev && live.by_path.has(path)) return live.rev;
	}
	return {body,pack,index,check,published};
}
