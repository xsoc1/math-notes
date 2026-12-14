import {note_url,normalize} from "./common.js";
import {course_key,title as course_title} from "./reading.js?catalog=3";
import {path_panel} from "./routes.js?v=1";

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
		const hash=note_url(node.p);
		const a=svg("a",{href:center?$("expand").hash:hash,"data-preview":hash,"aria-label":node.title,class:center?"center":tone(node),opacity:dim(id)?.53:1});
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

// Filter first: a path must not pass through a hidden course or a hidden note.
export function network(notes,layout,selected)
{
	const points=new Map(),edges=[],cross=[],titles=new Map();
	for(const [id,x,y] of layout)
	{
		const n=notes[id],key=course_key(n);
		if(selected.size && !selected.has(key)) continue;
		const p={id,x,y,n,key,near:new Set()};
		points.set(id,p);
		const name=normalize(n.title).replace(/\s/g,"");
		if(!titles.has(name)) titles.set(name,[]);
		titles.get(name).push(p);
	}
	for(const p of points.values()) for(const id of p.n.links)
	{
		const q=points.get(id);
		if(!q || p===q || p.near.has(q)) continue;
		p.near.add(q);
		q.near.add(p);
		edges.push([p,q]);
		if(p.key!==q.key) cross.push([p,q]);
	}
	const same=[...titles.values()].filter(group=>group.some(p=>p.key!==group[0].key));
	const ordered=[...points.values()].sort((a,b)=>b.near.size-a.near.size);
	return {points,ordered,edges,cross,same};
}

export function neighborhood(center,depth)
{
	const seen=new Set([center]),rings=[[center]];
	while(rings.length<=depth)
	{
		const next=[];
		for(const p of rings.at(-1)) for(const q of p.near)
		{
			if(seen.has(q)) continue;
			seen.add(q);
			next.push(q);
		}
		if(!next.length) break;
		rings.push(next);
	}
	return rings;
}

function gestures(canvas,pan,scale,hit,hover,hold,click)
{
	const fingers=new Map();
	let tap;
	function location(e)
	{
		const box=canvas.getBoundingClientRect();
		return {x:e.clientX-box.left,y:e.clientY-box.top};
	}
	const distance=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
	canvas.onwheel=e=>
	{
		e.preventDefault();
		scale(Math.exp(-e.deltaY*.0016),e.offsetX,e.offsetY);
	};
	canvas.onpointerdown=e=>
	{
		if(e.button!==0) return;
		canvas.setPointerCapture(e.pointerId);
		const point=location(e);
		fingers.set(e.pointerId,point);
		tap=fingers.size===1?{...point,target:hit(point)}:null;
		if(e.pointerType==="touch" && tap?.target)
		{
			const press=tap;
			hold(press.target,e,()=>{press.held=true;});
		}
		hover(null);
	};
	canvas.onpointermove=e=>
	{
		const a=fingers.get(e.pointerId),b=location(e);
		if(!a)
		{
			if(!fingers.size && !e.buttons && e.pointerType!=="touch") hover(hit(b),e);
			return;
		}
		if(tap && distance(tap,b)>=5) tap=null;
		if(tap && e.pointerType==="touch") return;
		fingers.set(e.pointerId,b);
		if(fingers.size===1) pan(b.x-a.x,b.y-a.y);
		if(fingers.size!==2) return;
		// Anchor the world point under the old midpoint to the new midpoint.
		const other=[...fingers.values()].find(p=>p!==b);
		const before=distance(a,other),after=distance(b,other);
		if(before>1 && after>1) scale(after/before,(a.x+other.x)/2,(a.y+other.y)/2);
		pan((b.x-a.x)/2,(b.y-a.y)/2);
	};
	canvas.onpointerleave=()=>hover(null);
	canvas.onpointercancel=canvas.onlostpointercapture=e=>
	{
		if(fingers.delete(e.pointerId)) tap=null;
	};
	canvas.onpointerup=e=>
	{
		if(!fingers.delete(e.pointerId)) return;
		const end=location(e);
		if(tap && !tap.held && distance(tap,end)<5) click(tap.target);
		tap=null;
	};
}

function graph_canvas(select,previews)
{
	const canvas=$("map"),ctx=canvas.getContext("2d");
	let width,height,zoom,ox,oy,hover,frame,center,rings,names,columns;
	let ordered=[],edges=[],labels=[],pins=[],path,picking;
	function redraw()
	{
		if(!frame) frame=requestAnimationFrame(draw);
	}
	function resize()
	{
		if(!canvas.clientWidth || !canvas.clientHeight) return;
		const ratio=Math.min(devicePixelRatio,2);
		width=canvas.clientWidth;height=canvas.clientHeight;
		canvas.width=width*ratio;canvas.height=height*ratio;
		ctx.setTransform(ratio,0,0,ratio,0,0);
		zoom=1;
		const space=Math.max(60,height-100);
		ox=width/2;oy=space/2+6;
		if(path)
		{
			const step=Math.min(86,Math.max(1,height-80)/(ordered.length-1));
			ox=width<580?32:width*.38;
			oy=height/2-6;
			ordered.forEach((p,i)=>
			{
				p.u=0;
				p.v=step*(i-(ordered.length-1)/2);
			});
		}
		else if(center)
		{
			const count=Math.max(1,rings.length-1);
			const ry=Math.max(20,space/2-38),rx=Math.min(Math.max(ry*1.65,ox*.7),Math.max(30,ox-68));
			rings.forEach((ring,level)=>ring.forEach((p,i)=>
			{
				const angle=2*Math.PI*i/ring.length-Math.PI/2;
				p.u=rx*level/count*Math.cos(angle);
				p.v=ry*level/count*Math.sin(angle);
			}));
		}
		else if(columns)
		{
			columns.forEach((column,j)=>column.forEach((p,i)=>
			{
				p.u=width*(j?1:-1)*(width<520?.15:.21);
				p.v=(space-36)*((i+.5)/column.length-.5)+13;
			}));
		}
		else if(names)
		{
			names.forEach((group,j)=>group.forEach((p,i)=>
			{
				p.u=width*((i+.5)/group.length-.5);
				p.v=space*((j+.5)/names.length-.5)-18;
			}));
		}
		else if(ordered.length)
		{
			const x=ordered.map(p=>p.x),y=ordered.map(p=>p.y);
			const left=Math.min(...x),right=Math.max(...x),top=Math.min(...y),bottom=Math.max(...y);
			const factor=Math.min((width-60)/(right-left+1),Math.max(40,space-52)/(bottom-top+1));
			for(const p of ordered)
			{
				p.u=(p.x-(left+right)/2)*factor;
				p.v=(p.y-(top+bottom)/2)*factor;
			}
		}
		redraw();
	}
	function draw()
	{
		frame=null;
		if(!width) return;
		const style=getComputedStyle(canvas),color=v=>style.getPropertyValue("--"+v).trim();
		const colors={blue:color("blue"),gold:color("gold"),other:color("other")};
		ctx.clearRect(0,0,width,height);
		const radius=Math.min(2.7,Math.sqrt(zoom))*(ordered.length<100?1.35:Math.min(1,Math.max(.62,width/800)));
		for(const p of ordered)
		{
			p.sx=ox+p.u*zoom;p.sy=oy+p.v*zoom;
			p.active=path || !hover || p===hover || p===center || pins.includes(p);
			p.r=(2+Math.min(5,Math.sqrt(p.near.size)*.75))*radius;
		}
		const accent=color("accent"),focus=hover||center;
		for(const active of focus?[false,true]:[false])
		{
			ctx.beginPath();
			for(const [a,b] of edges)
			{
				if((a===focus||b===focus)!==active) continue;
				if(active) a.active=b.active=true;
				ctx.moveTo(a.sx,a.sy);ctx.lineTo(b.sx,b.sy);
			}
			ctx.strokeStyle=active || path?accent:color("wire");
			ctx.globalAlpha=active?.86:hover?.16:ordered.length<150?.92:.63;
			ctx.lineWidth=active?1.6:ordered.length<150?1.2:.85;ctx.stroke();
		}
		const visible=ordered.filter(p=>p.sx>=-20 && p.sx<width+20 && p.sy>=-20 && p.sy<height+20);
		for(const p of visible)
		{
			ctx.globalAlpha=p.active?1:.28;
			const marked=p===focus || p===center || pins.includes(p);
			ctx.fillStyle=marked?accent:colors[tone(p.n)];
			ctx.beginPath();ctx.arc(p.sx,p.sy,p.r,0,Math.PI*2);ctx.fill();
			if(marked)
			{
				ctx.globalAlpha=.22;ctx.beginPath();ctx.arc(p.sx,p.sy,p.r+7,0,Math.PI*2);ctx.fill();
			}
		}
		ctx.globalAlpha=1;
		ctx.lineJoin="round";ctx.lineWidth=4;
		ctx.strokeStyle=color("panel");ctx.fillStyle=color("ink");ctx.textAlign="center";
		labels=[];
		if(path)
		{
			const narrow=width<580;
			for(const p of visible)
			{
				const x=p.sx+19,y=p.sy+(narrow?-2:5);
				if(p!==hover && labels.some(b=>Math.abs(b.y-y)<(narrow?40:23))) continue;
				const index=ordered.indexOf(p);
				const role=index===0?"起点":index===ordered.length-1?"终点":String(index);
				const subject=role+" · "+course_title(p.key);
				ctx.font="13px system-ui, sans-serif";
				ctx.textAlign=narrow?"left":"right";
				ctx.fillStyle=color("muted");
				ctx.fillText(subject,narrow?x:p.sx-20,narrow?y+18:y);
				ctx.font="600 15px system-ui, sans-serif";
				ctx.textAlign="left";
				ctx.fillStyle=p===hover?accent:color("ink");
				const room=Math.max(60,width-x-(width<=600 && y>height-86?142:68)),title=p.n.title;
				let len=title.length;
				while(len>1 && ctx.measureText(title.slice(0,len)).width>room-14) len--;
				const text=len===title.length?title:title.slice(0,len)+"…";
				const w=ctx.measureText(text).width;
				ctx.fillText(text,x,y);
				labels.push({p,x:x+w/2,y,w});
			}
			return;
		}
		if(columns)
		{
			ctx.font="600 14px system-ui, sans-serif";
			ctx.fillStyle=accent;
			for(const [p] of columns)
			{
				const shift=width<520?Math.sign(p.u)*width*.1:0;
				ctx.fillText(course_title(p.key),p.sx+shift,oy-zoom*(height-132)/2,width*.46);
			}
			ctx.fillStyle=color("ink");
		}
		ctx.font=(width<550?"12":"13")+"px system-ui, sans-serif";
		if(hover || pins.length) visible.sort((a,b)=>Number(b===hover)-Number(a===hover)||Number(pins.includes(b))-Number(pins.includes(a)));
		for(const p of visible)
		{
			if(!p.active) continue;
			if(!hover && !columns && ordered.length>25 && labels.length>width*height/34000*radius) break;
			const title=p.n.title;
			if(columns)
			{
				const left=p.u<0,x=p.sx+(left?-14:14),y=p.sy+4;
				if(labels.some(b=>b.left===left && Math.abs(b.y-y)<16)) continue;
				ctx.textAlign=left?"right":"left";
				const room=(left?x:width-x)-7;
				let len=title.length;
				while(len && ctx.measureText(title.slice(0,len)).width>room) len--;
				if(!len) continue;
				const text=len===title.length?title:title.slice(0,len-1)+"…";
				const w=ctx.measureText(text).width;
				labels.push({p,left,x:x+(left?-w:w)/2,y,w});
				ctx.fillText(text,x,y);
				continue;
			}
			const text=title.length>20?title.slice(0,19)+"…":title;
			const w=ctx.measureText(text).width+8;
			const x=Math.max(w/2,Math.min(width-w/2,p.sx)),y=p.sy+p.r+17;
			if(labels.some(b=>Math.abs(b.x-x)<(w+b.w)/2 && Math.abs(b.y-y)<(names?40:22))) continue;
			labels.push({p,x,y,w});
			ctx.strokeText(text,x,y);ctx.fillText(text,x,y);
			if(names)
			{
				ctx.fillStyle=color("muted");
				ctx.fillText(course_title(p.key),x,y+18);
				ctx.fillStyle=color("ink");
			}
		}
	}
	function scale(k,x=width/2,y=height/2)
	{
		previews.dismiss();
		highlight(null);
		const next=Math.max(.35,Math.min(24,k*zoom));
		ox=x-(x-ox)*next/zoom;oy=y-(y-oy)*next/zoom;zoom=next;
		redraw();
	}
	function hit({x,y})
	{
		let best=null,d=Infinity;
		for(const p of ordered)
		{
			const dist=Math.hypot(p.sx-x,p.sy-y);
			if(dist<Math.max(p.r+4,10) && dist<d) {best=p;d=dist;}
		}
		return best || labels.find(b=>Math.abs(b.x-x)<=b.w/2 && y>=b.y-13 && y<=b.y+(names?22:4))?.p;
	}
	function highlight(p)
	{
		if(p===hover) return;
		hover=p;canvas.style.cursor=p?"pointer":"grab";redraw();
	}
	function anchor(p,event)
	{
		const y=canvas.getBoundingClientRect().top+p.sy;
		const label=columns?0:names?40:22;
		return new DOMRect(event.clientX,y-p.r-3,0,p.r*2+6+label);
	}
	function hover_node(p,event)
	{
		if(p===hover) return;
		highlight(p);
		if(!event) return;
		if(!p) return previews.point(canvas,null);
		previews.point(canvas,note_url(p.n.p),anchor(p,event));
	}
	function hold_node(p,event,consume)
	{
		previews.hold(event,canvas,note_url(p.n.p),anchor(p,event),consume);
	}
	gestures(canvas,(dx,dy)=>{ox+=dx;oy+=dy;redraw();},scale,hit,hover_node,hold_node,p=>
	{
		if(p && p===center) window.location.hash=note_url(p.n.p);
		else select(p);
	});
	const [plus,minus,reset]=$("zoom").children;
	plus.onclick=()=>scale(1.4);minus.onclick=()=>scale(1/1.4);reset.onclick=()=>path || picking?resize():select(null);
	new ResizeObserver(resize).observe(canvas);
	function display(nodes,links,{layers,duplicates,split,path:route,pins:marked})
	{
		const keep=picking && marked && ordered===nodes;
		ordered=nodes;edges=links;rings=layers;names=duplicates;
		path=route;
		picking=Boolean(marked);
		pins=marked || (path?[nodes[0],nodes.at(-1)]:[]);
		columns=null;
		if(split)
		{
			// Keep counterpart nodes close by using their first appearance in the pairs list.
			const sides=new Map();
			for(const p of new Set(links.flat()))
			{
				if(!sides.has(p.key)) sides.set(p.key,[]);
				sides.get(p.key).push(p);
			}
			if(sides.size===2) columns=[...sides.values()];
		}
		center=rings?.[0][0];
		highlight(null);
		if(keep) redraw();
		else resize();
	}
	return {redraw,display,highlight};
}

export function full_graph(notes,layouts,link,icon,previews)
{
	const mode=$("mode"),course=$("course"),picker=$("courses"),options=$("options");
	const find=$("find"),matches=$("matches"),selection=$("selection");
	const panel=$("comparison"),pairs=$("pairs"),levels=$("levels");
	const [less,more]=$("depth").querySelectorAll("button");
	const map=graph_canvas(p=>routes.active?routes.choose(p):select(p),previews);
	const routes=path_panel(map,link,previews);
	let scope,chosen,depth=1,tab="cross",overview,entry;
	$("paths").disabled=false;
	$("paths").onclick=()=>
	{
		const start=chosen,open=!routes.active;
		compare(false);
		if(open) routes.open(scope,start);
	};
	$("close-path").onclick=()=>$("paths").click();
	function select(p)
	{
		previews.dismiss();
		chosen=p;
		selection.hidden=!p;
		let nodes=scope.ordered,edges=scope.edges,rings,names;
		const split=!p && !panel.hidden && tab==="cross";
		if(!panel.hidden)
		{
			for(const row of pairs.querySelectorAll("button"))
				row.classList.toggle("here",Boolean(p && Number(row.dataset.id)===p.id));
			if(!p)
			{
				const members=new Set(scope[tab].flat());
				nodes=nodes.filter(q=>members.has(q));
				if(tab==="same") names=scope.same;
				edges=names?edges.filter(([a,b])=>members.has(a)&&members.has(b)):scope.cross;
			}
		}
		if(p)
		{
			rings=neighborhood(p,depth);
			nodes=rings.flat();
			const members=new Set(nodes);
			edges=edges.filter(([a,b])=>members.has(a)&&members.has(b));
			const close=document.createElement("button"),info=document.createElement("small"),a=link(p.n);
			a.insertAdjacentHTML("beforeend",icon("external"));
			close.title="取消选中";close.innerHTML=icon("x");close.onclick=()=>select(null);
			info.textContent=course_title(p.key)+" · "+depth+" 层内 "+(nodes.length-1)+" 个关联节点";
			info.title=rings.slice(1).map((ring,i)=>"第 "+(i+1)+" 层："+ring.length).join("　");
			selection.replaceChildren(close,info,a);
			more.disabled=!rings.at(-1).some(q=>[...q.near].some(v=>!members.has(v)));
			if(find.value!==p.n.title) find.value="";
		}
		else
		{
			overview=nodes;
			more.disabled=depth>=Number(levels.max);
			find.value="";
		}
		less.disabled=depth===1;
		matches.hidden=true;
		$("count").textContent=nodes.length.toLocaleString("en-US")+" 个节点 · "+edges.length.toLocaleString("en-US")+" 条连线";
		$("stats").querySelector("span:last-child").hidden=mode.value==="core";
		$("empty").hidden=nodes.length>0;
		$("zoom").hidden=!nodes.length;
		if(!nodes.length) $("empty").textContent=$("compare-picked").disabled?"再选一门课进行对照":tab==="cross"?"所选课程之间没有直接引用":"所选课程之间没有同名笔记";
		map.display(nodes,edges,{layers:rings,duplicates:names,split});
	}
	function set_depth(value)
	{
		depth=Math.max(1,Math.min(Number(levels.max),Math.floor(value)||1));
		levels.value=depth;
		if(chosen) select(chosen);
		else
		{
			less.disabled=depth===1;
			more.disabled=depth>=Number(levels.max);
		}
	}
	less.onclick=()=>set_depth(depth-1);
	more.onclick=()=>set_depth(depth+1);
	levels.onchange=()=>set_depth(levels.valueAsNumber);
	levels.onkeydown=e=>{if(e.key==="Enter") levels.blur();};

	function compare(active)
	{
		if(routes.active) routes.close();
		panel.hidden=!active;
		$("compare").setAttribute("aria-pressed",active);
		if(active)
		{
			for(const key of ["cross","same"])
			{
				$(key).setAttribute("aria-pressed",key===tab);
				$(key).querySelector("span").textContent=scope[key].length;
			}
			$("comparison-info").textContent=tab==="cross"?"互引计一次。点任一端展开连接。":"按标题分组。点一篇查看它的连接。";
			pairs.replaceChildren();
			for(const group of scope[tab])
			{
				const box=document.createElement("div");
				for(const p of group)
				{
					const row=document.createElement("button"),title=document.createElement("span"),subject=document.createElement("small");
					row.className=tone(p.n);
					row.dataset.id=p.id;
					row.dataset.preview=note_url(p.n.p);
					row.title=p.n.p;
					const duplicate=tab==="same" && group.some(q=>q!==p && q.key===p.key);
					title.textContent=p.n.title+(duplicate?" · "+p.n.p.split("/").at(-2):"");
					subject.textContent=course_title(p.key);
					row.append(title,subject);
					row.onclick=()=>select(p);
					row.onpointerenter=e=>{if(!chosen && e.pointerType==="mouse") map.highlight(p);};
					row.onpointerleave=()=>map.highlight(null);
					box.append(row);
				}
				pairs.append(box);
			}
			pairs.scrollTop=0;
		}
		select(null);
	}
	$("cross").onclick=()=>{tab="cross";compare(true);};
	$("same").onclick=()=>{tab="same";compare(true);};
	$("close-compare").onclick=()=>compare(false);
	function menu(open)
	{
		picker.hidden=!open;
		course.setAttribute("aria-expanded",open);
		matches.hidden=true;
	}
	course.onclick=()=>menu(picker.hidden);
	$("done").onclick=()=>
	{
		menu(false);
		if(!panel.hidden && $("compare-picked").disabled) compare(false);
	};
	$("compare-picked").onclick=()=>{menu(false);compare(true);};
	$("compare").onclick=()=>
	{
		if(panel.hidden && $("compare-picked").disabled) menu(true);
		else compare(panel.hidden);
	};
	document.addEventListener("pointerdown",e=>
	{
		if(!picker.hidden && !e.target.closest("#picker")) menu(false);
		if(!matches.hidden && !e.target.closest(".locate,#peek")) matches.hidden=true;
	});
	$("graph").addEventListener("keydown",e=>
	{
		if(e.key!=="Escape" || e.defaultPrevented) return;
		if(!picker.hidden) {menu(false);course.focus();}
		else if(!matches.hidden) matches.hidden=true;
		else if(routes.active) compare(false);
		else if(chosen) select(null);
		else if(!panel.hidden) compare(false);
	});
	function update()
	{
		const selected=new Set([...options.querySelectorAll(":checked")].map(box=>box.value));
		const labels=[...selected].map(course_title);
		course.querySelector("span").textContent=!labels.length?"全部课程":labels.length<3?labels.join(" · "):"已选 "+labels.length+" 门";
		course.title=labels.join("、")||"选择课程，可多选";
		$("compare-picked").disabled=selected.size===1;
		$("compare-picked").textContent=selected.size===1?"再选一门课":"跨课对照";
		scope=network(notes,layouts[mode.value],selected);
		levels.max=Math.max(1,scope.points.size-1);
		levels.value=depth=Math.min(depth,Number(levels.max));
		if(routes.active)
		{
			select(null);
			routes.refresh(scope);
		}
		else compare(!panel.hidden);
	}
	options.onchange=update;
	$("clear-courses").onclick=()=>
	{
		for(const box of options.querySelectorAll("input")) box.checked=false;
		update();
	};
	function courses()
	{
		const counts=new Map();
		for(const [id] of layouts[mode.value])
		{
			const key=course_key(notes[id]);
			counts.set(key,(counts.get(key)||0)+1);
		}
		options.replaceChildren();
		for(const [key,count] of counts)
		{
			const row=document.createElement("label"),box=document.createElement("input"),num=document.createElement("small");
			box.type="checkbox";box.value=key;
			num.textContent=count;
			row.append(box,course_title(key),num);
			options.append(row);
		}
		update();
	}
	mode.onchange=courses;
	function locate()
	{
		const q=normalize(find.value).trim();
		matches.hidden=!q;
		matches.replaceChildren();
		if(!q) return;
		const hits=overview.filter(p=>p.n.name.includes(q)||normalize(p.n.aliases).includes(q));
		hits.sort((a,b)=>a.n.title.length-b.n.title.length);
		const seen=new Set(),duplicates=new Set();
		for(const p of hits)
		{
			const key=p.key+"/"+p.n.name;
			if(seen.has(key)) duplicates.add(key);
			seen.add(key);
		}
		for(const p of hits.slice(0,routes.active?hits.length:10))
		{
			const row=document.createElement("button");
			row.dataset.preview=note_url(p.n.p);
			row.textContent=p.n.title+" · "+course_title(p.key)+(duplicates.has(p.key+"/"+p.n.name)?" · "+p.n.p.split("/").at(-2):"");
			row.title=p.n.p;
			row.onclick=()=>
			{
				if(routes.active) routes.choose(p,true);
				else {find.value=p.n.title;select(p);}
			};
			matches.append(row);
		}
		if(!hits.length) matches.textContent="当前范围内没有匹配的节点";
	}
	find.oninput=find.onfocus=locate;
	find.onkeydown=e=>{if(e.key==="Enter" && !e.isComposing) matches.firstElementChild?.click();};
	return {redraw:map.redraw,open(n,key)
	{
		menu(false);
		if(routes.active && entry===key) return map.redraw();
		if(routes.active) routes.close();
		entry=key;
		panel.hidden=true;
		tab="cross";
		mode.value=n&&!n.kind?"all":"core";
		courses();
		if(n) select(scope.points.get(n.id));
	}};
}
