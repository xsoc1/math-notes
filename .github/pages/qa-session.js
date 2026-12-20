import {estimate,message} from "./qa-client.js";
import {outbound} from "./qa-sources.js";

export const looks_secret=text=>/\bsk-[A-Za-z0-9_-]{16,}|-----BEGIN (?:RSA |EC )?PRIVATE KEY-----/.test(text);

export function prepare(thread,id)
{
	const request=outbound(thread,id);
	if(!request.question) throw Error("请先输入问题。");
	if(thread.sources.some(s=>!s.text.trim())) throw Error("材料为空，请移除空白项或补充内容。");
	if(request.question.length>6000) throw Error("问题超过 6,000 字，请分步提问。");
	if(request.sources.some(s=>s.text.length>10000)) throw Error("有一处材料超过 10,000 字，请缩小范围。");
	if(request.history.length>6 || request.history.some(row=>row.answer.length>20000))
		throw Error("历史过长，请减少轮次或改为选段追问。");
	if(estimate(request).size>65536) throw Error(message("too_large"));
	if(looks_secret(JSON.stringify(request)))
		throw Error("检测到可能的密钥，请移除后再发送。");
	return request;
}

export function submit(thread,request)
{
	const turn={id:request.requestId,request,sources:structuredClone(thread.sources),time:Date.now(),
		state:"running",answer:"",star:false};
	thread.turns.push(turn);
	thread.draft="";
	thread.include=[];
	return turn;
}

export function finish(thread,turn,event)
{
	Object.assign(turn,{state:event.state,usage:event.usage,fee:event.fee,truncated:event.truncated,
		message:event.code?message(event.code):""});
	// A failed transmission and an unknown submission are different:
	// preserve the latter for an explicit status check, never retry it.
	if(event.state==="failed" && !thread.draft)
	{
		thread.draft=turn.request.question;
		thread.include=turn.request.history.map(h=>thread.turns.find(t=>
			t.request.question===h.question && t.answer===h.answer)?.id).filter(Boolean);
	}
}

export async function generate(connection,thread,turn,control,paint)
{
	try
	{
		const result=await connection.ask(turn.request,control.signal,delta=>
		{
			if(control.signal.aborted) return;
			turn.answer+=delta;
			paint();
		});
		finish(thread,turn,result);
	}
	catch(error)
	{
		const stopped=control.signal.aborted;
		finish(thread,turn,{state:stopped?"stopped":error.unsent?"failed":"unknown",
			code:stopped?"stopped":error.code||"interrupted"});
	}
}
