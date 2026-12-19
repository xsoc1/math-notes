import {JSDOM} from "jsdom";
import {statements} from "./favorites.js";
import {anchors,excerpt,preview_slot} from "./preview.js";

const document=new JSDOM("").window.document;
const bookmark=({at,text,primary})=>({at,text,primary});

function math_fonts(html)
{
	const faces=new Set();
	for(const [,face] of html.matchAll(/class="(?:mjx-c[\da-f]+ )?NCM-([\w-]+)"/gi)) faces.add(face);
	return [...faces].join(" ");
}

// Vary only the row length, so the reader needs no extra lookup table.
// Fewer shared files means fewer unrelated fonts and better cache hits.
function preview_row(keys)
{
	let size=0,best=0;
	for(let n=keys.length+1;n<=3*keys.length;n++)
	{
		const distinct=new Set(keys.map(key=>preview_slot(key,n))).size;
		if(distinct>best) {size=n;best=distinct;}
		if(best===keys.length) break;
	}
	return Array(size).fill(null);
}

// Only long, batch-typeset lectures need a separate fast path. Do not ship
// jsdom or a full lecture's worth of math to a visitor opening one definition.
export function build_previews(note,html,lazy,write)
{
	if(!lazy.size)
	{
		// A graph node shows the first callout, not the subsequent proof.
		const primary=note.kind && html.match(/<div class="call-title">[\s\S]*?<\/blockquote>/);
		const fonts=math_fonts(primary?.[0] || html);
		if(fonts) note.fonts=fonts;
		return;
	}
	const root=document.createElement("article");
	root.innerHTML=html;
	// Our wrapper contains only a table. Browsers put stray text from
	// malformed scanned rows before that table, jsdom puts it after.
	for(const table of root.querySelectorAll(".table-wrap > table"))
		while(table.nextSibling?.nodeType===3) table.before(table.nextSibling);
	// Derive automatic bookmark anchors once, in full article order.
	const entries=[...statements(root,note)];
	for(const entry of entries) entry.host.dataset.peekSave=JSON.stringify(bookmark(entry));
	const starts=new Map([["",null]]);
	for(const [key,node] of anchors(root)) if(!starts.has(key)) starts.set(key,node);
	const files=new Map();
	note.previews=preview_row([...starts.keys()]);
	for(const [key,start] of starts)
	{
		const slot=preview_slot(key,note.previews.length);
		if(!files.has(slot)) files.set(slot,{pack:Object.create(null),batches:new Set()});
		const {pack,batches}=files.get(slot);
		const {nodes,selected,more}=excerpt(root,entries,key,start);
		const body=nodes.map(node=>node.outerHTML).join("").replace(
			/<span class="formula(?: display)?" data-eq="([^"]+)">[^<]*<\/span>/g,(_,id)=>
			{
				const field=lazy.get(id);
				batches.add(field.index);
				return field.html;
			});
		if(body.includes(' data-eq="')) throw Error("Unresolved preview formula: "+note.p+"#"+key);
		pack[key]={html:body,selected:selected && bookmark(selected),more};
	}
	for(const [slot,{pack,batches}] of files)
	{
		const fonts=math_fonts(Object.values(pack).map(item=>item.html).join(""));
		note.previews[slot]=[fonts,...batches];
		write(slot,pack);
	}
}
