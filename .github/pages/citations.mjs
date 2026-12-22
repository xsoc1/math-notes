import {JSDOM} from "jsdom";
import {returns} from "./usage.js";
import {statements} from "./favorites.js";
import {note_url,anchor_key} from "./common.js";

const document=new JSDOM("").window.document;

function teaching_section(title)
{
	const name=title.replace(/^[\d.．、\s]+/,"");
	// “边界误差会放大多少” is a proof, unlike “边界：…” .
	return /^(?:(?:课堂|补充|典型|自拟)?(?:例题|例子|示例|反例|非例)|课堂辨析|条件辨析|边界(?:$|[：:]))/.test(name) ||
		/^(?:几何(?:与(?:结构|概率))?|结构|直观|概率)(?:意义|直观|解释)/.test(name) ||
		returns(name);
}

function mark_links(root,note)
{
	for(const marker of root.querySelectorAll("[data-reason]"))
	{
		const link=marker.nextSibling;
		if(!link?.matches?.('a[href^="#note/"]'))
			throw Error(note.p+"：依据或旁引标记须紧贴内部链接");
		link.dataset.reason=marker.dataset.reason;
		marker.remove();
	}
}

// The opening callout is the statement. Do not promote a later
// example, a linked caption, or a quoted statement inside it to a premise.
function main_statement(root,note)
{
	if(note.kind!=="定义" && note.kind!=="定理") return;
	const box=root.querySelector(":scope > blockquote.call");
	if(!box || box.matches(".example,.question,.warning,.return-box") ||
		teaching_section(box.firstElementChild?.textContent||"")) return;
	for(let prev=box.previousElementSibling;prev;prev=prev.previousElementSibling)
		if(prev.matches("h2,h3,h4,h5,h6,hr")) return;
	return box;
}

function statement_link(link,box)
{
	if(!box || link.closest("blockquote")!==box || link.closest(".call-title,.embed,code,pre")) return false;
	if(link.dataset.reason) return link.dataset.reason==="basis";
	const before=link.previousSibling?.textContent.trimEnd()||"";
	// Only unambiguous reading cues. Authors mark other asides explicitly.
	return !/(?:另见|参见|详见|(?:后文|下文|下一节)将?(?:介绍|讨论|定义|引入)|可(?:以)?(?:进一步)?定义|由此引出)[:：]?$/.test(before);
}

// Classify occurrences, not destinations. The same definition can occur in a
// statement, be applied later in the proof, and appear again in an exercise.
function proof_links(root,note)
{
	const evidence=new Set();
	if(!note.kind) return evidence;
	let proving=false,excluded=0;
	for(const node of root.querySelectorAll("h1,h2,h3,h4,h5,h6,hr,p > strong:first-child,.formula,a[href^='#note/']"))
	{
		if(node.closest("blockquote,pre,code,.footnotes")) continue;
		if(node.matches("hr,h1"))
		{
			proving=false;
			excluded=0;
			continue;
		}
		if(node.matches("h2,h3,h4,h5,h6"))
		{
			const level=Number(node.tagName[1]);
			if(excluded && level>excluded) continue;
			excluded=teaching_section(node.textContent)?level:0;
			if(level<=2 || excluded) proving=false;
			continue;
		}
		if(excluded) continue;
		if(node.tagName==="STRONG" && !node.previousSibling)
		{
			if(/^(证明|推导)[：:]$/.test(node.textContent.trim())) proving=true;
			else if(/^(例题|反例|例子|解|说明|注)[：:]/.test(node.textContent.trim())) proving=false;
		}
		// Only the proof terminator, not e.g. the wave operator \square u.
		if(node.classList.contains("formula") && node.textContent.slice(2,-2).trim()==="\\square") proving=false;
		if(node.tagName!=="A" || node.closest("h1,h2,h3,h4,h5,h6") || node.matches(".embed")) continue;
		if(node.dataset.reason==="basis" || (proving && node.dataset.reason!=="aside")) evidence.add(node);
	}
	return evidence;
}

// Resolve after every note has been indexed. A link to the proof or an
// example in a definition note does not refer to its definition.
export function add_prerequisites(notes,statementsById)
{
	const definitions=new Map(notes.filter(n=>n.kind==="定义").map(n=>[note_url(n.p),n.id]));
	for(const n of notes)
	{
		const statement=statementsById[n.id];
		if(!statement) continue;
		for(const {url,anchor,at} of statement.links)
		{
			const id=definitions.get(url);
			if(id==null || id===n.id || Object.hasOwn(n.proof,id)) continue;
			if(anchor && !statementsById[id]?.anchors.includes(anchor_key(anchor).toLowerCase())) continue;
			(n.terms??={})[id]??=at;
		}
	}
}

// Index the small, rendered article before MathJax expands it. This sees the
// visible label of a link, not the path or formatting of its Markdown source.
export function index_note(html,note)
{
	const root=document.createElement("article"),refs=new Map(),zones=[[],[],[]];
	root.innerHTML=html;
	for(const title of root.querySelectorAll("blockquote > .call-title"))
		if(returns(title.textContent)) title.parentElement.classList.add("return-box");
	if(note.kind) mark_links(root,note);
	const box=main_statement(root,note);
	const statement=box && {
		anchors:[box.dataset.block,root.querySelector("h1")?.dataset.heading].filter(Boolean).map(s=>s.toLowerCase()),
		links:[]
	};
	const evidence=proof_links(root,note),proof=new Map(),seen=new Map();
	for(const a of root.querySelectorAll('a[href^="#note/"]'))
	{
		if(a.closest(".return-box")) continue;
		const [url,params]=a.getAttribute("href").split("?");
		const block=a.closest("[data-block]")?.dataset.block;
		if(!refs.has(url) || !refs.get(url) && block) refs.set(url,block);
		const occurrence=seen.get(url)||0;
		if(evidence.has(a) && !proof.has(url)) proof.set(url,block||occurrence);
		if(statement_link(a,box))
			statement.links.push({url,anchor:new URLSearchParams(params).get("at"),at:box.dataset.block||occurrence});
		seen.set(url,occurrence+1);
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
		const isStatement=node===primary || node.matches("h1") ||
			node.matches("blockquote.call") && /定义|定理|引理|命题|推论/.test(node.firstElementChild?.textContent);
		zones[note.nav?2:isStatement?0:1].push(node.textContent);
	}
	const search=zones.map(lines=>lines.join("\n").split("\n").map(s=>s.trim().replace(/\s+/g," ")).filter(Boolean).join("\n"));
	return {refs,proof,statement,search,saved,tex};
}
