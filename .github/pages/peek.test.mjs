import assert from "node:assert/strict";
import test from "node:test";
import {readFileSync} from "node:fs";
import {setImmediate} from "node:timers/promises";
import {JSDOM} from "jsdom";
import {favorites} from "./favorites.js";
import {link_previews,pointer_intent,preview_margin} from "./peek.js";

const mouse=x=>({clientX:x,clientY:20,pointerType:"mouse",buttons:0});

test("a late formula cannot change the docked title, excerpt or bookmark after switching nodes",async t=>
{
	const {window}=new JSDOM(readFileSync(new URL("index.html",import.meta.url),"utf8"),{url:"https://example.test/"});
	const {document,MutationObserver}=window;
	const globals={window,document,MutationObserver,matchMedia:()=>({matches:false}),
		addEventListener:window.addEventListener.bind(window)};
	for(const [key,value] of Object.entries(globals))
	{
		const before=Object.getOwnPropertyDescriptor(globalThis,key);
		Object.defineProperty(globalThis,key,{value,configurable:true});
		t.after(()=>before?Object.defineProperty(globalThis,key,before):delete globalThis[key]);
	}
	t.after(()=>window.close());
	document.fonts={ready:Promise.resolve()};
	const el=id=>document.getElementById(id);
	el("graph").hidden=false;
	const notes=["a","b","c"].map(p=>({p,title:p,course:"拓扑"}));
	const by_path=new Map(notes.map(n=>[n.p,n]));
	const bookmarks=favorites({by_path});
	const batch=Promise.withResolvers();
	const previews=link_previews({
		linked_note:hash=>by_path.get(hash),bookmarks,pretty:x=>x,prepare_preview:async()=>null,
		preview_content:async n=>
		{
			const part=document.createDocumentFragment(),field=document.createElement("span");
			field.textContent=n.p;
			if(n.p==="b") field.dataset.eq="slow:0";
			part.append(field);
			return {part,entries:[],selected:{at:"^"+n.p,text:"定义 "+n.p}};
		},
		async fill_math(fields)
		{
			assert(fields[0].isConnected);
			await batch.promise;
			fields[0].textContent="late";
		}
	});
	previews.attach({caption:n=>n.course,show(){},clear(){}});
	const card=el("peek"),source=el("star-map");
	function check(key)
	{
		assert.equal(card.parentElement,el("rail-slot"));
		assert.equal(card.hidden,false);
		assert.equal(el("peek-title").textContent,key);
		assert.equal(el("peek-body").textContent,key);
		assert.equal(el("peek-save").title,"收藏：定义 "+key);
	}
	previews.inspect(source,"a");await setImmediate();check("a");
	previews.inspect(source,"b");await setImmediate();check("a");
	assert(document.querySelector(".peek-stage"));
	previews.inspect(source,"c");await setImmediate();check("c");
	batch.resolve();await setImmediate();check("c");
	assert.equal(document.querySelector(".peek-stage"),null);
});

test("a reading preview leaves the line and the next stretch of the pointer's route open",()=>
{
	const field={left:16,top:110,right:1184,bottom:720};
	const source={left:585,right:615,top:348,bottom:372};
	const place=(dx,keep=[])=>preview_margin(field,360,390,{x:600,y:360,heading:{x:dx,y:0}},source,keep);
	assert.equal(place(1).left,16);
	assert.equal(place(-1).right,1184);
	const branch={left:85,right:610,top:252,bottom:512,width:525,height:260};
	assert.equal(place(0,[branch]).right,1184);
	const row={left:286,right:953,top:481,bottom:532,width:667,height:51};
	const note={left:301,right:404,top:490,bottom:522};
	const p={x:394,y:506,heading:{x:1,y:0}};
	assert(preview_margin(field,331,261,p,note,[row]).bottom<=row.top);
	const proof={left:302,right:899,top:468,bottom:514,width:597,height:46};
	const link={left:530,right:612,top:479,bottom:502};
	assert(preview_margin(field,371,261,{x:565,y:492},link,[proof]).bottom<=proof.top);
	const edge={left:40,right:86,top:195,bottom:240};
	assert.equal(preview_margin(field,360,390,{x:65,y:225},edge).right,1184);
	assert.equal(preview_margin(field,680,420,{x:600,y:360},source),undefined);
});

test("a slow sweep along one title is not a pause; small jitter is allowed",t=>
{
	t.mock.timers.enable({apis:["setTimeout"]});
	const shown=[],intent=pointer_intent(240,item=>shown.push(item));
	for(let x=0;x<=60;x+=2)
	{
		intent.move("link",mouse(x));
		t.mock.timers.tick(30);
	}
	assert.deepEqual(shown,[]);
	intent.move("link",mouse(63));
	t.mock.timers.tick(209);
	assert.deepEqual(shown,[]);
	t.mock.timers.tick(1);
	intent.move("link",mouse(74));
	t.mock.timers.tick(300);
	assert.deepEqual(shown,["link"]);
});

test("a graph highlight and its preview count from the same pause",t=>
{
	t.mock.timers.enable({apis:["setTimeout"]});
	const events=[];
	const highlight=pointer_intent(110,p=>events.push("path "+p));
	const preview=pointer_intent(240,p=>events.push("note "+p));
	function move(p)
	{
		highlight.move(p,mouse(50));
		preview.move(p,mouse(50));
	}
	move("a");
	t.mock.timers.tick(100);
	move("b");
	t.mock.timers.tick(109);
	assert.deepEqual(events,[]);
	t.mock.timers.tick(1);
	assert.deepEqual(events,["path b"]);
	t.mock.timers.tick(130);
	assert.deepEqual(events,["path b","note b"]);
});

test("leaving, dragging, touch and explicit cancellation discard the pending target",t=>
{
	t.mock.timers.enable({apis:["setTimeout"]});
	const shown=[],intent=pointer_intent(110,p=>shown.push(p));
	for(const cancel of [
		()=>intent.move(null,mouse(0)),
		()=>intent.move("a",{...mouse(0),buttons:1}),
		()=>intent.move("a",{...mouse(0),pointerType:"touch"}),
		intent.clear
	])
	{
		intent.move("a",mouse(0));
		t.mock.timers.tick(100);
		cancel();
		t.mock.timers.tick(200);
	}
	assert.deepEqual(shown,[]);
	intent.move("a",mouse(0));
	t.mock.timers.tick(110);
	assert.deepEqual(shown,["a"]);
});
