import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import {JSDOM} from "jsdom";
import {note_url} from "./common.js";
import {outline_entries,target} from "./preview.js";
import {reading_outlines} from "./reading-outline.js";

function open_reader(t)
{
	const {window}=new JSDOM(readFileSync(new URL("./index.html",import.meta.url),"utf8"),{url:"https://example.org/"});
	const {document}=window,el=id=>document.getElementById(id);
	let resize;
	class Observer{
		constructor(callback){resize=callback;}
		observe(){}
		unobserve(){}
	}
	const globals={document,ResizeObserver:Observer,
		requestAnimationFrame(fn)
		{
			const frame={};
			window.queueMicrotask(()=>{if(!frame.cancelled) fn();});
			return frame;
		},
		cancelAnimationFrame(frame){frame.cancelled=true;}
	};
	for(const [key,value] of Object.entries(globals))
	{
		const before=Object.getOwnPropertyDescriptor(globalThis,key);
		Object.defineProperty(globalThis,key,{value,configurable:true});
		t.after(()=>before?Object.defineProperty(globalThis,key,before):delete globalThis[key]);
	}
	t.after(()=>window.close());
	const dialog=el("contents");
	dialog.showModal=()=>dialog.open=true;
	dialog.close=()=>dialog.open=false;
	Object.defineProperty(el("reader"),"clientWidth",{value:900});
	const compare=t.mock.fn();
	const pin=t.mock.fn();
	const outlines=reading_outlines({compare,dismiss(){},changed(){},pin});
	function mount(id,title,html)
	{
		const article=el(id);
		article.innerHTML=html;
		for(const [i,h] of article.querySelectorAll("h2,h3").entries())
			h.getBoundingClientRect=()=>({top:i*120-el(id==="paper"?"scroll":"side-scroll").scrollTop});
		outlines.mount(article,{p:title+".md",title});
	}
	const fit=(width,height=700)=>resize([{target:el("reader"),contentRect:{width,height}}]);
	return {el,mount,compare,outlines,fit,dialog,pin};
}

test("two independent outlines keep the selected document across swaps, resizes and replacement",async t=>
{
	const {el,mount,compare,outlines,fit,dialog}=open_reader(t);
	mount("paper","甲",'<h2 data-heading="a">开头</h2><h2 data-heading="b">证明</h2>');
	mount("reference","乙",'<h2 data-heading="x"><a href="#x">定理</a><span class="formula">x</span><button>收藏</button></h2><h3 data-heading="y">例子</h3>');
	const rail=el("outline-switch"),toc=el("toc"),popup=el("contents-switch");
	assert.equal(rail.children[0].title,"左栏目录：甲");
	rail.children[1].click();
	assert.equal(outlines.reference,true);
	assert.equal(toc.querySelector(".here").textContent,"定理x");
	assert(toc.querySelector(".formula"));
	assert(!toc.querySelector("button,a a"));
	el("side-scroll").scrollTop=94;
	el("side-scroll").dispatchEvent(new document.defaultView.Event("scroll"));
	await Promise.resolve();
	assert.equal(toc.querySelector(".here").textContent,"例子");
	el("scroll").dispatchEvent(new document.defaultView.Event("scroll"));
	await Promise.resolve();
	assert.equal(toc.querySelector(".here").textContent,"例子");
	const row=toc.lastElementChild;
	el("swap-panes").click();
	assert(el("reader").classList.contains("swapped"));
	assert.equal(rail.children[0].getAttribute("aria-pressed"),"true");
	assert.equal(el("side-scroll").scrollTop,94);
	assert.equal(toc.lastElementChild,row);
	row.click();
	assert.deepEqual(compare.mock.calls[0].arguments,[note_url("乙.md","y")]);
	el("main-outline").click();
	assert(dialog.open);
	assert.equal(el("contents-list").firstElementChild.textContent,"开头");
	fit(620);
	assert.equal(popup.children[0].title,"上栏目录：乙");
	assert.equal(rail.children[1].title,"下栏目录：甲");
	popup.children[0].click();
	el("contents-list").lastElementChild.click();
	assert(!dialog.open);
	assert.deepEqual(compare.mock.calls[1].arguments,[note_url("乙.md","y")]);
	mount("reference","丙","<p>短文</p>");
	assert.equal(toc.querySelectorAll("a").length,0);
	assert.equal(rail.children[0].title,"上栏目录：丙");
	outlines.close();
	assert.equal(rail.hidden,true);
	assert(!el("reader").classList.contains("swapped"));
	assert.equal(toc.lastElementChild.getAttribute("href"),note_url("甲.md","b"));
});

test("a repeated answer heading opens its own section, including when both panes read the same note",t=>
{
	const {el,mount,compare}=open_reader(t);
	const html='<h2 data-heading="一">一</h2><h3 data-heading="答案">答案</h3>'+
		'<div class="preview"><h3 data-heading="答案">嵌入</h3></div>'+
		'<h2 data-heading="二">二</h2><h3 data-heading="答案">答案</h3>';
	mount("paper","作业",html);
	mount("reference","作业",html);
	el("outline-switch").children[1].click();
	const rows=el("toc").children;
	assert.equal(rows.length,4);
	assert.equal(rows[1].getAttribute("href"),note_url("作业.md","答案"));
	rows[3].click();
	const [hash]=compare.mock.calls[0].arguments;
	const at=new URLSearchParams(hash.split("?")[1]).get("at");
	for(const id of ["paper","reference"])
	{
		const root=el(id);
		assert.equal(target(root,at),root.lastElementChild);
		assert.equal(target(root,"答案"),root.children[1]);
	}
	assert.equal(outline_entries(el("paper"))[3].at,at);
});

test("the selected short section stays current when several targets fit on the last screen",t=>
{
	const {el,mount,outlines}=open_reader(t);
	const article=el("paper"),pane=el("scroll");
	pane.getBoundingClientRect=()=>({top:0,bottom:400});
	Object.defineProperties(pane,{clientHeight:{value:400},scrollHeight:{value:481}});
	pane.scrollTop=80.5;
	mount("paper","短文",'<h2 data-heading="a">一</h2><h2 data-heading="b">二</h2>'+
		'<h2 data-heading="c">三</h2><h2 data-heading="d">四</h2>');
	const current=()=>el("toc").querySelector("[aria-current]").textContent;
	outlines.locate(article,"d");
	assert.equal(current(),"四");
	outlines.locate(article,"c");
	assert.equal(current(),"三");
	mount("reference","对照",'<h2 data-heading="x">甲</h2>');
	el("outline-switch").lastElementChild.click();
	assert.equal(current(),"甲");
	el("outline-switch").firstElementChild.click();
	assert.equal(current(),"三");
	outlines.locate(article,null);
	assert.equal(current(),"二");
});

test("omitting fourth-level headings does not redirect a chapter to a book's table of contents",()=>
{
	const {document}=new JSDOM("").window;
	const article=document.createElement("article");
	article.innerHTML='<h4 data-heading="appendix">Appendix</h4>'+
		Array.from({length:30},(_,i)=>'<h2 data-heading="s'+i+'">Section '+i+'</h2>').join("")+
		'<h3 data-heading="appendix">Appendix</h3>';
	const entries=outline_entries(article);
	assert.equal(entries.length,31);
	assert.equal(target(article,entries.at(-1).at),article.lastElementChild);
	assert.equal(target(article,"appendix"),article.firstElementChild);
});

function spread(t)
{
	const {el,mount,fit,pin,outlines}=open_reader(t);
	mount("paper","甲",'<h2 data-heading="a">证明</h2>');
	mount("reference","乙",'<h2 data-heading="b">定义</h2>');
	const grip=el("reader-divider"),view=grip.ownerDocument.defaultView;
	let captured;
	grip.setPointerCapture=id=>captured=id;
	grip.hasPointerCapture=id=>id===captured;
	grip.releasePointerCapture=()=>captured=null;
	const size=()=>Number(grip.getAttribute("aria-valuenow"));
	const key=key=>grip.dispatchEvent(new view.KeyboardEvent("keydown",{key,bubbles:true}));
	function touch(type,x,y,time,{id=1,target=grip,primary=true}={})
	{
		const e=new view.MouseEvent(type,{clientX:x,clientY:y,bubbles:true,cancelable:true});
		Object.defineProperty(e,"timeStamp",{value:time});
		target.dispatchEvent(Object.assign(e,{pointerType:"touch",isPrimary:primary,pointerId:id}));
	}
	return {el,fit,pin,grip,size,key,touch,view,outlines};
}

test("a drag follows the finger outside the handle; the seam stays put on swap and double-click centers it",async t=>
{
	const {el,grip,size,touch,pin}=spread(t);
	assert.equal(size(),450);
	touch("pointerdown",437,380,10);
	touch("pointermove",488,382,20);
	touch("pointermove",527,381,24,{target:el("reference")});
	assert.equal(size(),450);
	await Promise.resolve();
	assert.equal(size(),540);
	assert.equal(pin.mock.callCount(),1);
	touch("pointerup",527,380,35,{target:el("reference")});
	assert.equal(grip.hasPointerCapture(1),false);
	assert.equal(grip.getAttribute("aria-valuetext"),"左栏 60%，右栏 40%");
	el("swap-panes").click();
	assert.equal(el("reader").style.getPropertyValue("--divider-at"),"60%");
	assert.equal(el("outline-switch").children[0].title,"左栏目录：乙");
	grip.dispatchEvent(new document.defaultView.MouseEvent("dblclick"));
	assert.equal(size(),450);
});

test("touch double-tap tolerates jitter, not two distant taps or a drag; each layout remembers its own ratio",t=>
{
	const {grip,fit,size,touch,key,el}=spread(t);
	touch("pointerdown",450,360,10);
	touch("pointerup",540,360,80);
	const tap=(x,y,time,id)=>
	{
		touch("pointerdown",x,y,time,{id});
		touch("pointerup",x+2,y+1,time+50,{id});
		touch("lostpointercapture",x+2,y+1,time+51,{id});
	};
	tap(540,360,150,2);
	tap(540,460,275,3);
	assert.equal(size(),540);
	fit(640,600);
	assert.equal(grip.getAttribute("aria-orientation"),"horizontal");
	touch("pointerdown",320,300,500);
	touch("pointerup",320,360,600);
	assert.equal(size(),360);
	fit(1200,800);
	assert.equal(size(),720);
	tap(720,300,1000,4);
	tap(717,304,1180,5);
	assert.equal(size(),600);
	fit(630,800);
	assert.equal(size(),480);
	tap(315,480,1500,6);
	tap(313,478,1730,7);
	assert.equal(size(),400);
	key("ArrowUp");
	assert.equal(size(),384);
	key("Enter");
	assert.equal(el("reader").style.getPropertyValue("--divider-at"),"50%");
});

test("cancel, second contact, resize and close roll back a live drag and clear its pending frame",async t=>
{
	const {touch,size,view,el,fit,key,outlines,grip}=spread(t);
	key("ArrowRight");
	for(const stop of [
		()=>touch("pointercancel",600,315,45),
		()=>touch("lostpointercapture",600,315,45),
		()=>touch("pointerdown",180,180,45,{id:2,primary:false,target:el("paper")}),
		()=>view.dispatchEvent(new view.Event("blur")),
		()=>key("Escape"),
		()=>{fit(690,800);fit(900,700);},
		()=>outlines.close()
	])
	{
		touch("pointerdown",466,320,10);
		touch("pointermove",580,320,20);
		await Promise.resolve();
		assert.equal(size(),580);
		touch("pointermove",600,315,40);
		stop();
		touch("pointerup",602,315,50);
		await Promise.resolve();
		assert.equal(size(),466);
		assert(!grip.classList.contains("moving"));
	}
});
