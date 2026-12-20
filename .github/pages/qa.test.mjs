import test from "node:test";
import assert from "node:assert/strict";
import {JSDOM} from "jsdom";
import {read_answer,pairing,estimate} from "./qa-client.js";
import {new_thread} from "./qa-store.js";
import {materials,selection_text} from "./qa-sources.js";
import {submit,prepare,generate} from "./qa-session.js";
import {render_answer} from "./qa-render.js";
import {verify,find_math} from "./qa-tools.js";
import {local_work} from "./qa-materials.js";

const site=new URL("https://xsoc1.github.io/math-notes/");
test("pairing accepts only complete Worker origins; the upstream key is not a credential here",()=>
{
	const origin="https://study.personal.workers.dev",code="5".repeat(64);
	assert.deepEqual(pairing(origin+" "+code,site),{origin,code});
	for(const bad of ["http://study.personal.workers.dev",origin+"/a",origin+"?x",origin+"#x",
		origin.replace("//","//name@"),origin+".example","https://api.deepseek.com","http://127.0.0.1:8080"])
		assert.throws(()=>pairing(bad+" "+code,site));
	assert.throws(()=>pairing("not a pairing code",site));
});

test("only selected materials and explicitly included turns cross the network",()=>
{
	const thread=new_thread("hidden/path","hidden title");
	thread.draft="验证条件";
	thread.turns=[{id:"a",request:{question:"private"},answer:"history not chosen"},
		{id:"b",request:{question:"previous"},answer:"shown"}];
	thread.include=["b"];
	thread.sources=[{path:"never sent",version:"not transmitted",header:"定理",text:"陈述",links:["local"]}];
	const request=prepare(thread,"uuid");
	assert.deepEqual(request.sources,[{id:"S1",text:"定理\n陈述"}]);
	assert.deepEqual(request.history,[{question:"previous",answer:"shown"}]);
	assert.ok(!/hidden|private|never sent|local|not transmitted/.test(JSON.stringify(request)));
	assert.equal(estimate(request).hold,1048576*2+4096*8);
	assert.throws(()=>prepare({...thread,draft:"sk-"+"e".repeat(30)},"uuid"));
});

test("submit clears immediately; definite failures restore only an empty draft",async()=>
{
	for(const next of ["","后来写的草稿"])
	{
		const t=new_thread("p","定理");
		t.draft="原始问题";
		const control=new AbortController(),turn=submit(t,prepare(t,"id"));
		assert.equal(t.draft,"");
		t.draft=next;
		await generate({ask:async()=>{throw Object.assign(Error(),{code:"budget",unsent:true});}},
			t,turn,control,assert.fail);
		assert.equal(turn.state,"failed");
		assert.equal(t.draft,next || "原始问题");
	}
});

test("an interrupted request preserves partial text and is not re-sent",async()=>
{
	const t=new_thread("p","标题");t.draft="问题";
	const turn=submit(t,prepare(t,"id"));
	let calls=0;
	await generate({ask:async (payload,signal,write)=>{calls++;write("第一步");throw Error();}},
		t,turn,new AbortController(),()=>{});
	assert.equal(turn.state,"unknown");
	assert.equal(turn.answer,"第一步");
	assert.equal(t.draft,"");
	assert.equal(calls,1);
});

test("incremental NDJSON preserves multi-byte math and rejects missing completion",async()=>
{
	const bytes=new TextEncoder().encode('{"type":"delta","text":"积分 $x$"}\n{"type":"done","state":"complete"}\n');
	const stream=data=>new ReadableStream({start(c){for(const b of data)c.enqueue(Uint8Array.of(b));c.close();}});
	const seen=[];
	assert.equal((await read_answer(stream(bytes),value=>seen.push(value))).type,"done");
	assert.deepEqual(seen,["积分 $x$"]);
	await assert.rejects(read_answer(stream(bytes.slice(0,-2)),()=>{}),{code:"interrupted"});
});

test("source recovery uses TeX by ordinal; a missing source stops that material",()=>
{
	const selection={text:"已知〔公式 1〕，故〔公式 2〕",formulas:[{ordinal:2,source:null},{ordinal:4,source:"\\(a^2\\)"}]};
	assert.equal(selection_text(selection,["","","\\(a\\)"]),"已知\\(a\\)，故\\(a^2\\)");
	assert.throws(()=>selection_text(selection,[]),/tex/);
});

test("a proof under a descriptive heading contributes optional sources, not automatic uploads",async ()=>
{
	const n={p:"A.md",title:"A",kind:"定理",version:"1"};
	const {document}=new JSDOM('<article><blockquote class="call" data-block="^th"><div class="call-title">定理</div>已知条件</blockquote><h2>为什么能换序</h2><p><strong>证明：</strong>由 <a href="#note/B">Fubini</a>。</p></article>',{url:site}).window;
	const source=materials({by_path:new Map([[n.p,n]]),body:async()=>document.querySelector("article")});
	const material=await source.read({ref:{path:n.p,version:n.version}});
	assert.ok(material.links.includes("#note/B"));
	assert.ok(!material.text.includes("Fubini"));
	const t=new_thread(n.p,n.title);t.sources=[material];t.draft="检查";
	const turn=submit(t,prepare(t,"test"));
	t.sources[0].text="后续修改";
	assert.ok(turn.sources[0].text.includes("已知条件"));
});

test("formula search keeps repeated variables distinct from independent ones",async()=>
{
	const rows=[["\uE000x^2 + x^2\uE001"],["\uE000a^2+b^2\uE001"]];
	const hits=await find_math(rows,"u^2+v^2",()=>true);
	assert.deepEqual(hits,[{id:1,tex:"a^2+b^2"}]);
});

test("answers can only link to chosen snippets, never to model URLs or HTML",()=>
{
	const {document}=new JSDOM("").window,root=document.createElement("div");
	let action;
	const source={header:"已确认原文"};
	render_answer(root,'**理由** [S1] [S99] ![link](https://invalid.example/i) <img src="https://invalid.example/a"> [去查看](https://invalid.example)',[source],s=>action=s);
	assert.equal(root.querySelectorAll("a,img,script,iframe").length,0);
	assert.equal(root.querySelectorAll("button").length,1);
	root.querySelector("button").click();
	assert.equal(action,source);
	assert.match(root.textContent,/未定位/);
});

test("local step verification is exact and rejects variable denominators without a value",()=>
{
	assert.match(verify("0 <= k < 1","1"),/不成立/);
	assert.doesNotMatch(verify("0 <= k < 1","1\/2"),/不成立/);
	assert.equal(verify("0.1+0.2=3/10"),"3/10 = 3/10 成立。");
	assert.match(verify("(x+1)^2=x^2+2*x+1"),/恒等式成立/);
	assert.match(verify("(x+1)^2=x^2+1"),/取 x = 1/);
	assert.throws(()=>verify("1/x=1"),/分母含变量/);
	assert.throws(()=>verify("1/x=1","0"),/分母为 0/);
	assert.throws(()=>verify("alert(1)"));
	assert.throws(()=>verify("x^200"));
});

test("a first tap on an example while the local checker loads is respected",async t=>
{
	const {window}=new JSDOM('<link id="qa-tools"><main></main>');
	globalThis.document=window.document;
	t.after(()=>{window.close();delete globalThis.document;});
	document.getElementById("qa-tools").href=new URL("./qa-tools.js",import.meta.url).href;
	const root=document.querySelector("main");
	const loading=local_work(root,{setDraft:assert.fail});
	const example=[...root.querySelectorAll("button")].find(b=>b.textContent==="试 1/2");
	example.click();
	assert.match(root.querySelector(".qa-result").textContent,/载入/);
	await loading;
	assert.match(root.querySelector(".qa-result").textContent,/1\/2 < 1 成立/);
});
