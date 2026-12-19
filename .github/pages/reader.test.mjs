import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import {runInNewContext} from "node:vm";
import {JSDOM} from "jsdom";
import {index_note} from "./citations.mjs";
import {normalize,note_url} from "./common.js";
import {ranked,search_row,snippet,locate_titles} from "./search.js";
import {backup,merge_favorites,render_title} from "./favorites.js";
import {target} from "./preview.js";
import {uses,cited_path} from "./usage.js";
import {nearest_wire} from "./graph.js";

const note=(id,title)=>({id,title,p:title+".md",kind:"定理",out:[],tags:"",aliases:""});

test("the same alternate terms find the intended statement in search and on the graph",()=>
{
	for(const [q,title] of [
		["条件期望","条件数学期望"],["柯西不等式","Cauchy–Schwarz不等式"],
		["Cauchy Schwarz","Cauchy–Schwarz不等式"],["贝尔纲定理","Baire 纲定理"],
		["一致有界原理","共鸣定理"],["支配收敛定理","控制收敛定理"]
	])
	{
		const notes=[note(0,q+"的应用"),note(1,title)];
		const select=rows=>ranked(notes,normalize(q).split(" "),rows)[0].n;
		assert.equal(select(),notes[1]);
		assert.equal(select(notes.map(()=>search_row([q,"",""]))),notes[1]);
		assert.equal(locate_titles(notes.map(n=>({n})),q)[0].n,notes[1]);
	}
});

test("a return box ranks below a proof and a statement; snippets use labels, never source markup",()=>
{
	const q="开映射定理",html='<p>由 <strong>Banach</strong> 空间上的<a href="#note/x">'+q+'</a>，<span class="formula">\\(\\frac{a}{b}\\)</span> 有界。</p>';
	const rows=['<blockquote><div class="call-title">使用处</div>'+html+'</blockquote>',html,
		'<blockquote class="call"><div class="call-title">定理</div>'+html+'</blockquote>'];
	const notes=rows.map((_,i)=>note(i,"命题"+i));
	const full=rows.map((s,i)=>search_row(index_note(s,notes[i]).search));
	const hits=ranked(notes,[q],full);
	assert.deepEqual(hits.map(x=>x.n.id),[2,1,0]);
	assert.equal(snippet(full[1][1],q),"由 Banach 空间上的开映射定理，… 有界。");
	assert.equal(ranked(notes,["\\frac"],full).length,3);
});

test("links on a graph edge locate the citing paragraph in either traversal direction",()=>
{
	const a=note(0,"连通空间"),b=note(1,"强极值原理");
	b.out.push(0);
	const link='<a href="'+note_url(a.p,"^connected")+'">开闭集判据</a>';
	const root=new JSDOM("").window.document.createElement("article");
	for(const anchor of ["",' data-block="^use-connected"'])
	{
		root.innerHTML='<blockquote class="call"><div class="call-title">在哪里用到</div>'+link+'</blockquote>'+
			'<p'+anchor+'>根据'+link+'，它就是全域。</p>';
		b.uses={0:index_note(root.innerHTML,b).refs.get(note_url(a.p))};
		const ref=uses(a,b,"out")[0];
		assert.equal(ref.hash,uses(b,a,"in")[0].hash);
		assert.equal(ref.from,b);
		const params=new URLSearchParams(ref.hash.split("?")[1]);
		assert.equal(cited_path(ref.hash),a.p);
		assert.equal(target(root,params.get("at")),root.lastElementChild);
	}
	a.out=[1];
	assert.deepEqual(uses(a,b,"both").map(x=>x.from),[b,a]);
	assert.equal(uses(a,note(3,"同名"),"both").length,0);
});

test("crossing wires and extensions of segments are not citations",()=>
{
	const pt=(sx,sy)=>({sx,sy}),x=[pt(-40,0),pt(40,0)],y=[pt(0,-40),pt(0,40)];
	assert.equal(nearest_wire([x,y],0,0,5),null);
	assert.equal(nearest_wire([x,y],-26,1,5),x);
	assert.equal(nearest_wire([x,y],3,25,5),y);
	assert.equal(nearest_wire([x,y],42,0,5),null);
	assert.equal(nearest_wire([[x[0],x[0]]],-40,0,5),null);
});

test("favorites round-trip by path and anchor; neither unknown titles nor duplicates overwrite local data",()=>
{
	const n=note(0,"共鸣定理"),p=n.p,whole={p,at:"",text:n.title},at="^statement";
	const piece={p,at,text:"定理 2.3.15",primary:true};
	const merge=(data,prior=[])=>merge_favorites(data,prior,new Map([[p,n]]),{0:[[at,piece.text,true]]},x=>x.title);
	const data=JSON.parse(backup([whole,piece]));
	assert.deepEqual(merge(data).merged,[whole,piece]);
	const old=[whole];
	data.items.push({...piece,text:"<img>"},{...piece,at:"^old"},{...whole,p:"已移动.md"});
	data.items[1].text="untrusted";
	assert.deepEqual(merge(data,old),{merged:[whole,piece],count:1,missing:2,repeated:2});
	assert.deepEqual(old,[whole]);
	assert.throws(()=>merge({...data,version:2}));
	assert.throws(()=>merge({...data,items:[whole,{at}]}));
});

test("offline favorite labels use complete pre-rendered math and leave all other text literal",()=>
{
	const node=new JSDOM("").window.document.createElement("b");
	const h="\\(\\mathfrak h\\)",r="\\(\\mathfrak r\\)";
	const text="<img> "+h+" 和 "+r+"，再用 "+h;
	const math={[h]:"<mjx-container>h</mjx-container>"};
	node.textContent=text;
	assert.equal(render_title(node,math),false);
	assert.equal(node.textContent,text);
	math[r]="<mjx-container>r</mjx-container>";
	assert.equal(render_title(node,math),true);
	assert.equal(node.querySelector("img"),null);
	assert.equal(node.querySelectorAll("mjx-container").length,3);
	assert.equal(node.textContent,"<img> h 和 r，再用 h");
});

test("cold offline deep links use the scoped shell, not the path of the previously saved note",async ()=>
{
	const scope="https://example.test/math-notes/",handlers={};
	const self={registration:{scope},navigator:{onLine:true},addEventListener(name,run){handlers[name]=run;}};
	const caches={async match(url,options)
	{
		assert.equal(options.cacheName,"math-notes:"+scope+"pages");
		assert.equal(url,scope+"index.html");
		return "offline shell";
	}};
	// During a release the browser can have an older, still fresh HTML response
	// for the root than the reader the user just saved from a different URL.
	let online=false;
	const stale={ok:true},latest={ok:true};
	const fetch=async (request,options)=>
	{
		if(options?.cache!=="no-cache") return stale;
		if(online) return latest;
		throw Error("disconnected");
	};
	runInNewContext(readFileSync(new URL("./sw.js",import.meta.url),"utf8"),{self,caches,fetch});
	function open(url)
	{
		let result;
		handlers.fetch({request:{url,method:"GET",mode:"navigate"},respondWith(value){result=value;}});
		return result;
	}
	for(const path of ["","#home","#note/analysis/result?at=%5Edefinition","index.html#graph","?v=1#course/A"])
		assert.equal(await open(scope+path),"offline shell");
	online=true;
	assert.equal(await open(scope),latest);
	self.navigator.onLine=false;
	assert.equal(await open(scope),"offline shell");
	assert.equal(open(scope+"media/book.pdf"),undefined);
	assert.equal(open("https://example.test/other/"),undefined);
});
