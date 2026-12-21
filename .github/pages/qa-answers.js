import {button,el,copy,collection,small,tasks} from "./qa-ui.js";
import {models,money} from "./qa-client.js";
import {render_answer} from "./qa-render.js";

export function bubble(t,ctx)
{
	const q=t.request;
	const turn=el("div","","qa-turn"),user=el("div",q.question,"qa-user");
	const edit=button("编辑后重发",()=>ctx.edit(t),"qa-plain");
	turn.append(user,collection("qa-question-meta",el("small",tasks[q.mode]),edit));
	const header=collection("qa-speaker",el("b","AI"),el("strong",models[q.model]));
	const content=el("div","","qa-answer");
	turn.append(header,content);
	const waiting=el("span","正在生成…","qa-wait");
	const view=text=>
	{
		render_answer(content,text,t.sources,ctx.review)?.then(ctx.reflow);
		for(const math of content.querySelectorAll(".qa-math"))
		{
			math.title="核对记号与原式";
			math.tabIndex=0;
			math.setAttribute("role","button");
			math.onclick=()=>
			{
				if(document.getSelection()?.isCollapsed) ctx.symbols(math.dataset.tex,t.sources);
			};
			math.onkeydown=e=>
			{
				if(e.key==="Enter" || e.key===" "){e.preventDefault();ctx.symbols(math.dataset.tex,t.sources);}
			};
		}
	};
	if(t.state==="running")
	{
		header.append(waiting);
		const live=el("div",t.answer,"qa-typing");
		content.append(live);
		let shown=0;
		return {turn,stream()
		{
			const end=t.answer.lastIndexOf("\n\n");
			if(end>shown)
			{
				const piece=t.answer.slice(shown,end);
				// Keep incomplete equations, code fences and tables together.
				if(!((piece.match(/\$\$|\\\[|\\\]/g)?.length||0)%2) &&
					!((piece.match(/\x60\x60\x60/g)?.length||0)%2))
				{
					const block=el("div");
					live.before(block);
					render_answer(block,piece,t.sources,ctx.review)?.then(ctx.reflow);
					shown=end+2;
				}
			}
			live.textContent=t.answer.slice(shown);
			waiting.textContent=t.answer?"生成中":"正在生成…";
			ctx.reflow();
		}};
	}
	if(t.answer) view(t.answer);
	if(t.message || t.truncated)
		turn.append(el("p",t.truncated?"已达到本轮输出上限，回答可能未完。":t.message,"qa-error"));
	if(["unknown","stopped"].includes(t.state))
	{
		const check=button("核对请求状态",()=>ctx.status(t,check),"qa-secondary");
		turn.append(check);
	}
	if(t.usage) turn.append(el("small","输入 "+t.usage.input+" · 输出 "+t.usage.output+" tokens · 网关估算 "+money(t.fee),"qa-usage"));
	else if(t.fee) turn.append(el("small","未收到用量，本月预留 "+money(t.fee),"qa-usage"));
	else if(t.fee===null) turn.append(el("small","未返回用量，费用请核对 DeepSeek 账单。","qa-usage"));
	if(t.sources.length)
	{
		const list=el("details","","qa-tree");
		list.append(el("summary","核对本轮依据 · "+t.sources.length+" 处"));
		for(const [i,s] of t.sources.entries())
		{
			const b=button("S"+(i+1)+"　"+s.header,()=>ctx.review(s));
			list.append(b);
			const references=t.sources.flatMap((entry,j)=>s.links.includes(entry.href)&&i!==j?["S"+(j+1)]:[]);
			if(references.length) list.append(el("small","引用了 "+references.join("、")));
		}
		turn.append(list);
	}
	if(!t.answer) return {turn};
	const actions=collection("qa-actions");
	const quote=button("追问这段",()=>
	{
		const sel=document.getSelection();
		let picked="";
		if(sel?.rangeCount && !sel.isCollapsed && content.contains(sel.anchorNode) && content.contains(sel.focusNode))
		{
			const range=sel.getRangeAt(0).cloneRange();
			const math=node=>(node.nodeType===1?node:node.parentElement).closest(".qa-math");
			const a=math(range.startContainer),b=math(range.endContainer);
			if(a) range.setStartBefore(a);
			if(b) range.setEndAfter(b);
			const copy=range.cloneContents();
			for(const formula of copy.querySelectorAll(".qa-math")) formula.replaceWith(formula.dataset.tex);
			picked=copy.textContent.trim();
		}
		ctx.follow(t,picked);
	},"qa-plain","ask");
	quote.onpointerdown=e=>e.preventDefault();
	quote.title="可先选中回答里的一段文字";
	actions.append(quote,button("整合",()=>ctx.integrate(t),"qa-plain"),
		button("复制",()=>copy(t.answer,ctx.notify),"qa-plain"));
	const star=small(t.star?"取消收藏回答":"收藏回答",()=>
	{
		t.star=!t.star;
		star.setAttribute("aria-pressed",t.star);
		star.title=t.star?"取消收藏回答":"收藏回答";
		star.setAttribute("aria-label",star.title);
		ctx.save();
	},"bookmark");
	star.setAttribute("aria-pressed",Boolean(t.star));
	if(!ctx.temporary) actions.append(star);
	turn.append(actions);
	const steps=t.answer.split(/\n(?=#{1,3} )/).filter(Boolean);
	if(steps.length>1)
	{
		let current=-1;
		const step=button("逐步读",()=>show(current<0?0:-1),"qa-plain");
		actions.insertBefore(step,actions.children[1]);
		const prev=small("上一步",()=>show(current-1),"back"),next=small("下一步",()=>show(current+1),"forward");
		const number=el("small"),nav=collection("qa-steps",prev,number,next);
		nav.hidden=true;
		turn.insertBefore(nav,actions);
		function show(i)
		{
			current=i;nav.hidden=i<0;
			prev.disabled=i<=0;next.disabled=i>=steps.length-1;
			number.textContent=(i+1)+" / "+steps.length;
			step.textContent=i<0?"逐步读":"全文";
			view(i<0?t.answer:steps[i]);
			header.scrollIntoView({block:"nearest"});
		}
	}
	return {turn};
}
