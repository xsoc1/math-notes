import fs from "node:fs";
import {hash} from "node:crypto";
import path from "node:path/posix";
import {execFileSync} from "node:child_process";
import {createRequire} from "node:module";
import MathJax from "mathjax";
import MarkdownIt from "markdown-it";
import footnote from "markdown-it-footnote";
import {parse} from "yaml";
import {forceSimulation,forceManyBody,forceLink,forceX,forceY,forceCollide} from "d3-force";
import {note_url,anchor_key} from "./common.js";
import {index_note} from "./citations.mjs";
import {title_math} from "./favorites.js";
import {build_previews} from "./preview-build.mjs";
import {reading_list} from "./reading.js";
import {files_of} from "./downloads.js";

const output = "dist/", root = "https://github.com/xsoc1/math-notes/blob/main/";
const escape = s => md.utils.escapeHtml(String(s));
const md = new MarkdownIt({html:false,linkify:false}).use(footnote);
const write = (name, data) => fs.writeFileSync(output+name, data);
const json = (name, data) => write(name+".json",JSON.stringify(data));
// Synchronization keys follow the published contents, not the Git revision
// or a note's position in the tree. Adding a note can renumber every ID.
const version = text=>hash("blake2s256",text,"hex").slice(0,24);
const sizes = new Map();
const git = (args,input) => execFileSync("git",args,{input,maxBuffer:128*1024*1024});
const rev = git(["rev-parse","--short","HEAD"]).toString().trim();
const anchors=[],uses={},bookmarks={},bookmark_math={};
const files = new Map(), by_name = new Map(), notes = [], missing = new Set();
const graph_types = /^(定义|definition|定理|引理|命题|推论|性质|原理|theorem|lemma|proposition|corollary|property|principle)$/;
const basename = p=>path.basename(p).replace(/\.md$/i,"");
const encode = p=>p.split("/").map(encodeURIComponent).join("/");
const repo_url = p=>root+encode(p);
const clean = s=>s.replace(/^\uFEFF/,"").replace(/\r\n?/g,"\n");
const label = s=>s.replace(/^\d+(?:\.\d+)+[　 ]+/,"").replace(/\*\*|__|[^\S\n]*\^[\w-]+$/g,"").trim();

// Use the course's own lecture types. Directories also contain guides and assignments.
function lecture_order(p,props,body)
{
	const chapter=body.match(/^# (?:第\s*|§)(\d+)(?:\.(\d+))?/m);
	const title=basename(p);
	if(p.startsWith("MATLAB/课程讲义/"))
	{
		const lesson=title.match(/^(\d+)([A-Z]?)_/);
		return lesson?Number(lesson[1])*10+"ABCD".indexOf(lesson[2]||"A"):null;
	}
	if(!p.includes("/讲义/")||props.note_type==="overview"||props.note_type==="备课说明") return null;
	if(p.startsWith("SL谱理论/")) return props.stage_type==="lecture"?Number(chapter?.[1]||0):null;
	if(p.startsWith("数学物理方程/") && chapter?.[2])
		return (chapter[1]==="2"?5:11)+Number(chapter[2]);
	if(p.startsWith("李代数/"))
	{
		const num=title.match(/第([一二三四五六七八九十]+)讲/);
		if(!num) return props.note_type==="整合讲义"?0:1;
		const digit="〇一二三四五六七八九".indexOf(num[1].at(-1));
		return num[1].startsWith("十")?10+Math.max(0,digit):digit;
	}
	if(p.startsWith("高等概率论/")) return title==="课程总导入"?0:title.startsWith("第一篇")?1:2;
	return Number(chapter?.[1]||body.match(/^# (\d+)\s/m)?.[1]||0);
}

// Read only blobs in HEAD. The checkout can contain drafts, deletions and local attachments.
function read_tree()
{
	const items = [];
	for(const row of git(["ls-tree","-rz","--full-tree","HEAD"]).toString().split("\0"))
	{
		if(!row) continue;
		const [meta,p] = row.split("\t");
		if(!meta.startsWith("100") || /(^|\/)\./.test(p)) continue;
		const file = {p};
		files.set(p,file);
		const key=basename(p).toLowerCase();
		if(!by_name.has(key)) by_name.set(key,[]);
		by_name.get(key).push(file);
		if(/\.(md|svg|png|jpg|jpeg|gif|webp)$/i.test(p) && !/(^|\/)AGENTS(?:\.override)?\.md$/i.test(p))
			items.push([meta.split(" ")[2],file]);
	}
	const buf = git(["cat-file","--batch"],items.map(([id])=>id+"\n").join(""));
	let offset=0;
	for(const [oid,file] of items)
	{
		const nl=buf.indexOf(10,offset);
		const len=Number(buf.toString("utf8",offset,nl).split(" ")[2]);
		if(!Number.isInteger(len)||buf[nl+len+1]!==10) throw Error("Invalid blob: "+file.p);
		offset=nl+2+len;
		const bytes=buf.subarray(nl+1,offset-1);
		const p=file.p;
		if(!p.endsWith(".md"))
		{
			file.image="media/"+encode(p)+"?v="+oid;
			sizes.set(file.image,len);
			fs.mkdirSync(output+"media/"+path.dirname(p),{recursive:true});
			write("media/"+p,bytes);
			continue;
		}
		let body=clean(bytes.toString()), props={};
		const front=body.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
		if(front)
		{
			try {props=parse(front[1],{schema:"failsafe",logLevel:"silent"})||{};}
			catch(err) {console.warn("Metadata:",p,err.message.slice(0,70));}
			body=body.slice(front[0].length);
		}
		if(p.endsWith("/Undergraduate Algebraic Geometry.md")) body=body.replace(/^\t+(?=#+ )/gm,"");
		body=body.replace(/[A-Z]:[\\/]Users[\\/][^\\/\s]+[\\/]/gi,"~/");
		const tags=[props.tags||[]].flat().join(" ").split(/[ ,#]+/);
		const typ=props.note_type||"", nav=tags.includes("navigation");
		const kind=p.includes("/结构化笔记/") && !nav && graph_types.test(typ) ? (/^(定义|definition)$/.test(typ)?"定义":"定理") : "";
		const title=String(props.title||basename(p));
		const course=p.includes("/")?p.split("/")[0]:"仓库";
		const data={p,title,course,kind,nav,id:notes.length,links:[],seq:Number(props.sequence)||0,info:props.reference||props.source_section||"",aliases:[props.aliases||[]].flat().join(" ")};
		if(!nav && !kind)
		{
			const lecture=lecture_order(p,props,body);
			if(lecture!==null) data.lecture=lecture;
		}
		if(kind && !data.seq && (course==="高等概率论" || course==="李代数"))
		{
			const order=body.match(/(?:定义|定理) · (\d+)\.(\d+)\.(\d+)/) || String(props.source_chapter).replace("§A.","§20.").replace("§B.","§21.").match(/§(\d+)\.(\d+)/);
			if(order) data.seq=Number(order[1])*1e5+Number(order[2])*100+Number(order[3]||0);
		}
		notes.push(data);
		Object.assign(file,{body,data,edges:new Set()});
	}
}

function resolve(src,raw)
{
	let target=raw.trim().replaceAll("\\","/");
	if(!target) return files.get(src);
	try {target=decodeURIComponent(target);} catch {}
	const rel=path.join(path.dirname(src),target);
	for(const p of [rel,target,target.replace(/^\/+/,"")])
	{
		if(files.has(p)) return files.get(p);
		if(files.has(p+".md")) return files.get(p+".md");
	}
	const key=basename(target).toLowerCase(), suffix="/"+target.replace(/\.md$/i,"").toLowerCase();
	const found=(by_name.get(key)||[]).filter(f=>("/"+f.p.replace(/\.md$/i,"").toLowerCase()).endsWith(suffix));
	const distance=f=>path.relative(path.dirname(src),f.p).split("/").length;
	return found.sort((a,b)=>distance(a)-distance(b))[0];
}
function reference(file,raw)
{
	const pos=raw.indexOf("#"), name=pos<0?raw:raw.slice(0,pos);
	let part=pos<0?"":raw.slice(pos+1);
	try {part=decodeURIComponent(part);} catch {}
	const dest=resolve(file.p,name);
	if(!dest)
	{
		missing.add(file.p+" -> "+raw);
		return {};
	}
	if(dest.data && dest!==file) file.edges.add(dest.data.id);
	if(dest.data && part) anchors.push([file,dest,part]);
	const url=dest.data?note_url(dest.p,part):repo_url(dest.p)+(part?"#"+encodeURIComponent(part):"");
	return {dest,url,part};
}

const normal_link=md.renderer.rules.link_open;
md.renderer.rules.link_open=(tokens,i,options,env,renderer)=>
{
	const tag=tokens[i],url=tag.attrGet("href");
	if(!/^(?:[a-z]+:|\/\/)/i.test(url) && !url.startsWith("#fn"))
	{
		const ref=reference(env.file,url);
		tag.attrSet("href",ref.url||repo_url(env.file.p));
	}
	if(/^https?:/i.test(tag.attrGet("href"))) tag.attrSet("rel","noopener noreferrer");
	return normal_link?normal_link(tokens,i,options,env,renderer):renderer.renderToken(tokens,i,options);
};
md.renderer.rules.image=(tokens,i,options,env)=>
{
	const tag=tokens[i],raw=tag.attrGet("src");
	const src=resolve(env.file.p,raw)?.image;
	return src?'<img loading="lazy" src="'+escape(src)+'" alt="'+escape(tag.content)+'">':escape(tag.content);
};

function wikilink(file,inside,embed)
{
	const bar=inside.indexOf("|"), raw=(bar<0?inside:inside.slice(0,bar)).trim();
	const alias=bar<0?"":inside.slice(bar+1);
	const {dest,url,part}=reference(file,raw);
	const text=escape(alias||basename(raw.split("#")[0])||part||raw);
	if(!url) return text;
	if(embed && dest.image)
	{
		const width=alias.match(/^\d{2,4}/)?.[0];
		return '<img loading="lazy" alt="'+escape(basename(dest.p))+'" src="'+escape(dest.image)+'"'+(width?' width="'+width+'"':'')+'>';
	}
	if(embed && dest.data) (file.embeds??=new Set()).add(dest);
	const attr=embed&&dest.data?' class="embed" data-section="'+escape(part)+'"':'';
	return '<a href="'+escape(url)+'"'+attr+'>'+text+'</a>';
}

// Keep wikilinks and TeX intact, including pipes in tables and underscores in math.
function shield(file)
{
	const fragments=[];
	const slot=(html,text,math)=>{fragments.push({html,text,math});return "\uE000"+(fragments.length-1)+"\uE001";};
	const source=file.body.replace(/[\uE000\uE001]/g,"").replace(/^([ \t]*)(?:\x60{3,}|~{3,})[^\n]*\n[\s\S]*?^\1(?:\x60{3,}|~{3,})[ \t]*$|\x60+[^\n\x60]*\x60+|%%[\s\S]*?%%|!?\[\[[^\n]*?\]\]|(?<!\\)\$\$[\s\S]*?(?<!\\)\$\$|(?<!\\)\$(?!\s)(?:\\.|[^$\n\\])+?(?<!\s)\$|<\/?(?:br|sup|sub|tr|td|table)\s*\/?>/gm,raw=>
	{
		if(raw.startsWith("%%")) return "";
		if(raw.startsWith("<")) return slot(raw,"");
		if(raw.startsWith("$"))
		{
			const block=raw.startsWith("$$"),n=block?2:1;
			const tex=raw.slice(n,-n).replace(/\n\s*> ?/g,"\n").trim();
			const body=(block?'\\[':'\\(')+escape(tex)+(block?'\\]':'\\)');
			return slot(formula(body,block),raw,{tex,block,body});
		}
		if(raw.startsWith("[[")||raw.startsWith("![["))
		{
			const embed=raw.startsWith("!"),s=raw.slice(embed?3:2,-2).replace(/\\\|/g,"|");
			return slot(wikilink(file,s,embed),s.split("|").at(-1));
		}
		return raw;
	});
	return {source,fragments};
}

const restore=(s,slots,part)=>s.replace(/\uE000(\d+)\uE001/g,(_,i)=>slots[i][part]);
const fence=md.renderer.rules.fence;
md.renderer.rules.fence=(tokens,i,opts,env,self)=>
{
	const token=tokens[i];
	if(token.info.trim()==="mermaid") return '<pre class="mermaid">'+escape(token.content)+'</pre>';
	return fence(tokens,i,opts,env,self);
};
function anchor_blocks(tokens,slots)
{
	for(const [i,token] of tokens.entries())
	{
		if(token.type!=="inline") continue;
		const open=tokens[i-1];
		if(open.type==="heading_open")
		{
			const heading=restore(token.content,slots,"text");
			open.attrSet("data-heading",anchor_key(heading));
			for(const [,j] of token.content.matchAll(/\uE000(\d+)\uE001/g)) slots[j].heading=true;
		}
		const children=token.children;
		const last=children.find((c,j)=>c.type==="text" && /(?:^|\s)\^[\w-]+\s*$/.test(c.content) && (!children[j+1]||children[j+1].type.endsWith("break")));
		const match=last?.type==="text" && last.content.match(/(?:^|\s)\^([\w-]+)\s*$/);
		if(!match) continue;
		let target=open.hidden && tokens[i-2]?.type==="list_item_open"?tokens[i-2]:open;
		if(token.content.startsWith("[!") && tokens[i-2]?.type==="blockquote_open") target=tokens[i-2];
		if(token.content.trim()==="^"+match[1] && tokens[i-2]?.nesting===-1)
		{
			for(let p=i-3;p>=0;p--)
			{
				if(tokens[p].nesting===1 && tokens[p].level===tokens[i-2].level)
				{
					target=tokens[p];break;
				}
			}
		}
		target.attrSet("data-block","^"+match[1]);
		last.content=last.content.slice(0,match.index);
	}
}

// The scanned book's contents paraphrase numbered headings and bold theorems.
function book_targets(tokens,file)
{
	const targets=new Map();
	for(const [,a] of file.body.matchAll(/\[\[#([^\n|]+?)(?:\|[^\n]*?)?\]\]/g))
	{
		const num=a.match(/^\d+\.\d+\b/);
		if(num) targets.set(num[0],a);
	}
	for(const [i,t] of tokens.entries())
	{
		if(t.type!=="inline") continue;
		const head=tokens[i-1];
		const num=t.content.match(/^(?:\*\*[^0-9]{0,35})?(\d+\.\d+)\b/);
		let alias;
		if(num && (head.tag.startsWith("h")||t.content.startsWith("**"))) alias=targets.get(num[1]);
		if(t.content.startsWith("Prerequisites for this course:")) alias="Course prerequisites";
		if(t.content.startsWith("Course relates to:")) alias="Course relates to";
		if(t.content.startsWith("‘Line at infinity’")) alias="'Line at infinity' and asymptotic directions";
		if(alias) head.attrSet("data-alt",anchor_key(alias));
	}
}
const formula=(body,block,attrs="")=>'<span class="formula'+(block?' display':'')+'"'+attrs+'>'+body+'</span>';

// Ship the first screen and every heading in the HTML. Keep the rest of a
// long lecture in small, independently loadable batches of finished CHTML.
const equations=new Map();
// The scanned algebra book has malformed equation tags and math inside
// text. Repair only their web typesetting.
function web_tex(file,tex)
{
	if(!file.p.endsWith("/Undergraduate Algebraic Geometry.md")) return tex;
	return tex.replace(/\\tag\{\\\(\s*\((\*+)\)\s*\\\}/g,"\\tag{$1}")
		.replace("\\text {any nonempty set \\Sigma of algebraic}","\\text{any nonempty set }\\Sigma\\text{ of algebraic}")
		.replace("\\text {subsets of \\mathbb {A} _{k} ^{n} has a minimal element.}","\\text{subsets of }\\mathbb{A}_k^n\\text{ has a minimal element.}");
}
async function prepare_math(file,fragments)
{
	const fields=fragments.filter(part=>part.math);
	const eager=file.data.kind || fields.length<=96;
	const lazy=new Map();
	let batch=[];
	function flush()
	{
		const raw=JSON.stringify(batch.map(x=>x.markup)),name="eq-"+version(raw);
		write("notes/"+name+".json",raw);
		sizes.set("notes/"+name+".json",Buffer.byteLength(raw));
		for(const [i,{part,markup}] of batch.entries())
		{
			const id=name+":"+i,{body,block}=part.math;
			part.html=formula(body,block,' data-eq="'+id+'"');
			lazy.set(id,{batch:name,html:formula(markup,block,' data-source="'+body+'"')});
		}
		batch=[];
	}
	for(const [i,part] of fields.entries())
	{
		const {tex,block,body}=part.math;
		if(!equations.has(part.text))
		{
			const result=await MathJax.tex2chtmlPromise(web_tex(file,tex),{display:block});
			const markup=MathJax.startup.adaptor.outerHTML(result);
			if(markup.includes("<mjx-merror")) throw Error("MathJax: "+file.p+" "+tex);
			equations.set(part.text,markup);
		}
		const markup=equations.get(part.text);
		if(eager || i<56 || part.heading)
		{
			// Preserve the text used to derive existing lecture bookmark IDs.
			part.html=formula(markup,block,file.data.kind?"":' data-source="'+body+'"');
		}
		else
		{
			batch.push({part,markup});
			if(batch.length===128) flush();
		}
	}
	if(batch.length) flush();
	return lazy;
}
async function render_note(file)
{
	const {source,fragments}=shield(file);
	const env={file};
	const tokens=md.parse(source,env);
	anchor_blocks(tokens,fragments);
	if(file.p.endsWith("/Undergraduate Algebraic Geometry.md")) book_targets(tokens,file);
	let html=md.renderer.render(tokens,md.options,env);
	html=html.replace(/<blockquote([^>]*)>\s*<p>\[!(\w+)\]([-+]?) *([^\n]*?)(?:<\/p>|\n)/gi,(m,attrs,type,fold,title)=>
	{
		const name=escape(type.toLowerCase());
		const head='<div class="call-title">'+(title||name)+'</div>';
		return '<blockquote'+attrs+' class="call '+name+(fold==="-"?' folded':'')+'">'+head+(m.endsWith("\n")?'<p>':'');
	});
	const data=file.data;
	const {refs,search,saved}=index_note(restore(html,fragments,"html"),data);
	const lazy=await prepare_math(file,fragments);
	if(saved.length)
	{
		bookmarks[data.id]=saved;
		// Reuse the article's CHTML, even for a title deep inside a lazy batch.
		const tokens=new Set(saved.flatMap(([,text])=>title_math(text)));
		if(tokens.size) for(const {text,math} of fragments)
		{
			if(!math || math.block) continue;
			const key="\\("+math.tex.replace(/\s+/g," ")+"\\)";
			if(tokens.has(key)) bookmark_math[key]=equations.get(text);
		}
	}
	html=restore(html,fragments,"html").replace(/<p><\/p>/g,"").replace(/<table\b/g,'<div class="table-wrap"><table').replaceAll("</table>","</table></div>");
	file.anchors=new Set([...html.matchAll(/data-(?:block|heading|alt)="([^"]+)"/g)].map(m=>m[1].toLowerCase()));
	data.links=[...file.edges];
	data.out=data.links.filter(id=>refs.has(note_url(notes[id].p)));
	for(const id of data.out)
	{
		const at=refs.get(note_url(notes[id].p));
		if(at && file.anchors.has(escape(at).toLowerCase())) (uses[data.id]??={})[id]=at;
	}
	data.in=[];
	if(!data.seq)
	{
		const number=html.match(/<h1[^>]*>(?:[A-Z]{0,3})?(\d{1,3})[.．](\d{1,3})(?:[.．](\d{1,3}))?/);
		if(number) data.seq=Number(number[1])*1e5+Number(number[2])*100+Number(number[3]||0);
	}
	data.title=label(data.title);
	file.html=html;
	file.bodyVersion=version(html);
	data.bytes=Buffer.byteLength(html)+files_of(html).reduce((sum,f)=>sum+(sizes.get(f)||0),0);
	// Excerpts are cut from this article before reader-side embeds expand.
	// Adding a file anywhere else in the vault must not move these URLs.
	if(lazy.size) data.previewKey=file.bodyVersion;
	build_previews(data,html,lazy,(slot,pack)=>json("previews/"+data.previewKey+"-"+slot,pack));
	return search;
}

// A pack saves round trips on a first download. Each article is still saved
// separately. A partially present pack is never fetched for a small update.
function publish_notes()
{
	for(const n of notes)
	{
		const file=files.get(n.p);
		// A snapshot expands exactly one level of embedded notes, not links.
		n.version=file.embeds?version([file.bodyVersion,...[...file.embeds].map(f=>f.bodyVersion)].join(":")):file.bodyVersion;
		const body=file.html+"<!--"+n.version+"-->";
		write("notes/"+n.version+".html",body);
		// Previous readers and the published numeric inventory use this URL.
		write("notes/"+n.id+".html",body);
	}
	const packs=[];
	const {courses}=reading_list(notes.map(n=>({...n})));
	for(const pair of courses.values())
	{
		let rows=[],bytes=0;
		function flush()
		{
			if(rows.length>1)
			{
				const data=JSON.stringify(rows.map(n=>[n.version,files.get(n.p).html]));
				const name="packs/"+version(data)+".json";
				write(name,data);
				packs.push([name,rows.map(n=>n.id)]);
			}
			rows=[];bytes=0;
		}
		for(const n of [...pair[0].sections.values()].flat())
		{
			if(files.get(n.p).embeds) continue;
			if(rows.length>=24 || bytes+n.bytes>512*1024) flush();
			rows.push(n);bytes+=n.bytes;
		}
		flush();
	}
	return packs;
}

function layout(subset)
{
	const points=subset.map(({id})=>({id}));
	const selected=new Set(points.map(pt=>pt.id));
	const links=subset.flatMap(n=>n.links.filter(i=>selected.has(i)&&(i>n.id||!notes[i].links.includes(n.id))).map(i=>({source:n.id,target:i})));
	const sim=forceSimulation(points).stop()
		.force("links",forceLink(links).id(p=>p.id).distance(24))
		.force("charge",forceManyBody().strength(-35))
		.force("collision",forceCollide(6))
		.force("x",forceX(0).strength(0.016))
		.force("y",forceY(0).strength(0.027));
	sim.tick(230);
	return points.map(n=>[n.id,Math.round(n.x),Math.round(n.y)]);
}

fs.mkdirSync(output+"notes",{recursive:true});
fs.mkdirSync(output+"previews",{recursive:true});
fs.mkdirSync(output+"packs",{recursive:true});
fs.mkdirSync(output+"rows",{recursive:true});
read_tree();
await MathJax.init({
	loader:{require:createRequire(import.meta.url),load:["input/tex","output/chtml","ui/safe"]},
	tex:{maxBuffer:65536},startup:{typeset:false}
});
const search=[];
for(const n of notes) search.push(await render_note(files.get(n.p)));
for(const n of notes) for(const id of n.out) notes[id].in.push(n.id);
const styles=MathJax.startup.adaptor.textContent(MathJax.chtmlStylesheet()).replaceAll("@mathjax/mathjax-newcm-font/","./mathjax-newcm/");
write("formulas.css",styles);
console.log({equations:equations.size});
const knowledge=notes.filter(n=>n.kind);
const membership=new Set(knowledge.map(n=>n.id));
const edge_count=knowledge.reduce((num,n)=>num+n.links.filter(i=>membership.has(i)).length,0);
console.log({rev,notes:notes.length,structured:knowledge.length,edge_count,missing:missing.size});
if(missing.size) console.warn([...missing].slice(0,10));
const unmatched=anchors.filter(([,dest,part])=>!dest.anchors.has(escape(anchor_key(part)).toLowerCase()));
console.log({anchor_links:anchors.length,unmatched:unmatched.length});
for(const [src,dest,part] of unmatched.slice(0,6)) console.warn(src.p+" -> "+dest.p+"#"+part);
if(!knowledge.length||!edge_count) throw Error("Empty knowledge graph");
const packs=publish_notes();
const rows=search.map(row=>
{
	const raw=JSON.stringify(row),key=version(raw);
	write("rows/"+key+".json",raw);
	return key;
});
const indexes={};
for(const [name,data] of Object.entries({search,bookmarks:{bookmarks,math:bookmark_math},graph:{core:layout(knowledge),all:layout(notes),uses}}))
{
	// Graph rows now carry their version. Keep them distinct from previously
	// saved untagged graphs, even when all the coordinates are unchanged.
	const key=(name==="graph"?"g2-":"")+version(JSON.stringify(data));
	indexes[name+".json"]=key;
	if(name==="bookmarks") data.rev=rev;
	if(name!=="search") data.version=key;
	json(name,data);
}
json("library",{rev,notes,indexes});
json("edition",{rev});
// A saved reader must load exactly the modules and indexes of its release.
// Derive preload, import and worker URLs from the same list of assets.
const modules=["app","reader-data","peek","preview","recent","favorites","graph","atlas","routes","paths","common","reading","usage","search","offline","downloads"];
const scripts=modules.map(name=>name+".js");
const code=version(scripts.map(f=>fs.readFileSync(f,"utf8")).join("\0"));
const keys={...indexes,"style.css":version(fs.readFileSync("style.css")),"formulas.css":version(styles),"library.json":rev};
const asset_url=file=>file+"?v="+(keys[file]||code);
const shell=[...scripts,...Object.keys(keys)].map(asset_url);
for(const file of ["index.html",...scripts])
{
	const src=fs.readFileSync(file,"utf8").replace(/([\w-]+\.(?:json|css))\?v=__REV__/g,(_,name)=>asset_url(name))
		.replace(/"\.\/([\w-]+)\.js"/g,(match,name)=>modules.includes(name)?'"./'+asset_url(name+".js")+'"':match);
	write(file,src);
}
for(const asset of ["style.css","logo.svg","site.webmanifest","sw.js"])
	fs.copyFileSync(asset,output+asset);
const fonts=Array.from(styles.matchAll(/url\("(\.\/mathjax-newcm\/[^"]+)"\)/g),m=>m[1]);
json("offline",{rev,packs,rows,assets:[...shell,...new Set(fonts),"logo.svg?v=2","site.webmanifest",...fs.readdirSync("icons").map(name=>"icons/"+name)]});
fs.cpSync("icons",output+"icons",{recursive:true});
for(const file of ["tex-chtml.js","input","output","a11y","ui","sre"])
	fs.cpSync("node_modules/mathjax/"+file,output+"mathjax/"+file,{recursive:true});
fs.cpSync("node_modules/@mathjax/mathjax-newcm-font/chtml",output+"mathjax-newcm/chtml",{recursive:true});
fs.copyFileSync("node_modules/mermaid/dist/mermaid.min.js",output+"mermaid.min.js");
for(const name of ["mathjax","mermaid","@mathjax/mathjax-newcm-font"])
{
	const file=fs.readdirSync("node_modules/"+name).find(f=>/^license/i.test(f));
	if(file) fs.copyFileSync("node_modules/"+name+"/"+file,output+name.split("/").at(-1)+"-license.txt");
}
write(".nojekyll","");
