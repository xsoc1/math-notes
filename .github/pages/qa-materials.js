import {outbound} from "./qa-sources.js";
import {note_url} from "./common.js";
import {button,collection,copy,el,field,link,tasks,toggle} from "./qa-ui.js";
import {estimate,money,cost_hint} from "./qa-client.js";
import {render_answer} from "./qa-render.js";

export function symbol_notes(root,formula,sources,review)
{
	const expression=el("div","","qa-answer");
	const choices=collection("qa-actions"),hits=el("div","","qa-suggest");
	const symbols=s=>s.match(/\\[a-zA-Z]+|[a-zA-Z]/g)||[];
	const tokens=[...new Set(symbols(formula))].filter(s=>!/^\\(left|right|frac|cdot|begin|end|text|math\w+)$/.test(s));
	function show(word)
	{
		hits.replaceChildren();
		for(const b of choices.children) b.setAttribute("aria-pressed",b.textContent===word);
		for(const [i,source] of sources.entries())
		{
			const lines=source.text.split("\n").filter(line=>symbols(line).includes(word));
			if(!lines.length) continue;
			const line=lines.find(s=>/设|定义|记为|表示|令|称/.test(s))||lines[0];
			const passage=el("div","","qa-answer");
			hits.append(button("S"+(i+1)+" · "+source.title,()=>review(source),"qa-secondary"),passage);
			render_answer(passage,line,[],()=>{});
		}
		if(!hits.childElementCount) hits.append(el("p","本轮材料未出现这个记号。可在「本轮材料」中按公式找原段。","qa-hint"));
	}
	render_answer(expression,formula,[],()=>{});
	root.append(expression,el("pre",formula),el("h4","在本轮材料中查记号"),choices,hits);
	for(const word of tokens.slice(0,24)) choices.append(button(word,()=>show(word),"qa-secondary"));
	if(tokens.length) show(tokens[0]);
}

export function review_source(root,source,{host,visit,compare})
{
	const buttons=collection("qa-actions");
	const note=host.by_path.get(source.path);
	const same=source.summary||note?.version===source.version;
	root.append(el("h3",source.header),el("p",same?(source.original?"你编辑过的材料":source.summary?"图谱引用摘要":"提问时的原文"):"原文已更新或移动，以下保留当时的材料。","qa-hint"));
	if(note)
	{
		const jump=link(same?"查看原段":"查看现版",note_url(source.path,source.at));
		jump.onclick=visit;
		buttons.append(jump);
		if(host.context()) buttons.append(button("并排对读",()=>compare(jump.hash),"qa-secondary","split"));
	}
	const quote=el("div","","qa-answer qa-source-text");
	root.append(buttons,quote);
	render_answer(quote,source.text,[],()=>{});
	if(source.original)
	{
		const original=el("div","","qa-answer");
		root.append(el("h4","编辑前的笔记原文"),original);
		render_answer(original,source.original,[],()=>{});
	}
}

export function material_editor(root,{thread,source,connection,choose,save,host,attach,review,back})
{
	const options=collection("qa-actions");
	const stack=el("div","","qa-materials");
	const suggestions=el("div","","qa-suggest");
	const lookup=el("input");
	lookup.type="search";lookup.placeholder="按笔记名或别名补充材料";
	lookup.setAttribute("aria-label","查找补充材料");
	const rows=el("div","","qa-suggest");
	const current=host.current();
	options.append(button("从图谱选取",choose,"qa-secondary","graph"));
	if(current) options.append(button("加入当前内容",async()=>{await attach(current);refresh();},"qa-secondary","plus"));
	if(host.context({pane:"reference"})) options.append(button("加入对读栏",async()=>
	{
		await attach({pane:"reference",label:"对读栏"});
		thread.mode="compare";save();refresh();
	},"qa-secondary","split"));
	root.append(el("p","只发送下面选中的材料和历史。点击条目核对原文，去掉不需要的部分。","qa-hint"),options,stack,suggestions);
	const picked=hash=>thread.sources.some(s=>!s.selection&&(s.target===hash||s.href===hash));
	function row(hash,name,extra,item={hash})
	{
		const added=!item.tex && picked(hash);
		const label=el("span",name);
		if(extra) label.append(el("small",extra));
		const add=button(added?"已加入":"加入",async()=>
		{
			add.disabled=true;
			await attach(item);
			refresh();
		},"qa-secondary");
		add.disabled=added;
		return collection("qa-choice",label,add);
	}
	function find()
	{
		rows.replaceChildren();
		const text=lookup.value.trim();
		if(!text) return;
		for(const n of source.choose(text)) rows.append(row(note_url(n.p),n.title,n.course));
		if(!rows.children.length) rows.append(el("small","未找到对应标题。可在正文里直接选择需要的段落。"));
	}
	lookup.oninput=find;
	const payload=el("details","","qa-payload");
	function refresh()
	{
		stack.replaceChildren();suggestions.replaceChildren();
		const links=new Set();
		for(const [i,s] of thread.sources.entries())
		{
			const name=button("",()=>review(s),"qa-source-name");
			name.append(el("b","S"+(i+1)+" · "+s.header),el("small",(s.clipped?"已截取 · ":"")+s.text.length+" 字"));
			const box=el("textarea");
			box.value=s.text;box.rows=4;box.maxLength=9800;
			box.setAttribute("aria-label","编辑材料 S"+(i+1));
			box.oninput=()=>
			{
				s.original??=s.text;
				s.text=box.value;
				if(s.text===s.original) delete s.original;
				name.lastChild.textContent=(s.original?"已编辑 · ":"")+s.text.length+" 字";
				save();preview();
			};
			const remove=button("移除",()=>{thread.sources.splice(i,1);save();refresh();},"qa-danger");
			const block=el("div","","qa-source");
			block.append(collection("qa-choice",name,remove),box);stack.append(block);
			for(const hash of s.links) links.add(hash);
		}
		if(!thread.sources.length) stack.append(el("p","没有附带材料，只会发送问题和选中的对话。","qa-hint"));
		for(const hash of links)
		{
			if(picked(hash)) continue;
			const ref=source.locate({hash}),n=ref && host.by_path.get(ref.path);
			if(n) suggestions.append(row(hash,n.title,n.course+(ref.at?.startsWith("^")?" · 原段":"")));
		}
		if(suggestions.children.length) suggestions.prepend(el("h4","正文中引用的依据"));
		find();preview();
	}
	function preview()
	{
		const request=outbound(thread,"");
		const data=el("pre",JSON.stringify({任务:tasks[request.mode],问题:request.question,材料:request.sources,历史:request.history},null,2));
		const {size,expected,hold}=estimate(request);
		payload.replaceChildren(el("summary","查看发送文本 · "+Math.ceil(size/1024)+" KiB · 约 "+money(expected)),data,
			el("p",cost_hint(connection?.budget,hold),"qa-hint"),
			button("复制发送文本",()=>copy(data.textContent,host.notify),"qa-secondary"));
	}
	const formulas=el("details","","qa-formula-find"),tex=el("input"),found=el("div","","qa-suggest");
	tex.placeholder="输入 LaTeX，例如 \\int 或 x^2+y^2";
	tex.setAttribute("aria-label","在已发布笔记中查公式");
	tex.spellcheck=false;
	tex.maxLength=300;
	const scan=button("查公式",async()=>
	{
		const query=tex.value.trim();
		if(!query) return tex.focus();
		const active=()=>tex.isConnected && tex.value.trim()===query && formulas.open;
		scan.disabled=true;
		found.textContent="正在核对公式…";
		try
		{
			const [{find_math},data]=await Promise.all([import(document.getElementById("qa-tools").href),host.equations()]);
			const hits=await find_math(data.rows,query,active);
			found.replaceChildren();
			if(!active()) return;
			for(const {id,tex} of hits)
			{
				const note=data.notes[id],hash=note_url(note.p);
				found.append(row(hash,note.title,tex.slice(0,120),{hash,tex,label:"含此公式的段落"}));
			}
			if(!hits.length) found.textContent="未找到匹配的原式。试试只输入关键片段。";
		}
		catch {found.textContent="暂时无法加载公式索引。";}
		finally {scan.disabled=false;}
	},"qa-secondary");
	tex.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing) scan.click();};
	formulas.append(el("summary","按公式找原段"),el("p","匹配 LaTeX 片段或换字母后结构相同的式子，最多显示 30 篇。","qa-hint"),
		collection("qa-choice",tex,scan),found);
	root.append(lookup,rows,formulas);
	const turns=thread.turns.filter(t=>t.answer);
	if(turns.length)
	{
		root.append(el("h4","包含历史对话"));
		for(const t of turns.slice().reverse())
		{
			const choice=toggle(t.request.question,thread.include.includes(t.id),on=>
			{
				thread.include=thread.include.filter(id=>id!==t.id);
				if(on) thread.include.push(t.id);
				save();preview();
			});
			const detail=el("details","","qa-history-item");
			detail.append(el("summary","查看这轮回答"),el("p",t.answer));
			root.append(choice.row,detail);
		}
	}
	root.append(payload,button("完成",back,"qa-primary"));
	refresh();
}

export async function local_work(root,{setDraft})
{
	const expression=el("input"),value=el("input"),result=el("p","","qa-result");
	expression.value="0 <= k < 1";value.value="1";
	expression.maxLength=200;value.maxLength=48;
	expression.spellcheck=false;expression.autocomplete="off";
	value.placeholder="不代入时留空";
	const solve=button("核验",run,"qa-primary");
	const ask=button("带入追问",()=>setDraft("请沿用我的证明，检查这一步："+expression.value+
		(value.value.trim()?"，代入值为 "+value.value:"")+"。本地核验："+result.textContent,"check"),"qa-secondary");
	solve.disabled=true;ask.hidden=true;
	result.role="status";
	root.append(el("p","在这台设备上做精确有理数运算，不调用模型。支持分数、比较、代入和一元多项式恒等式。乘法写 *。","qa-hint"),
		field("要核对的式子",expression),field("代入值",value),
		collection("qa-actions",solve,button("试 1/2",()=>{expression.value="0 <= k < 1";value.value="1/2";run();},"qa-secondary"),
			button("恒等式示例",()=>{expression.value="(x+1)^2 = x^2+2*x+1";value.value="";run();},"qa-secondary")),
		result,ask);
	let verify,requested=false;
	function run()
	{
		if(!verify)
		{
			requested=true;
			result.textContent="正在载入本地核验工具…";
			return;
		}
		try {result.textContent=verify(expression.value,value.value);}
		catch(e){result.textContent=e.message;}
		ask.hidden=false;
	}
	expression.oninput=value.oninput=()=>{requested=false;result.textContent="";ask.hidden=true;};
	try
	{
		({verify}=await import(document.getElementById("qa-tools").href));
		solve.disabled=false;
		if(requested) run();
	}
	catch
	{
		for(const button of solve.parentElement.children) button.disabled=true;
		expression.oninput=value.oninput=null;
		result.textContent="核验工具未能加载，请联网后重试。";
	}
}
