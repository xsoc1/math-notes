import {note_url} from "./common.js";

export const returns=title=>/^\s*(?:在哪些地方用到|哪些笔记用到了本条|在哪里用到|使用处)/.test(title);

export function cited_path(hash)
{
	const params=new URLSearchParams(hash.split("?")[1]),at=params.get("at");
	return params.get("via") || (at?.startsWith("引用:")?at.slice(3):null);
}

export function citation_url(from,to)
{
	const at=from.uses?.[to.id];
	return at?note_url(from.p,at)+"&via="+encodeURIComponent(to.p):note_url(from.p,"引用:"+to.p);
}

// Only the citing paragraph is evidence. A symmetric navigation link is not.
// Prefer the author's block ID. When absent, use the cited path, not a heading
// guessed from graph direction or an unstable numeric ID.
export function uses(a,b,direction)
{
	const pairs=direction==="in"?[[a,b],[b,a]]:[[b,a],[a,b]];
	return pairs.filter(([from,to])=>from.out.includes(to.id)).map(([from,to])=>
	{
		return {from,to,hash:citation_url(from,to)};
	});
}

export function append_uses(parent,a,b,direction,arrow="")
{
	const all=uses(a,b,direction),refs=direction==="both"?all:all.slice(0,1);
	if(!refs.length && arrow) parent.append(" "+arrow+" ");
	for(const {from,to,hash} of refs)
	{
		const link=document.createElement("a");
		link.href=hash;
		link.className="usage-link";
		link.textContent=arrow?(refs.length===1?arrow:from===a?"←":"→"):"查看"+(refs.length===1?"":from===a?"上篇":"下篇")+"使用处";
		link.title="《"+from.title+"》中引用《"+to.title+"》的段落";
		link.setAttribute("aria-label",link.title);
		parent.append(link);
	}
}

export function is_citation(link)
{
	if(link.closest(".preview")) return false;
	for(let box=link.closest("blockquote");box;box=box.parentElement?.closest("blockquote"))
		if(returns(box.querySelector(":scope > .call-title")?.textContent || "")) return false;
	return true;
}

export function citation_target(root,at)
{
	const href=note_url(at.slice(3));
	for(const link of root.querySelectorAll('a[href^="#note/"]'))
	{
		if(link.getAttribute("href").split("?")[0]===href && is_citation(link))
			return link.closest("p,li,h1,h2,h3,h4,h5,h6,blockquote,tr") || link;
	}
}
