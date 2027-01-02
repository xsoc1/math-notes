import {note_url} from "./common.js";
import {icon} from "./icons.js";

// Only an explicit selection changes a draft. Ordinary hover and long press
// still use the same inspector, including its formula and bookmark targets.
export function graph_materials(questions,previews)
{
	const graph=document.getElementById("graph"),rail=document.getElementById("graph-rail");
	let marks=new Map(),selected=new Map();
	const active=()=>questions.picking();
	function take(hash)
	{
		if(!active() || !hash?.startsWith("#note/")) return false;
		questions.take(hash);
		previews.inspect(graph,hash);
		return true;
	}
	function click(e)
	{
		if(!active()||e.defaultPrevented||e.button!==0) return;
		const item=e.target.closest("a[href^='#note/'],[data-preview]");
		if(!item||item.matches("[data-open-original]")) return;
		if(item.closest("#matches")&&!document.getElementById("routes").hidden) return;
		const hash=item.dataset.preview||item.getAttribute("href");
		if(!take(hash)) return;
		e.preventDefault();
		e.stopPropagation();
		if(item.closest("#sky-results,#matches"))
		{
			item.parentElement.hidden=true;
			const box=document.getElementById(item.closest("#matches")?"find":"sky-query");
			box.value="";
			box.blur();
		}
	}
	graph.addEventListener("click",click,true);
	rail.addEventListener("click",click,true);
	function actions()
	{
		const original=document.getElementById("peek-original"),ask=document.getElementById("peek-ask");
		const url=document.getElementById("peek-open").hash;
		original.hidden=!active();
		if(active()) original.href=url;
		const included=active()&&selected.has(url);
		const glyph=included?"check":active()?"plus":"ask";
		if(!ask.querySelector("."+glyph)) ask.innerHTML=icon(glyph);
		ask.title=active()?(included?"移除材料":"加入材料"):"问这段";
		ask.setAttribute("aria-label",ask.title);
		ask.classList.toggle("picked",included);
	}
	function mark()
	{
		actions();
		for(const action of graph.querySelectorAll(".qa-path"))
		{
			const text=active()?"选取这条通路":"逐步解释";
			if(action.textContent!==text) action.textContent=text;
			action.setAttribute("aria-label",(active()?"选取通路 ":"解释通路 ")+action.dataset.route);
		}
		for(const e of graph.querySelectorAll("[data-material]")) delete e.dataset.material;
		if(!active()||!selected.size) return;
		for(const e of graph.querySelectorAll("[data-preview],a[href^='#note/']"))
		{
			const key=e.dataset.preview||e.getAttribute("href");
			const num=selected.get(key);
			if(num&&!e.closest("#map-trail,#selection,#theory-dock")) e.dataset.material=num;
		}
	}
	function update(sources,notes)
	{
		marks=new Map();
		selected=new Map();
		if(active()) for(const [i,s] of sources.entries())
		{
			if(!s.path || s.selection) continue;
			const note=notes.get(s.path);
			if(!note||note.version!==s.version) continue;
			const tag="S"+(i+1),hash=s.target||s.href;
			selected.set(hash,tag);
			if(hash===note_url(s.path)) marks.set(note.id,tag);
		}
		mark();
	}
	function draw(ctx,project,left=false)
	{
		if(!marks.size) return;
		ctx.save();
		ctx.font='600 11px "Segoe UI",sans-serif';
		ctx.textAlign="center";ctx.textBaseline="middle";
		ctx.globalAlpha=1;ctx.lineWidth=2;
		for(const [id,text] of marks)
		{
			const p=project(id);
			if(!p) continue;
			const {x,y}=p,r=Math.max(p.r+3,7);
			ctx.strokeStyle="#8064ee";
			ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke();
			const w=text.length>2?29:23,side=left?Math.max(1,x-r-w+2):x+r-2;
			ctx.fillStyle="#6643cf";
			ctx.beginPath();ctx.roundRect(side,y-r-15,w,17,7);ctx.fill();
			ctx.fillStyle="#fff";ctx.fillText(text,side+w/2,y-r-6);
		}
		ctx.restore();
	}
	return {take,active,update,draw,mark,actions};
}
