// Scoped to the reader, not to other projects on the same Pages origin.
// Only an explicit save writes a cache. Navigations always try the live site.
const scope=self.registration.scope,home=scope+"index.html";
const prefix="math-notes:"+scope;
self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));

async function navigate(request)
{
	const stored=()=>caches.match(home,{cacheName:prefix+"pages"}).catch(()=>null);
	if(!self.navigator.onLine)
	{
		const offline=await stored();
		if(offline) return offline;
	}
	let response;
	try
	{
		// The browser may have a fresh but older index than the saved shell.
		// Revalidate only the entry page, not the versioned reader assets.
		response=await fetch(request,{cache:"no-cache"});
		if(response.ok) return response;
	}
	catch {}
	return await stored() || response || Response.error();
}
self.addEventListener("fetch",event=>
{
	const r=event.request;
	if(r.method!=="GET" || !r.url.startsWith(scope)) return;
	const file=r.url.slice(scope.length).split(/[?#]/,1)[0];
	if(r.mode==="navigate")
	{
		if(!file || file==="index.html") event.respondWith(navigate(r));
		return;
	}
	// Article numbers can move between releases. The app retrieves saved HTML
	// by vault path, and only asks the worker for versioned equation batches.
	// The app stores individual snapshots and the merged search index, never
	// the transfer packs or row patches. Let pause cancel those requests directly.
	if(file.endsWith(".html") || /^(previews|packs|rows)\//.test(file) || file==="offline.json") return;
	event.respondWith(caches.match(r,{cacheName:prefix+"assets"}).catch(()=>null).then(hit=>hit || fetch(r)));
});
