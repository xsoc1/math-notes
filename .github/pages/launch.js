// Inlined before the stylesheets. These hints never decide which version
// may be displayed: the reader still checks the catalog and body marker.
export function launch(folders)
{
	const root=document.documentElement,hash=location.hash;
	if(!hash || hash==="#home") return;
	root.dataset.opening="true";
	if(hash.startsWith("#graph"))
	{
		document.getElementById("map-style").rel="stylesheet";
		document.getElementById("map-code").rel="modulepreload";
		document.getElementById("map-data").rel="preload";
		return;
	}
	if(!hash.startsWith("#note/") || root.dataset.offline || !navigator.onLine ||
		navigator.serviceWorker?.controller || navigator.connection?.saveData) return;
	let path;
	try {path=decodeURIComponent(hash.slice(6).split("?")[0])+".md";}
	catch {return;}
	const folder=path.split("/",1)[0];
	const url=folders.find(([key])=>key===folder)?.[1];
	if(!url) return;
	const preload=(href,as)=>
	{
		const link=document.createElement("link");
		link.rel="preload";
		link.as=as;
		link.crossOrigin="anonymous";
		link.href=href;
		document.head.append(link);
	};
	fetch(url).then(r=>r.ok?r.json():null).then(rows=>
	{
		if(!root.dataset.opening || hash!==location.hash) return;
		const hint=rows?.[path];
		if(!hint) return;
		const [key,fonts]=hint;
		preload("notes/"+key+".html","fetch");
		if(fonts) for(const name of ["zero","brk",...fonts.toLowerCase().split(" ")])
			preload("mathjax-newcm/chtml/woff2/mjx-ncm-"+name+".woff2","font");
	}).catch(()=>{}); // The normal catalog request runs independently of this hint.
}
