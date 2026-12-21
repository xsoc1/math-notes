// Separate from the reading shelf and service worker caches. Each tab
// writes only the conversation it is editing, never a whole account dump.
export async function session_store()
{
	const name="math-notes:qa:"+new URL("./",location.href).pathname;
	const db=await new Promise((resolve,reject)=>
	{
		const req=indexedDB.open(name,1);
		req.onupgradeneeded=()=>
		{
			req.result.createObjectStore("threads",{keyPath:"id"});
			req.result.createObjectStore("auth");
		};
		req.onsuccess=()=>resolve(req.result);
		req.onerror=()=>reject(req.error);
	});
	db.onversionchange=()=>db.close();
	function run(table,fn,mode="readwrite")
	{
		return new Promise((resolve,reject)=>
		{
			const tx=db.transaction(table,mode);
			const req=fn(tx.objectStore(table));
			tx.oncomplete=()=>resolve(req.result);
			tx.onabort=()=>reject(tx.error);
		});
	}
	return {
		all:()=>run("threads",s=>s.getAll(),"readonly"),
		put:thread=>run("threads",s=>s.put(thread)),
		remove:id=>run("threads",s=>s.delete(id)),
		clear:()=>run("threads",s=>s.clear()),
		device:()=>run("auth",s=>s.get("device"),"readonly"),
		update_expiry:({id,expires})=>run("auth",s=>
		{
			const req=s.get("device");
			req.onsuccess=()=>
			{
				// A different tab may already have disconnected or paired again.
				if(req.result?.id===id) s.put({...req.result,expires},"device");
			};
			return req;
		}),
		bind:device=>run("auth",s=>device?s.put(device,"device"):s.delete("device"))
	};
}

export function new_thread(path,title,temporary=false)
{
	return {id:crypto.randomUUID(),path,title,temporary,updated:Date.now(),model:"deepseek-flash",
		limit:4096,mode:"explain",draft:"",sources:[],include:[],turns:[],pinned:false};
}

export function export_thread(thread)
{
	const lines=["# "+thread.title,"","AI 生成的答疑记录",""];
	for(const t of thread.turns)
	{
		lines.push("## "+t.request.question,"",t.answer || t.message || "未收到回答","");
		for(const [i,source] of t.sources.entries())
			lines.push("### S"+(i+1)+" · "+source.header,"","原文："+new URL(source.href,location.href).href,
				"",...(source.version?["版本："+source.version,""]:[]),source.text,"");
	}
	return lines.join("\n");
}
