const utf8=new TextEncoder();
export const models={"deepseek-flash":"Flash","deepseek-v4-pro":"Pro"};
const rates={"deepseek-flash":[2,8],"deepseek-v4-pro":[9,27]};
const codes={
	pair:"配对码无效、已使用或已过期。请重新生成。",
	configuration:"请在自己的 Cloudflare 控制台检查网关 Secret 和额度配置。",
	unavailable:"网关暂不可用，请检查网关设置。",
	device:"设备授权已过期或被撤销，请重新配对。",
	session:"本次授权已失效，请重新连接后再试。",
	rate:"请求过于频繁，请稍后再试。",
	invalid_request:"请减少材料、历史轮次或问题长度。",
	invalid_source:"材料过长或为空，请编辑后再发送。",
	invalid_history:"所选对话过长，请减少历史内容。",
	too_large:"本轮内容超出 64 KiB，请删减材料或历史。",
	price:"网关与阅读站费率或版本不同，请先更新。",
	api_key:"DeepSeek 未接受密钥，请在自己的网关检查 Secret。",
	balance:"DeepSeek 账户余额不足。",denied:"DeepSeek 拒绝此次请求，请查看账户状态。",
	upstream_rate:"DeepSeek 当前繁忙，请稍后手动重试。",
	budget:"本月可用额度不足以预留本轮用量，请查看连接设置。",
	busy:"该网关已有一个请求正在生成。",duplicate:"网关已接收过该请求，请先核对状态。",
	address:"请从自己的网关复制完整配对信息，不要输入 API Key。",
	connection:"无法连接个人网关，请检查地址、网络和允许的阅读站来源。",
	empty:"未收到可显示的回答，请先核对用量。",filtered:"回答未能完整返回。",
	unknown_request:"网关未查到这次请求。请先核对用量，再决定是否重发。",
	stopped:"已停止生成。",interrupted:"连接中断，提交状态待核对。",upstream:"模型服务暂不可用，请核对状态。"
};
export const message=code=>codes[code] || "网关未能完成请求，请核对状态。";
export const money=fee=>"¥"+(fee/1e6).toFixed(4);
export function estimate(request)
{
	const [input,output]=rates[request.model],size=utf8.encode(JSON.stringify(request)).length;
	return {size,expected:(size+1000)*input+request.limit*output,hold:1048576*input+request.limit*output};
}

const hex=data=>Array.from(new Uint8Array(data),x=>x.toString(16).padStart(2,"0")).join("");
function fail(code,unsent=true)
{
	throw Object.assign(Error(message(code)),{code,unsent});
}

export function gateway_origin(text,reader)
{
	let url;
	try {url=new URL(text);} catch {fail("address");}
	const dev=reader.hostname==="127.0.0.1" && url.hostname==="127.0.0.1" && url.protocol==="http:";
	if(url.origin!==text || !dev && (url.protocol!=="https:" || url.port ||
		!/^[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev$/.test(url.hostname))) fail("address");
	return url.origin;
}

export function pairing(value,reader)
{
	const items=value.trim().split(/\s+/);
	if(items.length!==2 || !/^[a-f0-9]{64}$/.test(items[1])) fail("address");
	return {origin:gateway_origin(items[0],reader),code:items[1]};
}

async function post(origin,path,data,bearer,signal)
{
	const headers={"Content-Type":"application/json"};
	if(bearer) headers.Authorization="Bearer "+bearer;
	const billable=path==="ask";
	let response;
	try
	{
		response=await fetch(origin+"/v1/"+path,{method:"POST",mode:"cors",credentials:"omit",
			redirect:"error",cache:"no-store",referrerPolicy:"no-referrer",signal,headers,body:JSON.stringify(data)});
	}
	catch {fail(billable?"interrupted":"connection",!billable);}
	if(!response.ok)
	{
		const {error}=await response.json().catch(()=>({}));
		fail(Object.hasOwn(codes,error)?error:"connection",!billable || response.status<500 && error!=="duplicate");
	}
	if(billable) return response;
	return response.json();
}

export async function read_answer(body,delta)
{
	const reader=body.getReader(),decoder=new TextDecoder();
	let tail="",length=0;
	try
	{
		while(true)
		{
			const {done,value}=await reader.read();
			if(done) break;
			length+=value.byteLength;
			if(length>2000000) break;
			tail+=decoder.decode(value,{stream:true});
			const lines=tail.split("\n");
			tail=lines.pop();
			for(const line of lines)
			{
				if(!line.trim()) continue;
				const event=JSON.parse(line);
				if(event.type==="delta" && typeof event.text==="string") delta(event.text);
				else if(event.type==="done" || event.type==="error") return event;
			}
		}
	}
	catch {fail("interrupted",false);}
	finally {reader.releaseLock();}
	fail("interrupted",false);
}

// The private CryptoKey never leaves the browser. The gateway grants a
// short session for a fresh challenge and checks revocation on every use.
export function client(device)
{
	gateway_origin(device.origin,location);
	let session;
	async function authorize(signal)
	{
		if(session && session.expires>Date.now()+30000) return session;
		const origin=gateway_origin(device.origin,location);
		const {challenge}=await post(origin,"challenge",{device:device.id},null,signal);
		const signed=utf8.encode(["math-notes-v1",origin,device.id,challenge].join("\n"));
		const signature=hex(await crypto.subtle.sign({name:"ECDSA",hash:"SHA-256"},device.privateKey,signed));
		const info=await post(origin,"session",{device:device.id,challenge,signature},null,signal);
		if(info.protocol!==1 || !/^[a-f0-9]{64}$/.test(info.session) ||
			Object.entries(rates).some(([id,[input,output]])=>info.models?.[id]?.input!==input || info.models?.[id]?.output!==output))
			fail("price");
		session=info;
		return session;
	}
	async function call(path,data,signal)
	{
		const auth=await authorize(signal);
		try {return await post(device.origin,path,data,auth.session,signal);}
		catch(e){if(e.code==="session") session=null;throw e;}
	}
	return {
		device,
		get budget(){return session && {limit:session.budget,used:session.used};},
		async verify(){session=null;await authorize();},
		async ask(request,signal,delta)
		{
			if(estimate(request).size>65536) fail("too_large");
			const response=await call("ask",request,signal);
			const result=await read_answer(response.body,delta);
			if(session) session.used=result.used;
			return result;
		},
		status:requestId=>call("status",{requestId}),
		stop:requestId=>call("stop",{requestId}),
		disconnect:()=>call("disconnect",{})
	};
}

export async function connect({origin,code},label)
{
	const keys=await crypto.subtle.generateKey({name:"ECDSA",namedCurve:"P-256"},false,["sign","verify"]);
	const {x,y}=await crypto.subtle.exportKey("jwk",keys.publicKey);
	const {device,expires}=await post(origin,"pair",{code,label,key:{x,y}});
	const connection=client({origin,id:device,expires,privateKey:keys.privateKey,label});
	await connection.verify();
	return connection;
}
