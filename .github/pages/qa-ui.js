import {icon} from "./icons.js";

export function el(tag,text="",cls="")
{
	const node=document.createElement(tag);
	if(cls) node.className=cls;
	if(text) node.textContent=text;
	return node;
}
export function button(label,action,cls="",glyph="")
{
	const b=el("button",label,cls);
	b.type="button";
	if(glyph) b.insertAdjacentHTML("afterbegin",icon(glyph));
	b.onclick=action;
	return b;
}
export function small(label,action,glyph)
{
	const b=button("",action,"qa-small",glyph);
	b.title=label;
	b.setAttribute("aria-label",label);
	return b;
}
export function link(label,href)
{
	const a=el("a",label);
	a.href=href;
	if(!href.startsWith("#")){a.target="_blank";a.rel="noreferrer noopener";}
	return a;
}
export function field(label,widget)
{
	const row=el("label","","qa-field");
	row.append(el("span",label),widget);
	return row;
}
export function toggle(label,checked=false,fn)
{
	const input=el("input");
	input.type="checkbox";input.checked=checked;
	const row=el("label","","qa-check");
	row.append(input,el("span",label));
	if(fn) input.onchange=()=>fn(input.checked);
	return {row,input};
}
export const modelsPage="https://api-docs.deepseek.com/zh-cn/quick_start/pricing/";
export const gatewayRepo="https://github.com/xsoc1/math-notes-gateway";
export const deploy="https://deploy.workers.cloudflare.com/?url="+gatewayRepo;
export const riskPath="AI教学工程/数学笔记阅读站 AI 答疑风险说明.md";
export const tasks={explain:"解释",derive:"展开推导",check:"核对条件",hint:"只给提示",compare:"比较两处",path:"逐步解释",custom:"自定义"};
export function select(label,values,current,change)
{
	const node=el("select");
	node.setAttribute("aria-label",label);
	for(const [value,text] of Object.entries(values)) node.add(new Option(text,value));
	node.value=current;
	node.onchange=()=>change(node.value);
	return node;
}
export function collection(cls,...children)
{
	const box=el("div","",cls);
	box.append(...children);
	return box;
}
export async function copy(text,notify)
{
	try {await navigator.clipboard.writeText(text);notify("已复制");}
	catch {notify("未能复制，请直接选中文字复制。");}
}
