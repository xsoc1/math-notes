// A number identifies a note only inside one catalog. Read text and excerpts
// by content version, and use vault paths to reconcile different catalogs.
export function reader_data(library,get=fetch,announce=()=>{})
{
	let live={rev:library.rev,indexes:library.indexes},pending,checking;
	async function refresh(previous)
	{
		if(live!==previous) return live;
		if(!pending) pending=get("library.json",{cache:"no-cache"}).then(async response=>
		{
			if(!response.ok) throw Error("library.json "+response.status);
			const {rev,notes,indexes}=await response.json();
			const existing=new Set(library.notes.map(n=>n.p));
			const added=notes.filter(n=>!existing.has(n.p));
			live={rev,indexes,by_path:new Map(notes.map(n=>[n.p,n])),added};
			if(rev!==library.rev) announce(added);
			return live;
		}).finally(()=>{pending=null;});
		return pending;
	}
	// Check on return to the tab or on search, not on every hover. Leave
	// the reading position and the focused graph alone until an explicit reload.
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
			if(next.by_path.get(note.p)?.version===n.version) break;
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
		// Search is a plain array; equal row counts do not establish equal
		// order (for example, a deletion and an insertion in one release).
		if(search && checking) await checking;
		const edition=live;
		const key=(file==="graph.json"?library:edition).indexes[file];
		const response=await get(file+"?v="+key);
		if(!response.ok) throw Error(file+" "+response.status);
		const data=await response.json();
		if(search?edition.rev===library.rev && data.length===library.notes.length:data.version===library.indexes[file]) return data;

		// A tab may first open the graph, search or favorites after the
		// renumbering. A new row must never point at an old tab's next note.
		const known=live.by_path && (search?data.length===live.by_path.size:data.version===live.indexes[file]);
		const latest=known?live:await refresh(edition);
		if(search?data.length!==latest.by_path.size:data.version!==latest.indexes[file]) throw Error("changed");
		// Append newcomers to the searchable list without changing a single
		// ID in the graph under the pointer.
		if(search)
			return library.notes.concat(latest.added).map(n=>data[latest.by_path.get(n.p)?.id]||[]);
		const ids=new Map();
		for(const n of library.notes)
		{
			const other=latest.by_path.get(n.p);
			if(other) ids.set(other.id,n.id);
		}
		const remap=(obj,value)=>Object.fromEntries(Object.entries(obj).filter(([id])=>ids.has(+id))
			.map(([id,v])=>[ids.get(+id),value(v)]));
		if(file==="bookmarks.json")
		{
			latest.added.forEach((n,i)=>ids.set(n.id,library.notes.length+i));
			return {...data,bookmarks:remap(data.bookmarks,v=>v)};
		}
		const layout=rows=>rows.filter(([id])=>ids.has(id)).map(([id,x,y])=>[ids.get(id),x,y]);
		return {core:layout(data.core),all:layout(data.all),uses:remap(data.uses,row=>remap(row,v=>v))};
	}
	function published(path)
	{
		if(live.rev!==library.rev && live.by_path.has(path)) return live.rev;
	}
	return {body,pack,index,check,published};
}
