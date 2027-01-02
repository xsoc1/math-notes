import {cited_path} from "./usage.js";
import {el,button,collection,small} from "./qa-ui.js";

// Apply a click as one change. A citation may need both the statement and its
// use; never leave half a pair behind if reading it fails or the tray is full.
export async function collect_materials(current,items,source,remove=true)
{
	const first=items[0],hash=first.hash,via=hash&&cited_path(hash);
	const key=hash||first.summary?.href;
	const selected=key && current.find(s=>!s.selection&&(s.target||s.href)===key);
	if(remove&&selected)
	{
		const keep=current.filter(s=>s!==selected);
		if(!via || keep.some(s=>s.target&&cited_path(s.target)===via)) return keep;
		return keep.filter(s=>!(s.path===via&&s.paired&&!s.original));
	}
	const result=current.slice();
	const batch=via&&items.length===1?source.expand(first):items;
	for(const item of batch)
	{
		// A quote and its enclosing statement can have the same URL. Only
		// whole-node clicks toggle by address; a quote is identified by text.
		const target=item.hash||item.summary?.href||item.ref.href;
		if(!item.ref?.selection && result.some(s=>!s.selection&&(s.target||s.href)===target)) continue;
		const part=item.summary||await source.read(item);
		if(result.some(s=>s.href===part.href&&s.text===part.text)) continue;
		if(result.length>=12) throw Error("capacity");
		result.push({...part,target,picked:true,paired:!!via&&item!==first});
	}
	return result;
}

export function graph_picker({host,source,save,errors,changed,finish,compare})
{
	const box=el("div","","qa-picker"),list=el("div","","qa-picked"),status=el("span");
	status.role="status";
	const done=button("完成选取",()=>end(),"qa-primary","check");
	const compareBtn=button("比较两篇",()=>
	{
		end();
		compare();
	},"qa-secondary","split");
	box.hidden=true;
	box.append(collection("qa-pick-head",status,compareBtn,done),list);
	let owner,queue=Promise.resolve(),pending=0,session=0;
	function paint()
	{
		status.textContent=pending?"读取材料…":"已选 "+owner.sources.length+" / 12";
		const notes=owner.sources.filter(s=>s.path&&!(s.target&&cited_path(s.target)));
		compareBtn.hidden=notes.length!==2||notes[0].path===notes[1].path;
		done.disabled=compareBtn.disabled=!!pending;
		list.replaceChildren();
		for(const [i,s] of owner.sources.entries())
		{
			const label=button("",()=>host.inspect(s.target||s.href),"qa-picked-link");
			const detail=s.selection?"选区":s.target&&cited_path(s.target)?"引用原段":s.summary?"摘要":
				owner.sources.some(other=>other!==s&&s.path===other.path)?s.label:"";
			label.append(el("b","S"+(i+1)),el("span",s.title+(detail?" · "+detail:"")));
			label.title=s.header;
			if(s.summary)
			{
				label.setAttribute("aria-expanded","false");
				label.onclick=()=>
				{
					const row=label.parentElement;
					const expanded=label.getAttribute("aria-expanded")==="true";
					label.setAttribute("aria-expanded",!expanded);
					if(expanded) row.nextElementSibling.remove();
					else row.after(el("p",s.text,"qa-summary-text"));
				};
			}
			const drop=small("移除 S"+(i+1),()=>
			{
				owner.sources.splice(i,1);
				save(owner);paint();changed();
			},"x");
			drop.disabled=!!pending;
			list.append(collection("qa-picked-line",label,drop));
		}
		if(!owner.sources.length) list.append(el("p","点笔记选取，再点移除。点连线一起加入依据和引用原段。","qa-hint"));
	}
	function begin(thread)
	{
		session++;owner=thread;
		box.hidden=false;
		paint();
		changed();
	}
	function end(resume=true)
	{
		if(!owner) return;
		owner=null;
		box.hidden=true;
		list.replaceChildren();
		changed();
		if(resume) finish();
	}
	function add(items,{path=false}={})
	{
		const t=owner,id=session;
		if(!t||!items.length) return;
		// Resolve quick successive clicks in their original order, including
		// when a slow first formula is still loading after the next click.
		pending++;
		paint();
		queue=queue.then(async()=>
		{
			if(t!==owner||id!==session) return;
			const result=await collect_materials(t.sources,items,source,!path);
			if(t!==owner||id!==session) return;
			if(items[0].ref?.selection && result.length===t.sources.length) host.notify("这段已在本轮材料中");
			t.sources=result;
			if(path&&!t.draft.trim())
			{
				t.mode="path";
				t.draft=path_question(items,host);
			}
			save(t);
		}).catch(e=>host.notify(errors[e.message]||"未能读取所选材料，请检查网络后重试。")).finally(()=>
		{
			pending--;
			if(owner){paint();changed();list.scrollTop=list.scrollHeight;}
		});
	}
	return {box,begin,end,add,active:()=>!!owner};
}

export function path_question(path,host)
{
	const route=path.map(p=>p.use?" "+p.arrow+" ":host.by_path.get(host.context(p)?.path)?.title).join("");
	return "沿「"+route+"」逐步核对引用。箭头由被引用的笔记指向使用处。说明每处引用的作用和所需假设，区分引用和逻辑推出。";
}
