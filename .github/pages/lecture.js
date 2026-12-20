// Keep the original block numbers for history, even when several blocks
// share one layout box. A heading, callout, list or table is never split.
const layouts=new WeakMap();
export function paginate(article)
{
	if(article.children.length<80 || !article.querySelector("[data-eq]")) return;
	const blocks=Array.from(article.children),parts=[];
	const fragment=article.ownerDocument.createDocumentFragment();
	let part,height=0;
	for(const node of Array.from(article.childNodes))
	{
		if(!part || node.nodeType===1 && (height>=70 || node.matches("h1,h2,h3,h4")))
		{
			if(part) part.style.setProperty("--estimate",height+"em");
			part=article.ownerDocument.createElement("div");
			part.className="lecture-part";
			parts.push(part);
			fragment.append(part);
			height=0;
		}
		part.append(node);
		if(node.nodeType!==1) continue;
		// This estimate is used only until the browser measures the section.
		// Folded solutions initially occupy just their title.
		const visible=node.matches(".folded")?node.firstElementChild:node;
		height+=2+Math.ceil(visible.textContent.length/55)*2+
			visible.querySelectorAll(".display,li,p,tr").length*2;
	}
	part.style.setProperty("--estimate",height+"em");
	article.append(fragment);
	layouts.set(article,{blocks,parts});
}

export const sections=article=>layouts.get(article)?.parts;
export const block_at=(article,index)=>(layouts.get(article)?.blocks || article.children)[index];

export function reading_position(article,pane)
{
	const rect=pane.getBoundingClientRect();
	const hits=article.ownerDocument.elementsFromPoint(rect.left+rect.width/2,rect.top+rect.height/2);
	const layout=layouts.get(article);
	const block=hits.find(node=>layout?node.parentElement?.parentElement===article:node.parentElement===article);
	const anchor=block || first_visible(article,rect.top+rect.height/2);
	if(!anchor) return {};
	return {index:Array.prototype.indexOf.call(layout?.blocks || article.children,anchor),
		offset:anchor.getBoundingClientRect().top-rect.top};
}

// Measuring children of a skipped section would force its entire layout.
// Compare the wrapper first; read a precise heading only in the current one.
export function heading_index(headings,top)
{
	let lo=0,hi=headings.length;
	while(lo<hi)
	{
		const mid=(lo+hi)>>1,node=headings[mid];
		const box=node.closest(".lecture-part")?.getBoundingClientRect();
		const y=box && (box.top>top || box.bottom<=top)?box.top:node.getBoundingClientRect().top;
		if(y<=top) lo=mid+1;
		else hi=mid;
	}
	return Math.max(0,lo-1);
}

export function first_visible(article,top)
{
	const parts=sections(article);
	const part=parts?parts.find(node=>node.getBoundingClientRect().bottom>top):article;
	return part && [...part.children].find(node=>node.getBoundingClientRect().bottom>top);
}
