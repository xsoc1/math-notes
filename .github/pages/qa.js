import {graph_picker,path_question} from "./qa-graph.js";
import {el,collection,button,small,link,select,field,toggle,tasks,copy} from "./qa-ui.js";
import {session_store,new_thread,export_thread} from "./qa-store.js";
import {client,models,message,money,estimate,cost_hint} from "./qa-client.js";
import {materials,outbound} from "./qa-sources.js";
import {looks_secret,prepare,submit,generate} from "./qa-session.js";
import {settings} from "./qa-settings.js";
import {cited_path} from "./usage.js";
import {bubble} from "./qa-answers.js";
import {render_snippet} from "./qa-render.js";
import {answer_selection} from "./qa-selection.js";
import {material_editor,review_source,symbol_notes,local_work} from "./qa-materials.js";

const gear='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h4m4 0h8M4 12h9m4 0h3M4 18h3m4 0h9"/><circle cx="10" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="9" cy="18" r="2"/></svg>';
const errors={capacity:"每轮至多 12 处材料。请先移除一些材料或选择较短的通路。",stale:"材料版本已变化，请重新打开对应笔记。",tex:"暂时取不到公式原文，请联网后重试。",
	missing:"这处原文已移动，请重新定位。",empty:"这里没有可用的正文，请直接选择文字。",
	selection_size:"这段内容连同材料标题超过了单条材料的长度限制，请缩短选区。"};

export async function questions(panel,host)
{
	const source=materials(host),notify=host.notify;
	const threads=new Map();
	let store,connection,thread,opened=false,pinned=false,active,detailBack,held,adding=0,follow=true;
	let ticket=0,writing,saveError=false;
	const feed=el("div","","qa-feed"),chat=el("div","","qa-chat"),detail=el("div","","qa-detail");
	const top=document.getElementById("desk-qa"),name=el("strong","AI 答疑");
	const back=small("返回答疑",()=>detailBack?.(),"back");
	const history=small("会话与收藏",show_history,"history");
	const fresh=small("新建会话",()=>start(false),"plus");
	const setup=small("连接与设置",show_settings,"panel");
	setup.innerHTML=gear;
	top.replaceChildren(back,name,history,fresh,setup);
	const topic=el("div","","qa-topic");
	const input=el("textarea");
	input.id="qa-input";input.rows=2;input.maxLength=6000;
	input.setAttribute("aria-label","输入数学问题");
	input.placeholder="选中一行证明，或直接提问…";
	input.autocomplete="off";
	const tools=button("核验一步",tools_view,"qa-plain","check");
	const tray=button("本轮材料",show_materials,"qa-tray","page");
	const charge=button("",show_settings,"qa-charge");
	const mode=select("答疑方式",tasks,"explain",v=>{thread.mode=v;save();});
	const model=select("DeepSeek 模型",models,"deepseek-flash",v=>{thread.model=v;save();sync();});
	const send=button("发送",deliver,"qa-submit","forward");
	const buttons=collection("qa-compose-actions",mode,model,send);
	const composer=collection("qa-compose",input,buttons);
	const notice=el("div","","qa-notice");
	notice.setAttribute("role","status");
	const choose=button("从图谱选取",begin_pick,"qa-choose","graph");
	const supplements=collection("qa-attachments",tray,choose,tools);
	const bottom=collection("qa-footer",notice,supplements,composer,charge);
	chat.append(topic,feed,bottom);
	const picker=graph_picker({host,source,save,errors,changed:host.refresh,
		finish(){room();timeline(false);},
		compare(){prefill("比较这两篇笔记的条件、结论与相互关系，分别指出所用的依据。","compare");}
	});
	panel.replaceChildren(chat,detail,picker.box);
	const excerpt=answer_selection(panel,feed,supplements,{follow:quote_selection,notify});
	function begin_pick()
	{
		if(active||adding) return notify("请先等本轮读取或答疑完成。");
		excerpt.clear();
		flush();
		input.blur();
		chat.hidden=detail.hidden=true;
		host.clearPreview();
		picker.begin(thread);
		if(!location.hash.startsWith("#graph"))
		{
			const ref=host.context();
			location.hash=ref?"#graph/"+encodeURIComponent(ref.path):"#graph";
		}
	}
	try
	{
		store=await session_store();
		for(const t of await store.all())
		{
			for(const turn of t.turns) if(turn.state==="running")
			{
				turn.state="unknown";
				turn.message="上次发送未收到完成状态，请先核对请求。";
			}
			threads.set(t.id,t);
		}
		const device=await store.device();
		if(device) connection=client(device,true,auth=>
			store.update_expiry(auth).catch(()=>notify("本机未能更新授权期限，可在连接设置中重新查询。")));
	}
	catch {store=null;}
	function save(t=thread)
	{
		t.updated=Date.now();
		if(t.temporary) return;
		// Opening the rail to inspect a passage is not a conversation.
		if(!t.turns.length && !t.draft.trim() && !t.pinned && !t.sources.some(s=>s.original||s.picked))
		{
			if(threads.delete(t.id)) store?.remove(t.id).catch(()=>notify("未能清除空草稿。"));
			return;
		}
		if(looks_secret(t.draft) || t.sources.some(s=>looks_secret(s.text)))
		{
			notify("内容可能含有密钥，已暂停保存。请立即移除。");
			return;
		}
		threads.set(t.id,t);
		if(store) store.put(t).catch(()=>
		{
			saveError=true;
			notify("本机保存失败，本次内容暂留当前页面。");
			sync();
		});
	}
	function flush()
	{
		if(!writing) return;
		clearTimeout(writing);
		writing=null;
		if(thread) save();
	}
	function later()
	{
		clearTimeout(writing);
		writing=setTimeout(flush,250);
	}
	window.addEventListener("pagehide",flush);
	document.addEventListener("visibilitychange",()=>{if(document.hidden) flush();});
	function refresh_topic()
	{
		const label=el("span",thread.temporary?"无痕会话":thread.title);
		label.title=thread.title;
		const pin=button(pinned?"已固定":"固定",()=>{pinned=!pinned;refresh_topic();},"qa-plain");
		pin.setAttribute("aria-pressed",pinned);
		pin.title="跨篇阅读时保留这条会话";
		topic.replaceChildren(label,pin);
		if(held) topic.append(button("回到提问处",()=>
		{
			const {from,to}=held;
			held=null;
			if(location.hash===to) window.history.back();else location.hash=from;
			refresh_topic();
		},"qa-plain","back"));
	}
	function sync()
	{
		if(!thread) return;
		const number=thread.sources.length,prior=thread.include.length;
		tray.lastChild.textContent=adding?"读取材料…":"本轮材料"+(number?" · "+number:"")+(prior?" ＋ "+prior+" 轮":"");
		choose.disabled=!!active||adding>0;
		mode.value=thread.mode;
		model.value=thread.model;
		const busy=active?.thread===thread;
		send.lastChild.textContent=busy?"停止":"发送";
		send.classList.toggle("stop",busy);
		send.disabled=!busy && (Boolean(active) || adding>0 || !thread.draft.trim());
		send.setAttribute("aria-label",busy?"停止生成":"发送问题");
		const cost=estimate(outbound(thread,""));
		charge.textContent=(connection?"已连接":"未连接")+"  ·  预估 "+money(cost.expected);
		charge.title=cost_hint(connection?.budget,cost.hold);
		notice.textContent=active && !busy?"另一条会话正在生成回答。":saveError || !store?"本机存储不可用，请及时导出对话。":
			!navigator.onLine?"当前离线，可以保存草稿、查看历史和本地核验。":thread.temporary?"无痕会话，收起后清除。":"";
		notice.hidden=!notice.textContent;
	}
	window.addEventListener("online",sync);
	window.addEventListener("offline",sync);
	function height()
	{
		input.style.height="auto";
		input.style.height=Math.min(144,Math.max(54,input.scrollHeight+2))+"px";
	}
	function reflow()
	{
		if(follow && !chat.hidden && !excerpt.holding()) feed.scrollTop=feed.scrollHeight;
	}
	feed.onscroll=()=>{follow=feed.scrollHeight-feed.scrollTop-feed.clientHeight<56;};
	function page(title,go=room)
	{
		excerpt.clear();
		flush();
		detailBack=go;
		chat.hidden=true;
		detail.hidden=back.hidden=false;
		name.textContent=title;
		detail.replaceChildren();
		detail.scrollTop=0;
		input.blur();
		return detail;
	}
	function room()
	{
		detailBack=null;
		detail.replaceChildren();
		detail.hidden=back.hidden=true;
		chat.hidden=false;
		name.textContent="AI 答疑";
		input.value=thread.draft;
		if(!thread.turns.length) feed.replaceChildren(welcome());
		height();refresh_topic();sync();
		reflow();
	}
	function prefill(text,task)
	{
		if(text && thread.draft && text!==thread.draft && !confirm("替换当前草稿？")) return false;
		thread.draft=text;
		thread.mode=task;
		save();room();
		input.focus({preventScroll:true});
		return true;
	}
	function quote_selection(text)
	{
		const draft=thread.draft;
		const next=draft?"「"+text+"」\n\n"+draft:"关于「"+text+"」，我想追问：";
		if(next.length>input.maxLength) return notify("选段和草稿合计超过 6,000 字，请缩短选段或草稿。");
		excerpt.clear();
		// The quote is already in the question. Do not silently include the
		// entire previous turn as well, or replace a question being written.
		if(!draft) thread.mode="explain";
		thread.draft=input.value=next;
		height();save();sync();
		input.focus({preventScroll:true});
		input.setSelectionRange(next.length,next.length);
	}
	function welcome()
	{
		const box=el("div","","qa-welcome");
		const heading=el("h3",thread.sources.length?"这一步想问什么？":"从一段笔记开始");
		box.append(heading);
		if(thread.sources.length)
		{
			const index=Math.max(0,thread.sources.findLastIndex(s=>s.selection));
			const s=thread.sources[index];
			const card=button("",s.selection?()=>review(s):show_materials,"qa-active-source");
			const label=el("span");
			if(s.selection)
			{
				label.className="qa-snippet";
				card.title="查看完整选段";
				render_snippet(label,s.text);
			}
			else label.textContent=s.label || "查看本轮材料";
			card.append(el("strong","S"+(index+1)+"　"+s.title+(s.selection?" · 选区":"")),label);
			box.append(card);
		}
		else box.append(el("p","选中文字、点公式，或从图谱预览中加入一条定义。"));
		const actions=[
			["解释这一步","指出这一步的关键理由，并解释这里的记号。","explain","quote"],
			["展开中间推导","请从上一步接到结论，展开省略的计算。","derive","branch"],
			["核对定理条件","这里用了哪条定理？逐项核对它的假设是否满足。","check","check"]
		];
		if(host.context({pane:"reference"})) box.append(button("比较两处",async()=>
		{
			await attach({pane:"reference",label:"对读栏"});
			prefill("逐项比较两处的符号、假设和结论。","compare");
		},"qa-prompt","split"));
		for(const [name,text,method,glyph] of actions) box.append(button(name,()=>prefill(text,method),"qa-prompt",glyph));
		if(!connection) box.append(button("连接个人网关",show_settings,"qa-setup-link","link"));
		return box;
	}
	function show_settings()
	{
		const root=page("连接与设置");
		settings({root,thread,store,connection,save:()=>save(),notify,locked:()=>!!active,bind:async(auth,remember)=>
		{
			connection=auth;
			try {await store?.bind(remember?auth.device:null);}
			catch {notify("未能保存设备授权，请到网关检查或撤销设备。");}
			room();timeline();
		}});
	}
	function show_materials()
	{
		const root=page("本轮材料");
		material_editor(root,{thread,host,source,connection,choose:begin_pick,save:()=>save(),attach,review:s=>review(s,show_materials),back:room});
	}
	function tools_view()
	{
		local_work(page("核验一步"),{setDraft:prefill});
	}
	function review(s,go=room)
	{
		review_source(page("核对原文",go),s,{host,visit:e=>
		{
			if(e.ctrlKey || e.metaKey) return;
			held={from:location.hash||"#home",to:e.currentTarget.hash};
			room();
		},compare:hash=>{room();host.compare(hash);}});
	}
	function symbols(formula,sources)
	{
		symbol_notes(page("核对记号"),formula,sources,s=>review(s,()=>symbols(formula,sources)));
	}
	async function attach(item,t=thread)
	{
		if(!item) return;
		adding++;sync();
		try
		{
			const result=await source.read(item);
			if(!t.temporary && !threads.has(t.id) && t!==thread) return;
			const existing=t.sources.find(s=>s.href===result.href && s.text===result.text);
			if(existing)
			{
				if(result.selection) notify("这段已在材料 S"+(t.sources.indexOf(existing)+1)+" 中");
				return existing;
			}
			if(t.sources.length>=12){notify("每轮至多 12 处材料，请先移除不用的条目。");return;}
			t.sources.push(result);
			if(result.selection && t.turns.length && thread===t) notify("已加入材料 S"+t.sources.length+" · 选区");
			save(t);
			return result;
		}
		catch(e){notify(errors[e.message]||"未能读到这段笔记，请联网后重试。");}
		finally {adding--;sync();}
	}

	function show_history()
	{
		const root=page("会话与收藏");
		const query=el("input");
		query.type="search";
		query.placeholder="搜笔记、问题或回答";
		query.setAttribute("aria-label","查找会话");
		const list=el("div","","qa-history");
		const marks=toggle("只看收藏的 AI 回答",false,paint);
		async function remove(t)
		{
			if(active?.thread===t) return notify("请先停止本轮回答。");
			if(!confirm("删除这条会话及其回答收藏？")) return;
			try {await store?.remove(t.id);} catch {return notify("删除失败，请重试。");}
			threads.delete(t.id);
			if(thread===t) use(new_thread("","新会话"));
			paint();
		}
		function paint()
		{
			const text=query.value.trim().toLowerCase();
			list.replaceChildren();
			const current=[...threads.values()].sort((a,b)=>Number(b.pinned)-Number(a.pinned)||b.updated-a.updated);
			for(const t of current)
			{
				const turns=marks.input.checked?t.turns.filter(x=>x.star):[null];
				for(const focus of turns)
				{
					const name=focus?.request.question || t.turns[0]?.request.question || t.draft || t.title;
					if(text && ![name,t.title,...(focus?[focus.answer]:t.turns.flatMap(x=>[x.answer,x.request.question]))]
						.some(s=>s.toLowerCase().includes(text))) continue;
					const row=el("div","","qa-session");
					const enter=button("",()=>
					{
						use(t);pinned=false;room();timeline();
						if(focus) feed.querySelector('[data-turn="'+CSS.escape(focus.id)+'"]')?.scrollIntoView({block:"start"});
					},"qa-source-name");
					enter.append(el("b",(t.pinned?"置顶 · ":"")+name),el("small",t.title+" · "+
						(focus?"AI 生成":t.turns.length+" 轮")+" · "+new Date(t.updated).toLocaleDateString()));
					const pin=button(t.pinned?"取消置顶":"置顶",()=>{t.pinned=!t.pinned;save(t);paint();},"qa-plain");
					const download=button("导出",()=>
					{
						const a=el("a");
						a.href=URL.createObjectURL(new Blob([export_thread(t)],{type:"text/markdown;charset=utf-8"}));
						a.download="数学答疑-"+t.id.slice(0,8)+".md";a.click();
						setTimeout(()=>URL.revokeObjectURL(a.href),1000);
					},"qa-plain");
					row.append(enter,collection("qa-actions",pin,download,button("删除",()=>remove(t),"qa-danger")));
					list.append(row);
				}
			}
			if(!list.children.length) list.append(el("p",marks.input.checked?"还没有收藏的回答。":"没有符合条件的会话。","qa-hint"));
		}
		query.oninput=paint;
		root.append(button("新建无痕会话",()=>start(true),"qa-secondary","plus"),query,marks.row,list);
		if(threads.size) root.append(button("清空本机答疑记录",async()=>
		{
			if(active) return notify("请先停止生成。");
			if(!confirm("清空此浏览器中的全部答疑会话、草稿和回答收藏？笔记书签和设备连接仍会保留。")) return;
			try {await store?.clear();}catch{return notify("清空失败，请重试。");}
			threads.clear();
			use(new_thread("","新会话"));room();timeline();
		},"qa-danger"));
		paint();
	}
	async function status(t,b)
	{
		if(!connection) return show_settings();
		if(connection.device.id!==t.device) return notify("请使用原来的设备授权核对请求。");
		b.disabled=true;
		try
		{
			const row=await connection.status(t.id);
			t.message=({complete:"网关已完成请求。截断后未收到的回答无法恢复。",failed:"网关报告本轮未成功。",stopped:"已停止生成。",
				unknown:"提交状态未确认，请核对供应商用量。",running:"网关仍在生成，请稍后再次查询。"})[row.state];
			if(row.state!=="running") t.state=row.state;
			if(row.input!=null) t.usage={input:row.input,output:row.output};
			t.fee=row.fee;save();timeline(false);
		}
		catch(e){notify(message(e.code));}
		finally {b.disabled=false;}
	}
	function timeline(toEnd=true)
	{
		const top=feed.scrollTop;
		// Keep a finished proof's typeset DOM and the step being read when
		// the next reply starts or finishes on a tablet.
		const finished=new Map([...feed.querySelectorAll(".qa-turn[data-complete]")].map(row=>[row.dataset.turn,row]));
		const rendered=[];
		if(!thread.turns.length) rendered.push(welcome());
		for(const t of thread.turns)
		{
			if(finished.has(t.id))
			{
				rendered.push(finished.get(t.id));
				continue;
			}
			const out=bubble(t,{review,symbols,notify,save:()=>save(),temporary:thread.temporary,status,reflow,quote:excerpt.quote,
				follow:(t,quote)=>
				{
					if(quote) return quote_selection(quote);
					if(prefill("请进一步解释上面的这一步：","explain")){thread.include=[t.id];save();sync();}
				},
				integrate:t=>
				{
					if(prefill("把本次追问和原来的说明整合成一份完整、连贯的证明，沿用原路线并写明条件。","derive"))
					{
						thread.include=thread.turns.slice(0,thread.turns.indexOf(t)+1).filter(x=>x.answer).slice(-3).map(x=>x.id);
						save();sync();
					}
				},
				edit:t=>
				{
					if(prefill(t.request.question,t.request.mode))
					{
						thread.model=t.request.model;thread.limit=t.request.limit;
						thread.sources=structuredClone(t.sources);
						thread.include=thread.turns.filter(row=>t.request.history.some(h=>h.answer===row.answer && h.question===row.request.question)).map(row=>row.id);
						save();sync();
					}
				}
			});
			out.turn.dataset.turn=t.id;
			if(t.state==="complete") out.turn.dataset.complete="";
			rendered.push(out.turn);
			if(t===active?.turn) active.stream=out.stream;
		}
		feed.replaceChildren(...rendered);
		if(toEnd){follow=true;reflow();}
		else feed.scrollTop=top;
	}
	function stop()
	{
		if(!active) return;
		active.control.abort();
		active.connection.stop(active.turn.id).catch(()=>{});
	}
	async function deliver()
	{
		if(active) return active.thread===thread?stop():notify("另一条会话正在生成。");
		if(!connection) return show_settings();
		if(!navigator.onLine) return notify("已保留草稿，请联网后发送。");
		if(adding) return notify("正在读取材料，请稍候。");
		let request;
		try {request=prepare(thread,crypto.randomUUID());}
		catch(e){return notify(e.message);}
		flush();
		const original=thread,turn=submit(original,request);
		turn.device=connection.device.id;
		const control=new AbortController();
		const job=active={thread:original,turn,control,connection};
		input.value="";
		height();save();timeline();sync();
		let frame,checkpoint;
		await generate(job.connection,original,turn,control,()=>
		{
			if(!frame) frame=requestAnimationFrame(()=>
			{
				frame=null;
				if(original!==thread || active!==job) return;
				excerpt.paint(()=>job.stream?.());
			});
			if(!checkpoint) checkpoint=setTimeout(()=>{checkpoint=null;save(original);},1200);
		});
		clearTimeout(checkpoint);cancelAnimationFrame(frame);
		active=null;
		save(original);
		if(original===thread)
		{
			input.value=thread.draft;
			height();
			const toEnd=follow && !excerpt.holding();
			excerpt.paint(()=>timeline(toEnd));
			sync();
		}
		else sync();
	}
	function use(t)
	{
		excerpt.clear();
		flush();
		thread=t;
		ticket++;
		held=null;
	}
	function start(temporary)
	{
		pinned=false;
		const path=source.locate(host.current()||{})?.path||"";
		use(new_thread(path,host.by_path.get(path)?.title || "新会话",temporary));
		room();timeline();
		const current=host.current(),owner=thread;
		if(current) attach(current).then(()=>{if(thread===owner && !owner.turns.length) timeline();});
	}
	async function open(target,action="open")
	{
		const path=target?.path;
		const ref=action==="scope"?null:source.locate(path?.[0] || target || {});
		const key=ref?.path||"";
		// An explicit new excerpt must never silently inherit an unrelated
		// draft, history, or previously selected material for that note.
		if(action==="scope")
		{
			const info=target.summary;
			const previous=!thread?.temporary&&[...threads.values()].find(t=>t.path===info.href&&t.sources.length===1&&t.sources[0].text===info.text);
			use(previous||new_thread(info.href,info.title,thread?.temporary));
		}
		const explicit=action==="add" && !opened && !pinned;
		const resume=action==="open" && (thread?.draft || thread?.sources.some(s=>s.picked));
		const another=action!=="scope" && !resume && (!opened || action==="visit") && !pinned && thread?.path!==key;
		if(explicit) use(new_thread(key,host.by_path.get(key)?.title || "新会话"));
		else if(!thread || another)
		{
			const saved=[...threads.values()].filter(t=>t.path===key).sort((a,b)=>b.updated-a.updated)[0];
			use(saved || new_thread(key,host.by_path.get(key)?.title || "新会话"));
		}
		opened=true;
		const t=thread,id=++ticket;
		room();timeline();
		if(action==="scope")
		{
			const item=target.summary;
			if(!t.sources.some(s=>s.href===item.href))
			{
				if(t.sources.length>=12) return notify(errors.capacity);
				t.sources.push(item);
			}
			if(!t.draft.trim())
			{
				t.mode="custom";
				t.draft="根据所选的引用关系，梳理「"+item.title+"」的主要依据和用途。请区分引用事实和学习建议。";
			}
			save();room();show_materials();
			return;
		}
		if(action==="path")
		{
			if(t.draft && !confirm("用这条通路建立新问题？当前草稿保留在原会话。")) return;
			const pathThread=new_thread(key,"通路 · "+(host.by_path.get(key)?.title||"逐步解释"),t.temporary);
			use(pathThread);
			thread.mode="path";
			thread.draft=path_question(path,host);
			save();
			room();timeline();
			const list=path.map(item=>
			{
				const via=item.use && host.by_path.get(cited_path(item.hash));
				return {...item,label:via?"引用《"+via.title+"》的原段":"笔记陈述"};
			});
			for(const item of list.slice(0,12))
			{
				if(thread!==pathThread) return;
				await attach(item,pathThread);
			}
			if(!opened) return;
			if(list.length>12) notify("只加入了前 12 处材料，请分段提问。");
			if(thread===pathThread) show_materials();
			return;
		}
		if(ref && !resume && (!t.sources.length && !t.turns.length || action==="add"))
		{
			const items=source.expand(target);
			for(const item of items)
			{
				const attached=await attach(item,t);
				if(!attached && item.ref?.selection) break;
			}
			if(ticket!==id || thread!==t) return;
			if(target.hash && cited_path(target.hash) && !t.draft)
			{
				t.draft="这里具体用了被引结论的哪一部分？逐项核对条件。";
				t.mode="check";save(t);
			}
			if(!t.turns.length) timeline();
			if(!input.value && t.draft) input.value=t.draft;
			sync();
		}
	}
	input.oninput=()=>{thread.draft=input.value;later();height();sync();};
	input.onkeydown=e=>
	{
		if(e.isComposing || e.keyCode===229 || e.key!=="Enter" || e.shiftKey || e.repeat) return;
		e.preventDefault();
		if(!active) deliver();
	};
	panel.closest("#desk").addEventListener("keydown",e=>
	{
		if(panel.hidden||e.key!=="Escape"||e.isComposing) return;
		e.stopPropagation();e.preventDefault();
		if(picker.active()) picker.end();else if(detailBack) detailBack();else host.close();
	});
	function settle()
	{
		if(!chat.hidden){height();reflow();}
	}
	function leave()
	{
		excerpt.clear();
		picker.end(false);
		flush();opened=false;ticket++;held=null;
		detail.replaceChildren();detailBack=null;
		if(thread?.temporary)
		{
			if(active?.thread===thread) stop();
			thread=null;
			input.value="";feed.replaceChildren();
		}
	}
	return {
		open,settle,leave,picking:picker.active,take:picker.add,endPick:picker.end,sources:()=>thread?.sources||[],
		pause()
		{
			if(!thread||thread.temporary) return false;
			excerpt.clear();
			picker.end();
			flush();opened=false;
			return true;
		},
		resume(){opened=true;settle();sync();},
		visit(target)
		{
			if(!opened || held || pinned || active || thread?.temporary || thread?.draft || thread?.sources.some(s=>s.picked)) return;
			if(target && source.locate(target)?.path!==thread?.path) open(target,"visit");
		}
	};
}
