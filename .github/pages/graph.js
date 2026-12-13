import {note_url,normalize} from "./common.js";

const $=id=>document.getElementById(id);
const tone=n=>n.kind==="定义"?"blue":n.kind?"gold":"other";
const adjacent=n=>new Set([...n.links,...n.back]);
const svg=(tag,attributes,text)=>
{
	const node=document.createElementNS("http://www.w3.org/2000/svg",tag);
	for(const [key,v] of Object.entries(attributes)) node.setAttribute(key,v);
	if(text) node.textContent=text;
	return node;
};
export function local_graph(n,notes,box)
{
	const ids=[...adjacent(n)].filter(i=>!n.kind||notes[i].kind);
	box.parentNode.hidden=!ids.length;
	if(!ids.length) return;
	const points=new Map([[n.id,[132,98]]]);
	const positions=[[65,49],[189,36],[212,136],[65,148],[118,23],[40,102],[171,172],[233,72],[153,49],[102,165],[185,105],[84,79]];
	ids.slice(0,positions.length).forEach((id,i)=>points.set(id,positions[i]));
	const shell=[[14,34],[42,20],[15,78],[19,143],[39,185],[77,190],[99,4],[178,5],[236,24],[258,51],[257,120],[235,176],[202,193],[139,187]];
	for(const [x,y] of shell)
	{
		const near=[...points.keys()].filter(i=>i!==n.id&&ids.includes(i)).sort((a,b)=>
		{
			const dist=i=>Math.hypot(points.get(i)[0]-x,points.get(i)[1]-y);
			return dist(a)-dist(b);
		});
		const source=near.find(i=>[...adjacent(notes[i])].some(j=>!points.has(j)&&(!n.kind||notes[j].kind)));
		if(source===undefined) break;
		const id=[...adjacent(notes[source])].find(j=>!points.has(j)&&(!n.kind||notes[j].kind));
		points.set(id,[x,y]);
	}
	const scene=svg("svg",{viewBox:"0 0 264 204"});
	const dim=id=>id!==n.id&&!ids.includes(id);
	for(const [id,[x,y]] of points)
	{
		for(const other of adjacent(notes[id]))
		{
			if(other>=id||!points.has(other)) continue;
			const [u,v]=points.get(other);
			if(dim(id)&&dim(other)&&Math.hypot(x-u,y-v)>86) continue;
			scene.append(svg("line",{x1:x,y1:y,x2:u,y2:v,opacity:dim(id)||dim(other)?.33:id===n.id||other===n.id?1:.6}));
		}
	}
	for(const [id,[x,y]] of [...points].reverse())
	{
		const node=notes[id],center=id===n.id;
		const a=svg("a",{href:center?$("expand").hash:note_url(node.p),class:center?"center":tone(node),opacity:dim(id)?.53:1});
		a.append(svg("title",{},node.title));
		if(center) a.append(svg("circle",{cx:x,cy:y,r:16,opacity:.17}));
		a.append(svg("circle",{cx:x,cy:y,r:center?10:dim(id)?3.3:5+Math.min(2,node.links.length/9)}));
		if(center||ids.indexOf(id)>=0&&ids.indexOf(id)<4)
		{
			const max=center?13:7;
			const title=node.title.length>max?node.title.slice(0,max-1)+"…":node.title;
			a.append(svg("text",{x,y:y+(center?26:19)},title));
		}
		scene.append(a);
	}
	box.replaceChildren(scene);
}

export function full_graph(notes,layouts,link,icon)
{
	const canvas=$("map"),ctx=canvas.getContext("2d"),mode=$("mode"),course=$("course");
	const find=$("find"),matches=$("matches"),selection=$("selection");
	let width,height,zoom,base,ox,oy,hover,chosen,drag,frame;
	let points,edges,ordered;
	const fit=()=>
	{
		const x=ordered.map(p=>p.x),y=ordered.map(p=>p.y);
		const min_x=Math.min(...x),max_x=Math.max(...x),min_y=Math.min(...y),max_y=Math.max(...y);
		base=Math.min((width-60)/(max_x-min_x+1),(height-175)/(max_y-min_y+1),2);
		zoom=base;
		ox=(width-(max_x+min_x)*zoom)/2;
		oy=(height-(max_y+min_y)*zoom)/2+13;
		redraw();
	};
	function resize()
	{
		if(!canvas.clientWidth) return;
		const ratio=Math.min(devicePixelRatio,2);
		width=canvas.clientWidth;height=canvas.clientHeight;
		canvas.width=width*ratio;canvas.height=height*ratio;
		ctx.setTransform(ratio,0,0,ratio,0,0);
		if(points) fit();
	}
	function redraw()
	{
		if(!frame) frame=requestAnimationFrame(draw);
	}
	function draw()
	{
		frame=null;
		if(!points) return;
		const style=getComputedStyle(canvas),color=v=>style.getPropertyValue("--"+v).trim();
		const colors={blue:color("blue"),gold:color("gold"),other:color("other")};
		ctx.clearRect(0,0,width,height);
		const focus=hover||chosen;
		const radius=Math.min(2.7,Math.sqrt(zoom/base))*Math.min(1,Math.max(.62,width/800));
		for(const p of ordered)
		{
			p.sx=ox+p.x*zoom;p.sy=oy+p.y*zoom;
			p.active=focus && (p===focus||focus.near.has(p.id));
			p.r=(2+Math.min(5,Math.sqrt(p.degree)*.75))*radius;
		}
		const accent=color("accent");
		for(const active of focus?[false,true]:[false])
		{
			ctx.beginPath();
			for(const [a,b] of edges)
			{
				if(Boolean(focus&&(a===focus||b===focus))!==active) continue;
				ctx.moveTo(a.sx,a.sy);ctx.lineTo(b.sx,b.sy);
			}
			ctx.strokeStyle=active?accent:color("wire");
			ctx.globalAlpha=active?.86:focus?.15:.63;
			ctx.lineWidth=active?1.6:.85;ctx.stroke();
		}
		const visible=ordered.filter(p=>p.sx>=-40&&p.sx<width+40&&p.sy>=-30&&p.sy<height+30);
		for(const p of visible)
		{
			ctx.globalAlpha=focus&&!p.active?.28:1;
			ctx.fillStyle=p===focus?accent:colors[tone(notes[p.id])];
			ctx.beginPath();ctx.arc(p.sx,p.sy,p.r,0,Math.PI*2);ctx.fill();
			if(p===focus)
			{
				ctx.globalAlpha=.25;ctx.beginPath();ctx.arc(p.sx,p.sy,p.r+7,0,Math.PI*2);ctx.fill();
			}
		}
		ctx.globalAlpha=1;
		ctx.lineJoin="round";ctx.lineWidth=4;
		ctx.strokeStyle=color("bg");ctx.fillStyle=color("ink");ctx.textAlign="center";
		const occupied=[];
		ctx.font="13px system-ui, sans-serif";
		for(const p of focus?[focus,...visible.filter(p=>p.active&&p!==focus)]:visible)
		{
			if(!focus && occupied.length>width*height/38000*radius) break;
			const title=notes[p.id].title;
			const text=title.length>20?title.slice(0,19)+"…":title;
			const w=ctx.measureText(text).width+8;
			const x=Math.max(w/2,Math.min(width-w/2,p.sx)),y=p.sy+p.r+16;
			if(occupied.some(b=>Math.abs(b.x-x)<(w+b.w)/2 && Math.abs(b.y-y)<23)) continue;
			occupied.push({x,y,w});
			ctx.strokeText(text,x,y);ctx.fillText(text,x,y);
		}
	}
	function select(p,center=false)
	{
		chosen=p;
		selection.hidden=!p;
		if(p)
		{
			const n=notes[p.id],close=document.createElement("button"),info=document.createElement("small"),a=link(n);
			a.insertAdjacentHTML("beforeend",icon("external"));
			close.title="取消选中";close.innerHTML=icon("x");close.onclick=()=>select(null);
			info.textContent=n.course+" · "+p.degree+" 个相邻节点";
			selection.replaceChildren(close,info,a);
			if(center)
			{
				zoom=Math.max(base*(width<650?6:3.6),zoom);
				ox=width/2-p.x*zoom;oy=height/2-p.y*zoom;
			}
		}
		redraw();
	}
	function update()
	{
		matches.hidden=true;find.value="";hover=null;select(null);
		points=new Map();
		for(const [id,x,y] of layouts[mode.value])
		{
			if(!course.value||notes[id].course===course.value) points.set(id,{id,x,y,near:adjacent(notes[id]),degree:0});
		}
		edges=[];
		for(const p of points.values()) for(const id of p.near)
		{
			if(p.id<id && points.has(id))
			{
				edges.push([p,points.get(id)]);p.degree++;points.get(id).degree++;
			}
		}
		ordered=[...points.values()].sort((a,b)=>b.degree-a.degree);
		$("count").textContent=points.size.toLocaleString("en-US")+" 个节点 · "+edges.length.toLocaleString("en-US")+" 条连线";
		$("stats").querySelector("span:last-child").hidden=mode.value==="core";
		fit();
	}
	function courses()
	{
		const values=new Set(layouts[mode.value].map(([id])=>notes[id].course));
		course.replaceChildren(new Option("全部课程",""),...[...values].sort().map(s=>new Option(s,s)));
		update();
	}
	function locate()
	{
		const q=normalize(find.value).trim();
		matches.hidden=!q;
		matches.replaceChildren();
		if(!q) return;
		const hits=ordered.filter(p=>notes[p.id].name.includes(q)||normalize(notes[p.id].aliases).includes(q));
		hits.sort((a,b)=>notes[a.id].title.length-notes[b.id].title.length);
		for(const p of hits.slice(0,10))
		{
			const row=document.createElement("button");
			row.textContent=notes[p.id].title+" · "+notes[p.id].course;
			row.onclick=()=>{find.value=notes[p.id].title;matches.hidden=true;select(p,true);};
			matches.append(row);
		}
		if(!hits.length) matches.textContent="当前范围内没有匹配的节点";
	}
	find.oninput=find.onfocus=locate;
	find.onkeydown=e=>
	{
		if(e.key==="Enter") matches.firstElementChild?.click();
		if(e.key==="Escape") matches.hidden=true;
	};
	mode.onchange=courses;course.onchange=update;
	function scale(k,x=width/2,y=height/2)
	{
		const next=Math.max(base*.4,Math.min(16*base,k*zoom));
		ox=x-(x-ox)*next/zoom;oy=y-(y-oy)*next/zoom;zoom=next;
		redraw();
	}
	function hit(e)
	{
		let best=null,d=Infinity;
		for(const p of ordered)
		{
			const dist=Math.hypot(p.sx-e.offsetX,p.sy-e.offsetY);
			if(dist<Math.max(p.r+3,8) && dist<d) {best=p;d=dist;}
		}
		return best;
	}
	const [plus,minus,reset]=$("zoom").children;
	plus.onclick=()=>scale(1.4);minus.onclick=()=>scale(1/1.4);reset.onclick=()=>{select(null);fit();};
	canvas.onwheel=e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.0016),e.offsetX,e.offsetY);};
	canvas.onpointerdown=e=>
	{
		matches.hidden=true;
		canvas.setPointerCapture(e.pointerId);
		drag={x:e.offsetX,y:e.offsetY,ox,oy};hover=null;
	};
	canvas.onpointermove=e=>
	{
		if(drag)
		{
			ox=drag.ox+e.offsetX-drag.x;oy=drag.oy+e.offsetY-drag.y;
			redraw();
		}
		else
		{
			const next=hit(e);
			if(next!==hover) {hover=next;canvas.style.cursor=hover?"pointer":"grab";redraw();}
		}
	};
	canvas.onpointerleave=()=>{hover=null;redraw();};
	canvas.onpointercancel=()=>{drag=null;};
	canvas.onpointerup=e=>
	{
		if(drag && Math.hypot(e.offsetX-drag.x,e.offsetY-drag.y)<5)
		{
			const p=hit(e);
			if(p&&chosen===p) location.hash=note_url(notes[p.id].p);
			else select(p);
		}
		drag=null;
	};
	window.addEventListener("resize",resize);
	return {redraw,open(n)
	{
		resize();
		mode.value=n&&!n.kind?"all":"core";
		courses();
		if(n) select(points.get(n.id),true);
	}};
}
