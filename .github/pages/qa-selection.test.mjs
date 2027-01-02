import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {JSDOM} from "jsdom";
import {passage} from "./reading-context.js";
import {answer_selection,answer_text} from "./qa-selection.js";
import {render_answer,render_snippet} from "./qa-render.js";
import {bubble} from "./qa-answers.js";
import {question_entry} from "./qa-host.js";
import {materials,selection_text} from "./qa-sources.js";

function workspace(t)
{
	const {window}=new JSDOM(readFileSync(new URL("index.html",import.meta.url),"utf8"),{url:"https://example.org/"});
	const {document}=window;
	Object.assign(globalThis,{window,document});
	t.after(()=>{window.close();delete globalThis.window;delete globalThis.document;});
	const el=id=>document.getElementById(id);
	el("qa-math").href=new URL("./qa-math.js",import.meta.url).href;
	const selection=document.getSelection();
	function select(range)
	{
		selection.removeAllRanges();
		selection.addRange(range);
		document.dispatchEvent(new window.Event("selectionchange"));
	}
	return {window,el,selection,select};
}

function chat(t)
{
	const env=workspace(t),{el}=env;
	el("desk").hidden=el("qa-panel").hidden=false;
	const panel=el("qa-panel"),feed=document.createElement("div"),tools=document.createElement("div");
	panel.append(feed,tools);
	const follow=t.mock.fn();
	const controls=answer_selection(panel,feed,tools,{follow,notify:assert.fail});
	t.mock.timers.enable({apis:["setTimeout"]});
	return {...env,controls,feed,follow,tools,bar:panel.querySelector(".qa-selection-actions")};
}

test("note selections use the actual starting section and keep line breaks, original TeX and only selected text",t=>
{
	const {el}=workspace(t),paper=el("paper");
	paper.innerHTML='<h3 data-heading="答案">答案</h3><p>别的题<span class="formula">x</span></p>'+
		'<h3 data-heading="答案">答案</h3><p>甲<br>乙</p><p>用<span class="formula">display</span>得丙<button>收藏</button></p>';
	const range=document.createRange();
	range.setStart(paper.children[3].firstChild,0);
	range.setEndAfter(paper.lastChild.lastChild);
	const s=passage(paper,range);
	assert.equal(s.at,"小节:2:答案");
	assert.equal(selection_text(s,["不应选中","\\(a^2\\)"]),"甲\n乙\n用\\(a^2\\)得丙");
	range.setStart(paper.lastChild.lastChild.firstChild,0);
	assert.equal(passage(paper,range),null);
});

test("partial KaTeX endpoints resolve once, along with citations and table cell boundaries",async t=>
{
	const {el}=workspace(t),content=el("qa-panel");
	await render_answer(content,"前 $x^2$，由 [S1]\n得 $y$ 后。\n\n|甲|乙|\n|---|---|\n|一|二|",[{header:"依据"}],()=>{});
	const math=content.querySelectorAll(".qa-math .katex-html");
	assert.equal(math.length,2);
	const r=document.createRange();
	r.setStart(math[0],0);
	r.setEnd(math[1],1);
	assert.equal(answer_text(content,r),"$x^2$，由 [S1]\n得 $y$");
	assert.equal(r.startContainer,math[0]);
	r.selectNodeContents(content.querySelector("table"));
	assert.equal(answer_text(content,r),"甲\t乙\n一\t二");
});

test("the sidebar can expand a word to a paragraph and copy the same TeX it quotes",t=>
{
	const {window,feed,select,selection,controls,follow,tools,bar}=chat(t);
	feed.innerHTML='<div class="qa-turn"><div class="qa-answer"><p>原文</p><p>由<strong>换序</strong>得 '+
		'<span class="qa-math" data-tex="$x$"><span>glyph</span></span>。</p><p>结论</p></div></div>';
	const r=document.createRange();
	r.selectNodeContents(feed.querySelector("strong"));
	select(r);
	t.mock.timers.tick(0);
	t.mock.timers.tick(100);
	assert(!bar.hidden && tools.hidden);
	assert.equal(controls.quote(feed.querySelector(".qa-answer")),"换序");
	bar.querySelector("button").click();
	const text="由换序得 $x$。";
	assert.equal(controls.quote(feed.querySelector(".qa-answer")),text);
	assert(feed.querySelector(".qa-math.qa-selected"));
	const capture=t.mock.fn(),copy=()=>Object.assign(new window.Event("copy",{bubbles:true,cancelable:true}),
		{clipboardData:{setData:capture}});
	assert.equal(feed.dispatchEvent(copy()),false);
	assert.deepEqual(capture.mock.calls[0].arguments,["text/plain",text]);
	const editable=document.createElement("textarea");
	tools.append(editable);
	assert(editable.dispatchEvent(copy()));
	assert.equal(capture.mock.callCount(),1);
	bar.querySelector(".qa-quote").click();
	assert.deepEqual(follow.mock.calls[0].arguments,[text]);
	document.dispatchEvent(new window.KeyboardEvent("keydown",{key:"Escape",cancelable:true}));
	assert(selection.isCollapsed && bar.hidden && !tools.hidden);
	assert(!feed.querySelector(".qa-selected"));
});

test("the selected material card keeps a long formula intact without creating nested controls",async t=>
{
	const {el}=workspace(t),card=el("qa-panel");
	const formula="\\["+"x+".repeat(54)+"y\\]";
	await render_snippet(card,"[S1] "+formula+" 其他内容");
	assert.equal(card.querySelector(".qa-math").dataset.tex,formula);
	assert(card.querySelector(".katex"));
	assert(!card.querySelector("button,a"));
	assert(!card.textContent.includes("其他内容"));
});

test("a running reply keeps its selected DOM through incoming chunks; releasing paints only the latest state",t=>
{
	const {window,feed,controls,select,selection,bar}=chat(t);
	const message={state:"running",request:{question:"问题",mode:"explain"},answer:"原来这一行"};
	const result=bubble(message,{reflow(){}});
	feed.append(result.turn);
	const node=feed.querySelector(".qa-typing"),r=document.createRange();
	node.dispatchEvent(Object.assign(new window.Event("pointerdown",{bubbles:true}),{isPrimary:true,pointerId:3}));
	const stale=t.mock.fn();
	controls.paint(stale);
	r.selectNodeContents(node);
	select(r);
	document.dispatchEvent(Object.assign(new window.Event("pointerup"),{pointerId:3}));
	t.mock.timers.tick(0);
	t.mock.timers.tick(100);
	message.answer+="，新增推导。";
	controls.paint(result.stream);
	assert.equal(selection.toString(),"原来这一行");
	assert.equal(node.textContent,"原来这一行");
	assert(!bar.hidden);
	controls.clear();
	assert.equal(stale.mock.callCount(),0);
	assert.equal(node.textContent,message.answer);
	assert(bar.hidden);
});

test("dragging over reply actions clips to the answer, crossing into another turn does not offer a combined quote",t=>
{
	const {feed,select,bar,controls}=chat(t);
	feed.innerHTML='<div class="qa-turn"><div class="qa-answer">这是解答。</div><button>复制全文</button></div>'+
		'<div class="qa-turn"><div class="qa-answer">另一轮</div></div>';
	const answer=feed.querySelector(".qa-answer"),r=document.createRange();
	r.setStart(answer.firstChild,2);r.setEnd(feed.querySelector("button").firstChild,3);
	select(r);t.mock.timers.tick(100);
	assert.equal(controls.quote(answer),"解答。");
	r.setEnd(feed.lastChild.firstChild.firstChild,2);
	select(r);t.mock.timers.tick(100);
	assert(bar.hidden);
});

test("the reading action waits for release and follows the selection inside the reference pane after scrolling",t=>
{
	const {window,el,select}=workspace(t);
	t.mock.timers.enable({apis:["setTimeout"]});
	const reference=el("reference"),pane=el("side-scroll"),button=el("qa-selection");
	el("side").hidden=false;
	reference.textContent="只选对照笔记";
	const context=t.mock.fn(()=>null);
	question_entry({context,notify(){}});
	pane.getBoundingClientRect=()=>new window.DOMRect(500,90,380,480);
	let top=260;
	window.Range.prototype.getClientRects=()=>[new window.DOMRect(620,top,100,20)];
	const r=document.createRange();
	r.selectNodeContents(reference);
	reference.dispatchEvent(Object.assign(new window.Event("pointerdown",{bubbles:true}),{pointerId:2,pointerType:"mouse",isPrimary:true}));
	select(r);t.mock.timers.tick(200);
	assert(button.hidden);
	document.dispatchEvent(Object.assign(new window.Event("pointerup"),{pointerId:2}));
	t.mock.timers.tick(200);
	assert.equal(button.style.top,"292px");
	top=170;
	pane.dispatchEvent(new window.Event("scroll"));
	t.mock.timers.tick(200);
	assert.equal(button.style.top,"202px");
	button.click();
	assert.equal(context.mock.calls[0].arguments[0].pane,"reference");
	assert.equal(context.mock.calls[0].arguments[0].range.toString(),"只选对照笔记");
});

test("a selected passage that cannot fit the material limit is not silently clipped",async t=>
{
	const {el}=workspace(t),n={p:"A.md",version:"v",title:"笔记",course:"课程"};
	const host={by_path:new Map([[n.p,n]]),body:async()=>el("paper")};
	const selection={text:"原".repeat(9980),formulas:[]};
	await assert.rejects(materials(host).read({ref:{path:n.p,version:n.version,selection}}),/selection_size/);
});
