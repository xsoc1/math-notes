import assert from "node:assert/strict";
import test from "node:test";
import {readFileSync} from "node:fs";
import {setImmediate} from "node:timers/promises";
import {JSDOM} from "jsdom";
import {favorites} from "./favorites.js";
import {link_previews,pointer_intent} from "./peek.js";
import {reader_selection} from "./reader-selection.js";

const mouse=x=>({clientX:x,clientY:20,pointerType:"mouse",buttons:0});

function preview_page(t)
{
	const {window}=new JSDOM(readFileSync(new URL("index.html",import.meta.url),"utf8"),{url:"https://example.test/"});
	const {document,MutationObserver}=window;
	const globals={window,document,MutationObserver,innerWidth:1440,innerHeight:860,matchMedia:()=>({matches:true}),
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
	return {window,document,el};
}

test("a late formula cannot change the docked title, excerpt or bookmark after switching nodes",async t=>
{
	const {document,el}=preview_page(t);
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

test("reader previews stay by the hovered or held link in its own reading pane",async t=>
{
	const {window,document,el}=preview_page(t);
	t.mock.timers.enable({apis:["setTimeout"]});
	const card=el("peek"),note={p:"a",title:"积分",course:"分析"};
	const previews=link_previews({
		linked_note:()=>note,bookmarks:{preview(){}},pretty:x=>x,prepare_preview:async()=>null,
		preview_content:async()=>({part:document.createRange().createContextualFragment(note.title)})
	});
	const link=document.createElement("a");
	link.href="#note/a";
	const call=document.createElement("div");
	call.className="call";
	call.append(link);
	el("paper").replaceChildren(call);
	const box=(...args)=>new window.DOMRect(...args);
	el("scroll").getBoundingClientRect=()=>box(280,60,780,800);
	call.getBoundingClientRect=()=>box(330,80,680,430);
	link.getClientRects=()=>[box(710,126,210,24),box(344,162,90,24)];
	Object.defineProperty(card,"offsetWidth",{value:448});
	Object.defineProperty(card,"offsetHeight",{value:290});
	link.dispatchEvent(new window.MouseEvent("pointermove",{bubbles:true,clientX:377,clientY:176}));
	t.mock.timers.tick(240);
	await setImmediate();
	assert.equal(card.parentElement,el("peek-layer"));
	assert.equal(card.hidden,false);
	assert.equal(card.style.top,"195px");
	assert.equal(card.style.left,"322px");
	previews.dismiss();
	el("side").hidden=false;
	el("reference").append(link);
	el("side-scroll").getBoundingClientRect=()=>box(610,110,600,680);
	link.getClientRects=()=>[box(1110,738,60,24)];
	function touch(type)
	{
		const [rect]=link.getClientRects();
		const event=new window.MouseEvent(type,{bubbles:true,clientX:rect.left+20,clientY:rect.top+10});
		link.dispatchEvent(Object.assign(event,{pointerType:"touch",isPrimary:true,pointerId:1}));
	}
	touch("pointerdown");
	t.mock.timers.tick(100);
	touch("pointerup");
	t.mock.timers.tick(460);
	assert.equal(card.hidden,true);
	touch("pointerdown");
	t.mock.timers.tick(460);
	touch("pointerup");
	await setImmediate();
	assert.equal(card.hidden,false);
	assert.equal(card.style.bottom,"138px");
	assert.equal(card.style.left,"750px");
	assert(card.classList.contains("held"));
	previews.dismiss();
	el("side-scroll").getBoundingClientRect=()=>box(310,76,900,400);
	link.getClientRects=()=>[box(1110,415,60,24)];
	touch("pointerdown");
	t.mock.timers.tick(460);
	touch("pointerup");
	await setImmediate();
	assert.equal(card.style.left,"646px");
	assert.equal(card.style.top,"174px");
});

test("a touch selection crossing a link cancels its preview but not the next hold or tap",async t=>
{
	const {window,document,el}=preview_page(t);
	t.mock.timers.enable({apis:["setTimeout"]});
	const note={p:"A.md",title:"原文",course:"分析"},card=el("peek"),bar=el("reader-selection");
	const previews=link_previews({
		linked_note:()=>note,bookmarks:{preview(){}},pretty:x=>x,prepare_preview:async()=>null,
		preview_content:async()=>({part:document.createRange().createContextualFragment(note.title)})
	});
	reader_selection({context:assert.fail,add:assert.fail,notify:assert.fail});
	el("side").hidden=false;
	window.Range.prototype.getClientRects=()=>[new window.DOMRect(80,160,160,20)];
	for(const id of ["paper","reference"])
	{
		const part=el(id);
		part.innerHTML='<p>由<a href="#note/A">定义</a>得到</p>';
		const a=part.querySelector("a"),p=a.parentElement;
		part.closest("#scroll,#side-scroll").getBoundingClientRect=()=>new window.DOMRect(0,90,380,640);
		a.getClientRects=()=>[new window.DOMRect(100,160,40,20)];
		const touch=type=>a.dispatchEvent(Object.assign(new window.MouseEvent(type,{bubbles:true,clientX:120,clientY:170}),
			{pointerType:"touch",pointerId:3,isPrimary:true}));
		const tap=()=>a.dispatchEvent(new window.MouseEvent("click",{detail:1,cancelable:true,bubbles:true}));
		touch("pointerdown");
		t.mock.timers.tick(50);
		const r=document.createRange();
		r.selectNodeContents(p);
		document.getSelection().addRange(r);
		document.dispatchEvent(new window.Event("selectionchange"));
		t.mock.timers.tick(520);
		touch("pointerup");
		a.dispatchEvent(new window.MouseEvent("pointermove",{bubbles:true,clientX:121,clientY:170}));
		t.mock.timers.tick(250);
		await setImmediate();
		assert(!bar.hidden && a.classList.contains("reader-selected") && card.hidden);
		el("reader-clear").click();
		t.mock.timers.tick(0);
		assert(bar.hidden && !a.classList.contains("reader-selected"));
		touch("pointerdown");
		t.mock.timers.tick(460);
		touch("pointerup");
		await setImmediate();
		assert(card.classList.contains("held") && !card.hidden && bar.hidden);
		assert.equal(tap(),false);
		previews.dismiss();
		touch("pointerdown");
		touch("pointerup");
		assert.equal(tap(),true);
		t.mock.timers.tick(500);
		assert(card.hidden);
	}
});

test("following the reference outline preview stays in the comparison pane",async t=>
{
	const {document,el}=preview_page(t);
	const compare=t.mock.fn(),note={p:"a.md",title:"积分",course:"分析"};
	const previews=link_previews({
		linked_note:()=>note,bookmarks:{preview(){}},pretty:x=>x,prepare_preview:async()=>null,
		preview_content:async()=>({part:document.createDocumentFragment()}),compare_note:compare
	});
	el("desk").hidden=el("rail").hidden=false;
	el("rail").dataset.pane="reference";
	const row=document.createElement("a");
	row.href="#note/a?at=proof";
	el("toc").append(row);
	previews.inspect(row,row.hash);
	await setImmediate();
	assert.equal(el("peek").hidden,false);
	el("peek-open").click();
	assert.deepEqual(compare.mock.calls[0].arguments,[row.hash]);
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
