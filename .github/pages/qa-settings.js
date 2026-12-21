import {note_url} from "./common.js";
import {usage_summary,connect,pairing,message} from "./qa-client.js";
import {el,field,link,toggle,button,select,collection,modelsPage,gatewayRepo,deploy,riskPath} from "./qa-ui.js";

export function settings({root,connection,store,thread,bind,save,notify,locked})
{
	const status=el("p","","qa-feedback");
	status.role="status";
	const settings=el("div","","qa-form");
	function limit()
	{
		settings.append(field("每轮输出上限",select("每轮输出上限",
			{2048:"2,048 tokens",4096:"4,096 tokens",8192:"8,192 tokens",16384:"16,384 tokens"},
			thread.limit,value=>{thread.limit=Number(value);save();})));
	}
	function feedback(text){status.textContent=text;}
	const risks=link("数据、费用和风险说明",note_url(riskPath));
	risks.target="_blank";risks.rel="noopener";
	if(connection)
	{
		const device=connection.device;
		const summary=el("div","","qa-connection"),term=el("small");
		summary.append(el("b",device.label+" · "+device.id.slice(0,8)),el("small",device.origin),term);
		const used=el("p","","qa-hint"),billing=el("p","","qa-hint");
		function quota()
		{
			const info=connection.budget;
			term.textContent=!connection.remember?"仅当前页面有效":device.expires===null?
				"设备授权长期有效，可随时撤销":"设备授权至 "+new Date(device.expires).toLocaleDateString();
			used.textContent=usage_summary(info);
			billing.hidden=!info;
			if(info) billing.textContent=info.limit===null?
				"只统计 DeepSeek 已返回的用量。网关不按月限额，实际费用以 DeepSeek 账单为准。":
				"发送前按最大上下文预留，返回用量后结算。若用量未返回，本月保留预留额。";
		}
		quota();
		const renew=button("查询用量",async()=>
		{
			renew.disabled=true;
			feedback("正在查询…");
			try {await connection.verify();quota();feedback("网关连接正常");}
			catch(e)
			{
				quota();
				if(e.code==="device") term.textContent="设备授权已失效";
				feedback(message(e.code));
			}
			finally {renew.disabled=false;}
		},"qa-secondary");
		const disconnect=button("断开设备",async()=>
		{
			if(locked()) return feedback("请先停止本轮回答。");
			if(!confirm("撤销当前设备的调用权限？保留本机对话和收藏。")) return;
			disconnect.disabled=true;
			try {await connection.disconnect();}
			catch
			{
				if(!confirm("无法确认远端撤销。只移除本机绑定？请另到网关管理页撤销这台设备。")){disconnect.disabled=false;return;}
			}
			await bind(null,false);
		},"qa-danger");
		settings.append(summary,used,collection("qa-actions",renew,link("设备管理",device.origin),disconnect),status);
		limit();
		settings.append(billing,collection("qa-actions",link("官方价格",modelsPage),risks));
	}
	else
	{
		settings.append(el("h3","使用自己的 DeepSeek 账户"),
			el("p","首次使用需部署个人网关。以后在这台设备上就能直接提问。","qa-hint"),
			el("h4","1. 部署到自己的 Cloudflare 账户"),
			el("p","在部署页设置 DeepSeek 密钥和一条独立的管理口令。这里不接收 API Key。"),
			collection("qa-actions",link("部署个人网关 ↗",deploy),link("设置说明",gatewayRepo+"#readme")),
			el("h4","2. 从网关复制配对信息"),
			el("p","打开自己部署的 workers.dev 地址，用管理口令生成一次性配对码，复制包含地址的整段内容。"));
		const value=el("input"),label=el("input");
		value.type="password";value.autocomplete="off";value.spellcheck=false;value.placeholder="粘贴配对信息（10 分钟有效）";
		label.value=/iPad|iPhone/.test(navigator.userAgent)||navigator.maxTouchPoints>1?"我的平板":"我的电脑";
		label.maxLength=40;
		const destination=el("p","","qa-hint");
		const remember=toggle("在此个人设备上保持授权，可随时撤销",Boolean(store));
		remember.input.disabled=!store;
		const consent=toggle("我已了解数据处理、费用和回答局限，同意启用。");
		const pair=button("确认连接",async()=>
		{
			if(!consent.input.checked || !label.value.trim()) return;
			pair.disabled=remember.input.disabled=consent.input.disabled=value.disabled=label.disabled=true;
			let auth;
			try
			{
				const target=pairing(value.value,location);
				feedback("正在验证设备…");
				auth=await connect(target,label.value.trim(),remember.input.checked);
			}
			catch(e)
			{
				feedback(e.code?message(e.code):"浏览器无法完成设备授权，请重新生成配对码。");
				remember.input.disabled=!store;
				consent.input.disabled=value.disabled=label.disabled=false;
				validate();
				return;
			}
			value.value="";
			await bind(auth,auth.remember);
			notify("设备已连接。请核对材料后自行发送。");
		},"qa-primary");
		pair.disabled=true;
		function validate()
		{
			pair.disabled=true;
			destination.textContent="";
			if(!value.value.trim()) return;
			try
			{
				const {origin}=pairing(value.value,location);
				destination.textContent="将连接："+origin;
				pair.disabled=!consent.input.checked || !label.value.trim();
			}
			catch
			{
				if(value.value.trim().startsWith("sk-")) value.value="";
				destination.textContent=message("address");
			}
		}
		consent.input.onchange=value.oninput=label.oninput=validate;
		settings.append(field("配对信息",value),destination,field("设备名称",label),remember.row,
			el("p","新版个人网关默认长期授权，不设月度上限。共用设备请取消勾选，刷新后即需重新配对。","qa-hint"),
			el("h4","发送前须知"),
			el("p","问题和确认的材料将经你的 Cloudflare 网关发送给 DeepSeek，可能用于模型改进。请勿提交机密或未获授权的材料。费用由你承担。数学回答请对照原文核实。"),
			risks,consent.row,status,pair);
		limit();
	}
	root.append(settings);
}
