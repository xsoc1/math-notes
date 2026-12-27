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
	const globals={document,ResizeObserver:Observer,requestAnimationFrame:window.queueMicrotask.bind(window)};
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
	const outlines=reading_outlines({compare,dismiss(){},changed(){}});
	function mount(id,title,html)
	{
		const article=el(id);
		article.innerHTML=html;
		for(const [i,h] of article.querySelectorAll("h2,h3").entries())
			h.getBoundingClientRect=()=>({top:i*120-el(id==="paper"?"scroll":"side-scroll").scrollTop});
		outlines.mount(article,{p:title+".md",title});
	}
	const fit=width=>resize([{target:el("reader"),contentRect:{width}}]);
	return {el,mount,compare,outlines,fit,dialog};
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
