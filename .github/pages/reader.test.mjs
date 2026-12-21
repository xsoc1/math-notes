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
import {reader_data} from "./reader-data.js";
import {paginate,sections,block_at,heading_index} from "./lecture.js";
import {location_of,passage} from "./reading-context.js";

const note=(id,title)=>({id,title,p:title+".md",kind:"定理",out:[],tags:"",aliases:""});

test("a study tool receives only its explicit range, with a stable source and whole formula references",()=>
{
	const {document}=new JSDOM('<article><p>private</p><p data-block="^limit">若 <span class="formula" data-source="x">glyph</span>，则 <span class="formula">y</span>。</p></article><aside>other pane</aside>').window;
	const root=document.querySelector("article"),r=document.createRange();
	const formulas=root.querySelectorAll(".formula");
	r.setStart(formulas[0].firstChild,2);
	r.setEnd(formulas[1].firstChild,1);
	const selected=passage(root,r);
	assert.equal(selected.text,"〔公式 1〕，则 〔公式 2〕");
	assert.equal(selected.at,"^limit");
	assert.deepEqual(selected.formulas.map(f=>[f.ordinal,f.source]),[[0,"x"],[1,null]]);
	const source=location_of({p:"课/例.md",version:"v2"},"a",selected.at);
	assert.equal(source.href,note_url("课/例.md","^limit"));
	assert.equal(source.version,"v2");
	r.setEndAfter(document.querySelector("aside"));
	assert.equal(passage(root,r),null);
});

test("lecture layout preserves flat history indexes and does not measure skipped headings",()=>
{
	const {document}=new JSDOM("").window;
	const article=document.createElement("article");
	for(let i=1;i<=45;i++)
		article.insertAdjacentHTML("beforeend",'<h2 data-heading="s'+i+'">Section '+i+'</h2><p><span data-eq="a:'+i+'">x</span></p>');
	const original=[...article.children];
	paginate(article);
	const parts=sections(article);
	assert.equal(parts.length,45);
	assert.ok(original.every((node,i)=>node===block_at(article,i)));
	assert.equal(target(article,"s25"),original[48]);
	for(const [i,part] of parts.entries())
	{
		part.getBoundingClientRect=()=>({top:100*i,bottom:100*(i+1)});
		part.firstChild.getBoundingClientRect=()=>
		{
			assert.equal(i,24);
			return {top:100*i+20};
		};
	}
	assert.equal(heading_index([...article.querySelectorAll("h2")],2450),24);
});

test("inserting a note does not invalidate either a body URL or an excerpt URL",async ()=>
{
	const a={id:0,p:"定义.md",version:"A"},b={id:1,p:"讲义.md",version:"B",previewKey:"excerpt"};
	const added={id:0,p:"新增.md",version:"X"};
	const current={rev:"new",notes:[added,{...a,id:1},{...b,id:2}]};
	const calls=[],announcements=[];
	const files=reader_data({rev:"old",notes:[a,b]},async url=>
	{
		calls.push(url);
		if(url==="edition.json") return Response.json({rev:current.rev});
		if(url==="library.json") return Response.json(current);
		if(url==="previews/excerpt-4.json") return Response.json({theorem:"定理"});
		if(url==="notes/A.html") return new Response("定义<!--A-->");
		if(url==="notes/B.html") return new Response("讲义<!--B-->");
		return new Response(null,{status:404});
	},added=>announcements.push(added.length));
	const [body,pack]=await Promise.all([files.body(a),files.pack(b,4)]);
	assert.equal(body.html,"定义");
	assert.equal(pack.theorem,"定理");
	assert.equal((await files.body(b)).html,"讲义");
	assert.deepEqual(calls,["notes/A.html","previews/excerpt-4.json","notes/B.html"]);
	await Promise.all([files.check(),files.check()]);
	assert.deepEqual(announcements,[1]);
	assert.equal(files.published(added.p),"new");
	assert.equal(files.published("不存在.md"),undefined);
	assert.deepEqual([a.id,b.id],[0,1]);
});

test("a graph loads during a foreground check, but cannot use the previous edition's IDs",async ()=>
{
	const first={rev:"old",notes:[{p:"A",id:0}],indexes:{"graph.json":"a"}};
	const next={rev:"new",notes:[{p:"B",id:0}],indexes:{"graph.json":"b"}};
	const {promise,resolve}=Promise.withResolvers();
	const calls=[];
	const files=reader_data(first,async url=>
	{
		calls.push(url);
		if(url==="edition.json") return promise;
		if(url==="library.json") return Response.json(next);
		return Response.json({version:url.split("=")[1]});
	});
	const check=files.check(),graph=files.index("graph.json");
	assert.deepEqual(calls,["edition.json","graph.json?v=a"]);
	resolve(Response.json({rev:"new"}));
	await check;
	assert.equal((await graph).version,"b");
});

test("an addition and a deletion with the same count do not shift full-text search hits",async ()=>
{
	const initial={rev:"a",notes:[{p:"A",id:0},{p:"B",id:1}],indexes:{"search.json":"before"}};
	const newer={rev:"b",notes:[{p:"B",id:0},{p:"C",id:1}],indexes:{"search.json":"after"}};
	const pages={"edition.json":{rev:"b"},"library.json":newer,"search.json?v=after":[["B"],["C"]]};
	const events=[];
	let active=initial;
	const files=reader_data(initial,async url=>Response.json(pages[url]),(added,lib)=>{
		events.push(added.length);
		active=lib;
	});
	const [,rows]=await Promise.all([files.check(),files.index("search.json")]);
	assert.deepEqual(events,[1]);
	assert.deepEqual(active.notes.map(n=>[n.p,rows[n.id][0]]),[["B","B"],["C","C"]]);
});

test("only the requested path's verified edition is readable after an update",async ()=>
{
	const n={id:0,p:"正文.md",version:"v1"},lib={rev:"old",notes:[n]};
	for(const [edition,body] of [[[],"已删除"],[[{...n,version:"v2"}],"新版<!--wrong-->"]])
	{
		const files=reader_data(lib,async url=>url==="library.json"?Response.json({rev:"new",notes:edition}):new Response(body));
		await assert.rejects(files.body(n),/changed/);
	}
	const calls=[];
	const files=reader_data(lib,async url=>
	{
		calls.push(url);
		if(url==="library.json") return Response.json({rev:"new",notes:[{...n,id:1,version:"v2"}]});
		if(url==="notes/v1.html") return new Response(null,{status:404});
		return new Response("新版<!--v2-->");
	});
	assert.deepEqual(await files.body(n),{html:"新版",version:"v2"});
	assert.equal(n.version,"v1");
	assert.deepEqual(calls,["notes/v1.html","library.json","notes/v2.html"]);
});

test("a fresh reader needs no extra request; transient errors are not interpreted as an index change",async ()=>
{
	const n={id:0,p:"例.md",version:"v1"};
	const calls=[];
	const files=reader_data({rev:"r",notes:[n]},async url=>{
		calls.push(url);
		return calls.length===1?new Response("例<!--v1-->"):new Response(null,{status:503});
	});
	assert.equal((await files.body(n)).html,"例");
	await assert.rejects(files.body(n),/503/);
	assert.deepEqual(calls,["notes/v1.html","notes/v1.html"]);
});

test("late graph, search and bookmark indexes keep the tab's path identities, including ID zero",async ()=>
{
	const a={id:0,p:"A"},b={id:1,p:"B"},other={id:2,p:"C"};
	const lib={notes:[a,b,other],rev:"base",indexes:{"graph.json":"1","bookmarks.json":"2","search.json":"3"}};
	const fresh={notes:[{id:0,p:"new"},{id:1,p:"A"},{id:2,p:"B"},{id:3,p:"other"}],rev:"next",
		indexes:{"graph.json":"g","bookmarks.json":"b","search.json":"s"}};
	const rows=[[0,0,0],[1,2,3],[2,4,5],[3,1,1]];
	const pages={
		"library.json":fresh,
		"graph.json":{version:"g",core:rows,all:rows,uses:{1:{0:"skip",2:"proof"},3:{2:"skip"}}},
		"bookmarks.json":{version:"b",bookmarks:{0:["other"],2:["theorem"]}},
		"search.json":[["new"],["first"],["second"],["other"]]
	};
	let reads=0,active=lib;
	const files=reader_data(lib,async url=>
	{
		if(url==="library.json") reads++;
		return Response.json(pages[url.split("?")[0]]);
	},(_,next)=>{active=next;});
	const graph=await files.index("graph.json");
	const path=id=>active.notes[id].p;
	assert.deepEqual(graph.core.map(([id,x,y])=>[path(id),x,y]),[["new",0,0],["A",2,3],["B",4,5],["other",1,1]]);
	const aID=active.notes.find(n=>n.p==="A").id,bID=active.notes.find(n=>n.p==="B").id;
	assert.equal(graph.uses[aID][bID],"proof");
	const saved=(await files.index("bookmarks.json")).bookmarks;
	assert.deepEqual(saved[bID],["theorem"]);
	assert.deepEqual(saved[0],["other"]);
	const data=await files.index("search.json");
	assert.deepEqual(data.map((row,i)=>[path(i),row[0]]),[["new","new"],["A","first"],["B","second"],["other","other"]]);
	assert.equal(reads,1);
});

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

test("an unanchored proof occurrence wins over an earlier mention of the same note",()=>
{
	const a=note(0,"定义"),b=note(1,"命题"),href=note_url(a.p);
	const link='<a href="'+href+'">同一目标</a>';
	const root=new JSDOM("").window.document.createElement("article");
	root.innerHTML='<p>先介绍'+link+'</p><blockquote><div class="call-title">使用处</div>'+link+
		'</blockquote><p><strong>推导：</strong>用'+link+'得结论</p><h2>例题</h2><p>'+link+'</p>';
	b.out=[0];
	b.uses={0:index_note(root.innerHTML,b).proof.get(href)};
	const hash=uses(b,a,"in")[0].hash;
	assert.equal(cited_path(hash),a.p);
	assert.equal(target(root,new URLSearchParams(hash.split("?")[1]).get("at")),root.children[2]);
	assert.equal(target(root,"引用:"+a.p),root.firstElementChild);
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
