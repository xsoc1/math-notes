import {JSDOM} from "jsdom";
import {returns} from "./usage.js";
import {statements} from "./favorites.js";

const document=new JSDOM("").window.document;

// Index the small, rendered article before MathJax expands it. This sees the
// visible label of a link, not the path or formatting of its Markdown source.
export function index_note(html,note)
{
	const root=document.createElement("article"),refs=new Map(),zones=[[],[],[]];
	root.innerHTML=html;
	for(const title of root.querySelectorAll("blockquote > .call-title"))
		if(returns(title.textContent)) title.parentElement.classList.add("return-box");
	for(const a of root.querySelectorAll('a[href^="#note/"]'))
	{
		if(a.closest(".return-box")) continue;
		const url=a.getAttribute("href").split("?")[0];
		const block=a.closest("[data-block]")?.dataset.block;
		if(!refs.has(url) || !refs.get(url) && block) refs.set(url,block);
	}
	const saved=[...statements(root,note)].map(({at,text,primary})=>[at,text,Boolean(primary)]);
	// Structured notes omit data-source to keep the reading path small.
	// Capture TeX in DOM order before the search index flattens the markup.
	const tex=note.kind?Array.from(root.querySelectorAll(".formula"),node=>node.textContent):null;
	for(const node of root.querySelectorAll(".mermaid,.footnote-backref")) node.remove();
	for(const math of root.querySelectorAll(".formula"))
		math.replaceWith("\uE000"+math.textContent.slice(2,-2).replace(/\s+/g," ")+"\uE001");
	const primary=note.kind && root.querySelector("blockquote.call");
	for(const node of root.querySelectorAll("p,li,tr,br,pre,h1,h2,h3,h4,h5,h6,.call-title")) node.append("\n");
	for(const node of root.querySelectorAll(".return-box"))
	{
		zones[2].push(node.textContent);
		node.remove();
	}
	for(const node of root.children)
	{
		const statement=node===primary || node.matches("h1") ||
			node.matches("blockquote.call") && /定义|定理|引理|命题|推论/.test(node.firstElementChild?.textContent);
		zones[note.nav?2:statement?0:1].push(node.textContent);
	}
	const search=zones.map(lines=>lines.join("\n").split("\n").map(s=>s.trim().replace(/\s+/g," ")).filter(Boolean).join("\n"));
	return {refs,search,saved,tex};
}
