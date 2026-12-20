import {note_url,normalize} from "./common.js";
import {locate_titles} from "./search.js";
import {append_uses,uses} from "./usage.js";
import {course_key,course_order,title as course_title,note_tone as tone} from "./reading.js";
import {path_panel} from "./routes.js";
import {arrange_bundle,draw_bundle,label_position,motion_tile,map_lines,outside} from "./atlas.js";
import {pointer_intent} from "./peek.js";
import {ease,mix,phase} from "./map-motion.js";

const $=id=>document.getElementById(id);
const adjacent=n=>new Set([...n.links,...n.back]);
// The index records citations. The graph points from a source to its uses.
const steps=(n,direction)=>direction==="out"?n.in:direction==="in"?n.out:n.links;
const svg=(tag,attributes,text)=>
{
	const node=document.createElementNS("http://www.w3.org/2000/svg",tag);
	for(const [key,v] of Object.entries(attributes)) node.setAttribute(key,v);
	if(text) node.textContent=text;
	return node;
};
export function direction_controls(change)
{
	const choices=[
		["both","无向","关联","查看所有相连的笔记","M4 8h12"],
		["out","向外","推演","从这里出发，看哪些结论用到了它","M4 8h12m-5-5 5 5-5 5"],
		["in","向内","溯源","回到这一步用到的定义和结论","M16 8H4m5-5-5 5 5 5"]
	];
	const buttons=[];
	for(const group of document.querySelectorAll(".direction"))
	{
		for(const [key,label,suffix,hint,d] of choices)
		{
			const button=document.createElement("button"),tail=document.createElement("span");
			button.dataset.direction=key;
			button.title=hint;
			button.setAttribute("aria-label",label+suffix);
			button.setAttribute("aria-pressed",key==="both");
			const line=svg("svg",{viewBox:"0 0 20 16","aria-hidden":"true"});
			line.append(svg("path",{d}));
			if(key!=="in") line.append(svg("circle",{cx:3,cy:8,r:2}));
			if(key!=="out") line.append(svg("circle",{cx:17,cy:8,r:2}));
			tail.textContent=suffix;
			button.append(line,label,tail);
			button.onclick=()=>
			{
				if(button.getAttribute("aria-pressed")==="true") return;
				for(const item of buttons) item.setAttribute("aria-pressed",item.dataset.direction===key);
				change(key);
			};
			group.append(button);
			buttons.push(button);
		}
	}
}

// Leave the tip just outside the target circle, in screen coordinates.
function tip(x,y,u,v,r,size)
{
	const len=Math.hypot(u-x,v-y);
	const dx=(u-x)/len,dy=(v-y)/len;
	u-=dx*(r+2);v-=dy*(r+2);
	const a=u-dx*size,b=v-dy*size,w=size*.48;
	return [u,v,a-dy*w,b+dx*w,a+dy*w,b-dx*w];
}

export function local_graph(n,notes,box,direction)
{
	const include=i=>!n.kind||notes[i].kind;
	const directed=direction!=="both";
	const ids=[...(directed?steps(n,direction):adjacent(n))].filter(include);
	box.parentNode.hidden=![...adjacent(n)].some(include);
	const count=$("mini-count");
	count.hidden=!directed||!ids.length;
	count.href=$("expand").href;
	count.textContent=(direction==="out"?"有 "+ids.length+" 篇笔记用到它":"本篇用到 "+ids.length+" 篇笔记")+" · 展开查看";
	if(!ids.length)
	{
		const type=n.kind?"结构化笔记":"笔记";
		box.textContent=direction==="out"?"暂无其他"+type+"用到本篇":"本篇未引用其他"+type;
		return;
	}
	const points=new Map([[n.id,[132,98]]]);
	const positions=[[65,49],[189,36],[212,136],[65,148],[118,23],[40,102],[171,172],[233,72],[153,49],[102,165],[185,105],[84,79]];
	if(directed)
	{
		const size=Math.min(ids.length,16);
		positions.length=0;
		for(let i=0;i<size;i++)
		{
			const angle=2*Math.PI*i/size-Math.PI/2;
			positions.push([132+94*Math.cos(angle),98+68*Math.sin(angle)]);
		}
	}
	ids.slice(0,positions.length).forEach((id,i)=>points.set(id,positions[i]));
	const shell=[[14,34],[42,20],[15,78],[19,143],[39,185],[77,190],[99,4],[178,5],[236,24],[258,51],[257,120],[235,176],[202,193],[139,187]];
	if(!directed) for(const [x,y] of shell)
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
	function wire(a,b,attrs)
	{
		const line=svg("line",attrs),ref=uses(notes[a],notes[b],direction)[0];
		if(!ref) return scene.append(line);
		const link=svg("a",{href:ref.hash,class:"usage-wire","aria-label":ref.from.title+" 中引用 "+ref.to.title+" 的段落"});
		link.append(svg("path",{d:"M"+attrs.x1+" "+attrs.y1+"L"+attrs.x2+" "+attrs.y2}),line);
		scene.append(link);
	}
	const dim=id=>id!==n.id&&!ids.includes(id);
	$("mini-other").hidden=![...points.keys()].some(id=>id!==n.id && tone(notes[id])==="other");
	$("mini-other").textContent=n.kind?"条目":"其他";
	const radius=id=>id===n.id?10:dim(id)?3.3:5+Math.min(2,notes[id].links.length/9);
	const size=points.size-1;
	const labels=directed && size>4?[1,3,5,7].map(i=>Math.round(i*size/8)):[0,1,2,3];
	for(const [id,[x,y]] of points)
	{
		if(directed)
		{
			if(id===n.id) continue;
			const [u,v]=points.get(n.id);
			wire(n.id,id,{x1:x,y1:y,x2:u,y2:v,class:"spoke"});
			const arrow=direction==="out"?tip(u,v,x,y,radius(id),6):tip(x,y,u,v,radius(n.id),6);
			scene.append(svg("polygon",{points:arrow}));
			continue;
		}
		for(const other of adjacent(notes[id]))
		{
			if(other>=id||!points.has(other)) continue;
			const [u,v]=points.get(other);
			if(dim(id)&&dim(other)&&Math.hypot(x-u,y-v)>86) continue;
			wire(id,other,{x1:x,y1:y,x2:u,y2:v,opacity:dim(id)||dim(other)?.33:id===n.id||other===n.id?1:.6});
		}
	}
	for(const [id,[x,y]] of [...points].reverse())
	{
		const node=notes[id],center=id===n.id;
		const hash=note_url(node.p);
		const a=svg("a",{href:center?$("expand").hash:hash,"data-preview":hash,"aria-label":node.title,class:center?"center":tone(node),opacity:dim(id)?.53:1});
		if(center) a.append(svg("circle",{cx:x,cy:y,r:16,opacity:.17}));
		a.append(svg("circle",{cx:x,cy:y,r:radius(id)}));
		const index=ids.indexOf(id);
		if(center||labels.includes(index))
		{
			const max=center?13:7;
			const title=node.title.length>max?node.title.slice(0,max-1)+"…":node.title;
			let tx=x,ty=y+(center?26:19);
			if(directed)
			{
				tx=Math.min(219,Math.max(x,45));
				ty=center?y+36:y<98?y-12:y+19;
				if(!center && size>4) ty=y<98?24:184;
			}
			a.append(svg("text",{x:tx,y:ty},title));
		}
		scene.append(a);
	}
	box.replaceChildren(scene);
}

// Filter first: a path must not pass through a hidden course or a hidden note.
export function network(notes,layout,selected,direction="both")
{
	const points=new Map(),edges=[],cross=[],titles=new Map();
	for(const [id,x,y] of layout)
	{
		const n=notes[id],key=course_key(n);
		if(selected.size && !selected.has(key)) continue;
		const p={id,x,y,n,key,tone:tone(n),near:new Set()};
		points.set(id,p);
		const name=normalize(n.title).replace(/\s/g,"");
		if(!titles.has(name)) titles.set(name,[]);
		titles.get(name).push(p);
	}
	for(const p of points.values()) for(const id of steps(p.n,direction))
	{
		const q=points.get(id);
		if(!q || p===q || p.near.has(q)) continue;
		p.near.add(q);
		if(direction==="both") q.near.add(p);
		else if(q.near.has(p)) continue;
		edges.push([p,q]);
		if(p.key!==q.key) cross.push([p,q]);
	}
	const same=[...titles.values()].filter(group=>group.some(p=>p.key!==group[0].key));
	const ordered=[...points.values()].sort((a,b)=>b.near.size-a.near.size);
	return {points,ordered,edges,cross,same,direction};
}

export function course_pairs(scope,base)
{
	if(scope.direction==="both") return scope.cross;
	const pairs=[];
	for(const [a,b] of scope.cross)
	{
		if(a.key===base && a.near.has(b)) pairs.push([a,b]);
		if(b.key===base && b.near.has(a)) pairs.push([b,a]);
	}
	return pairs;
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

// Order pairs by traversal, even when following the arrows backwards.
// Keep every parent in the preceding ring, not just the first to reach a note.
export function layer_edges(rings)
{
	const edges=[];
	for(let i=1;i<rings.length;i++)
	{
		const next=new Set(rings[i]);
		for(const p of rings[i-1]) for(const q of p.near)
		{
			if(next.has(q)) edges.push([p,q]);
		}
	}
	return edges;
}

// Work only with the displayed edges. In either directed mode layer_edges
// orders them from the center outwards, so one reverse pass finds all parents.
export function path_highlighter(center,edges,direction)
{
	if(direction!=="both") return target=>
	{
		const nodes=new Set([target]);
		for(let i=edges.length-1;i>=0;i--)
		{
			const [p,q]=edges[i];
			if(nodes.has(q)) nodes.add(p);
		}
		return nodes;
	};

	// Keep the first shortest route in display order. A chord between
	// nonconsecutive vertices would shorten it, so the induced edges are
	// exactly this route, even inside a dense cluster.
	const neighbors=new Map([[center,[]]]);
	for(const [p,q] of edges)
	{
		if(!neighbors.has(p)) neighbors.set(p,[]);
		if(!neighbors.has(q)) neighbors.set(q,[]);
		neighbors.get(p).push(q);
		neighbors.get(q).push(p);
	}
	const parent=new Map([[center,null]]);
	for(const p of parent.keys())
	{
		for(const q of neighbors.get(p))
			if(!parent.has(q)) parent.set(q,p);
	}
	return target=>
	{
		const nodes=new Set();
		for(let p=target;parent.has(p);p=parent.get(p)) nodes.add(p);
		return nodes;
	};
}

// Keep branches sharing a deeper note next to each other. This avoids
// sending the extra parent links across the center of the diagram.
function branch_order(center,edges)
{
	const roots=new Map(),links=new Map();
	for(const [p,q] of edges)
	{
		if(p===center)
		{
			roots.set(q,q);links.set(q,new Map());
			continue;
		}
		const a=roots.get(p),b=roots.get(q);
		if(!b) roots.set(q,a);
		else if(a!==b)
		{
			for(const [x,y] of [[a,b],[b,a]]) links.get(x).set(y,(links.get(x).get(y)||0)+1);
		}
	}
	const order=new Set();
	for(let p of [...links.keys()].sort((a,b)=>links.get(a).size-links.get(b).size))
	{
		while(p && !order.has(p))
		{
			order.add(p);
			const ranked=[...links.get(p)].sort((a,b)=>b[1]-a[1]);
			p=ranked.find(([q])=>!order.has(q))?.[0];
		}
	}
	return order;
}

// Give each branch a sector proportional to its leaf count. A shared node
// uses its first parent for placement only; its other edges stay visible.
function branch_angles(center,edges)
{
	let parent=new Map();
	const leaves=new Map(),angles=new Map([[center,0]]);
	for(const [p,q] of edges) if(!parent.has(q)) parent.set(q,p);
	if(edges.length>parent.size)
	{
		const order=branch_order(center,edges);
		const sorted=new Map();
		for(const q of order) sorted.set(q,center);
		for(const [q,p] of parent) sorted.set(q,p);
		parent=sorted;
	}
	for(const [q,p] of [...parent].reverse())
		leaves.set(p,(leaves.get(p)||0)+(leaves.get(q)||1));
	const step=2*Math.PI/(leaves.get(center)||1);
	const start=new Map([[center,-Math.PI/2-step/2]]);
	for(const [q,p] of parent)
	{
		const left=start.get(p),span=step*(leaves.get(q)||1);
		angles.set(q,left+span/2);
		start.set(q,left);
		start.set(p,left+span);
	}
	return angles;
}

// Use screen pixels, not map units. At a crossing it is better to wait for
// the pointer to move onto one distinct line than to show the wrong proof.
export function nearest_wire(edges,x,y,margin)
{
	let best,first=Infinity,second=Infinity;
	for(const edge of edges)
	{
		const [a,b]=edge;
		if(x<Math.min(a.sx,b.sx)-margin || x>Math.max(a.sx,b.sx)+margin ||
			y<Math.min(a.sy,b.sy)-margin || y>Math.max(a.sy,b.sy)+margin) continue;
		const u=b.sx-a.sx,v=b.sy-a.sy,d=u*u+v*v;
		const t=((x-a.sx)*u+(y-a.sy)*v)/d;
		if(!(t>0 && t<1)) continue;
		const dist=Math.abs((x-a.sx)*v-(y-a.sy)*u)/Math.sqrt(d);
		if(dist<first) {second=first;first=dist;best=edge;}
		else if(dist<second) second=dist;
	}
	return first<margin && second-first>1.5?best:null;
}

export function gestures(canvas,{pan,zoom_at,finish,hit,hover,hold,click,bounds=canvas})
{
	const fingers=new Map();
	let tap;
	function location(e)
	{
		const box=bounds.getBoundingClientRect();
		return {x:e.clientX-box.left,y:e.clientY-box.top};
	}
	const distance=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
	canvas.onpointerdown=e=>
	{
		if(e.button!==0) return;
		canvas.setPointerCapture(e.pointerId);
		const point=location(e);
		fingers.set(e.pointerId,point);
		tap=fingers.size===1?{...point,target:hit(point,e.pointerType==="touch")}:null;
		if(e.pointerType==="touch" && tap)
		{
			// Keep the path until a blank tap or a drag is confirmed.
			if(!tap.target) return;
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
		if(tap && distance(tap,b)>=5)
		{
			tap=null;
			hover(null);
		}
		if(tap && e.pointerType==="touch") return;
		fingers.set(e.pointerId,b);
		if(fingers.size===1) pan(b.x-a.x,b.y-a.y);
		if(fingers.size!==2) return;
		// Anchor the world point under the old midpoint to the new midpoint.
		const other=[...fingers.values()].find(p=>p!==b);
		const before=distance(a,other),after=distance(b,other);
		if(before>1 && after>1) zoom_at(after/before,(a.x+other.x)/2,(a.y+other.y)/2);
		pan((b.x-a.x)/2,(b.y-a.y)/2);
	};
	function release(e)
	{
		if(!fingers.delete(e.pointerId)) return false;
		if(!fingers.size) finish();
		return true;
	}
	// A touch pointer leaves automatically on lift. Its held path stays
	// visible while the reader uses the preview or saves the note.
	canvas.onpointerleave=e=>{if(e.pointerType!=="touch") hover(null);};
	canvas.onpointercancel=canvas.onlostpointercapture=e=>
	{
		if(release(e)) tap=null;
	};
	canvas.onpointerup=e=>
	{
		if(!release(e)) return;
		const end=location(e);
		if(tap && !tap.held && distance(tap,end)<5) click(tap.target,e.pointerType==="touch");
		tap=null;
	};
}

// Resizing the bitmap or restoring a lost context resets the transform.
// Clear in device pixels, then draw and hit-test in CSS pixels.
export function begin_frame(ctx,width,height,ratio)
{
	const canvas=ctx.canvas,w=Math.round(width*ratio),h=Math.round(height*ratio);
	if(canvas.width!==w) canvas.width=w;
	if(canvas.height!==h) canvas.height=h;
	ctx.resetTransform();
	ctx.clearRect(0,0,w,h);
	ctx.setTransform(w/width,0,0,h/height,0,0);
}

function graph_canvas(select,previews)
{
	const canvas=$("map"),ctx=canvas.getContext("2d");
	const aim=$("aim"),overlay=document.createElement("canvas");
	overlay.className="map-fade";
	overlay.setAttribute("aria-hidden","true");
	const reduced=matchMedia("(prefers-reduced-motion: reduce)");
	let width,height,zoom,ox,oy,hover,frame,center,rings,angles,names,columns;
	let ordered=[],edges=[],labels=[],pins=[],path,picking,direction,trace,trail;
	let bundle,row,home,camera,motion,flight,glow,fade,tile,settle,preferred;
	let pointed,href,active_row,lit_wire;
	const node_pause=pointer_intent(110,p=>
	{
		aim.hidden=true;
		if(Array.isArray(p)) {lit_wire=p;return redraw();}
		highlight(p);
	});
	const row_pause=pointer_intent(110,apply=>
	{
		active_row=apply;
		apply(true);
	});
	function redraw()
	{
		if(!frame) frame=requestAnimationFrame(draw);
	}
	// Store the camera independently of a selection. A change in traversal
	// direction does not change the coordinates of the underlying full map.
	function remember()
	{
		if(home && width) camera={home,zoom,x:ox-width/2,y:oy-height/2};
	}
	function resize(keep=false)
	{
		if(!canvas.clientWidth || !canvas.clientHeight) return;
		const same=width===canvas.clientWidth && height===canvas.clientHeight;
		width=canvas.clientWidth;height=canvas.clientHeight;
		const space=Math.max(60,height-100);
		if(!keep || !same)
		{
			zoom=1;ox=width/2;oy=space/2+6;
			if(home && camera?.home===home)
			{
				zoom=camera.zoom;ox=width/2+camera.x;oy=height/2+camera.y;
			}
		}
		if(bundle)
		{
			const space=width<=600?height-56:height;
			ox=width/2;oy=space/2;
			arrange_bundle(bundle,width,space,direction);
		}
		else if(path)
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
			const ry=Math.max(20,space/2-38),rx=Math.min(Math.max(ry*1.65,width*.35),Math.max(30,width/2-68));
			rings.forEach((ring,level)=>ring.forEach((p,i)=>
			{
				p.level=level;
				let angle=angles?angles.get(p):2*Math.PI*i/ring.length-Math.PI/2;
				// A highlighted diameter would look like two links to the center.
				const half=ring.length/2;
				if(trace && !angles && Number.isInteger(half) && p.near.has(ring[(i+half)%ring.length]))
					angle+=(i<half?1:-1)*Math.PI/(3*ring.length);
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
			const fx=(width-64)/(right-left+1),fy=Math.max(40,space-50)/(bottom-top+1);
			const factor=Math.min(fx,fy);
			for(const p of ordered)
			{
				p.u=(p.x-(left+right)/2)*Math.min(fx,factor*1.34);
				p.v=(p.y-(top+bottom)/2)*Math.min(fy,factor*1.25);
			}
		}
		redraw();
	}
	function clear_tile()
	{
		clearTimeout(settle);
		if(tile)
		{
			tile.bitmap.remove();
			tile.bitmap.width=1;
			canvas.style.opacity="";
		}
		settle=tile=null;
	}
	function finish()
	{
		if(!settle) return;
		clearTimeout(settle);
		settle=null;
		redraw();
	}
	function interact(dragging=false)
	{
		motion=flight=glow=null;
		stop_fade();
		if(ordered.length>240 && !columns && !names && !path && !bundle)
		{
			clearTimeout(settle);
			// A slow touch frame is not the end of a pinch. Restore detail on
			// release, or if the reader holds still without lifting a finger.
			settle=setTimeout(finish,dragging?350:110);
		}
		redraw();
	}
	// Reuse one snapshot at CSS resolution instead of redrawing thousands of
	// edges each frame. Its opaque, aligned backdrop prevents a mid-fade flash.
	function stop_fade()
	{
		if(!fade) return;
		fade.cancel();
		fade=null;
		overlay.remove();
	}
	function dissolve(duration=190)
	{
		stop_fade();
		if(overlay.width!==width) overlay.width=width;
		if(overlay.height!==height) overlay.height=height;
		const snapshot=overlay.getContext("2d");
		snapshot.clearRect(0,0,width,height);
		snapshot.drawImage(canvas,0,0,width,height);
		const viewport=canvas.parentElement;
		overlay.style.backgroundPosition=-viewport.offsetLeft+"px "+(-viewport.offsetTop)+"px";
		canvas.after(overlay);
		fade=overlay.animate([{opacity:1},{opacity:0}],{duration,easing:"ease-out",fill:"forwards"});
		fade.onfinish=stop_fade;
	}
	function draw(now)
	{
		frame=null;
		if(!width || !canvas.clientWidth) return;
		if(flight)
		{
			const {from,to,start,ms}=flight,t=reduced.matches?1:ease((now-start)/ms);
			zoom=mix(from.zoom,to.zoom,t);ox=mix(from.x,to.x,t);oy=mix(from.y,to.y,t);
			if(t<1) redraw();
			else flight=null;
		}
		const style=getComputedStyle(canvas),color=v=>style.getPropertyValue("--"+v).trim();
		const colors={blue:color("blue"),gold:color("gold"),other:color("other")};
		const dense=ordered.length>240 && !center && !columns && !names && !path && !bundle;
		const radius=Math.min(2.7,Math.sqrt(zoom))*(ordered.length<100?1.35:Math.min(1,Math.max(.62,width/800)))*(dense ? .78 : 1);
		const progress=motion&&!reduced.matches?Math.min(1,Math.max(0,(now-motion.start)/motion.duration)):1;
		const t=ease(progress);
		const light=glow&&!reduced.matches?phase((now-glow.start)/145,0,1):1;
		const dim=glow?glow.from+(Number(!!hover)-glow.from)*light:Number(!!hover);
		if(progress<1 || light<1) redraw();
		if(light===1) glow=null;
		for(const p of ordered)
		{
			p.sx=ox+p.u*zoom;p.sy=oy+p.v*zoom;
			const from=motion?.from.get(p.n.p);
			if(from && t<1)
			{
				p.sx+=(from.x-p.sx)*(1-t);
				p.sy+=(from.y-p.sy)*(1-t);
			}
			p.active=trail?trail.has(p):path || !hover || p===hover || p===center || pins.includes(p);
			const end=(2+Math.min(5,Math.sqrt(p.near.size)*.75))*radius;
			p.r=from?mix(from.fresh ? .3*end : from.r,end,t):end;
		}
		labels=[];
		const ratio=Math.min(devicePixelRatio,2);
		if(settle||flight&&dense)
		{
			tile=motion_tile(tile,ordered,edges,width,height,zoom,ox,oy,color,center,ratio);
			const {bitmap,k,dx,dy}=tile;
			if(!bitmap.isConnected)
			{
				bitmap.className="gesture-layer";
				bitmap.setAttribute("aria-hidden","true");
				canvas.after(bitmap);
				canvas.style.opacity="0";
			}
			bitmap.style.transform="translate3d("+dx+"px,"+dy+"px,0) scale("+k+")";
			return;
		}
		if(tile) clear_tile();
		begin_frame(ctx,width,height,ratio);
		if(progress===1) motion=null;
		if(bundle) return draw_bundle(ctx,bundle,hover,row,zoom,direction,color,labels,lit_wire);
		const background=map_lines(color,ordered.length,zoom,ratio,dim);
		if(motion?.leaving.length)
		{
			ctx.globalAlpha=1-t;
			ctx.strokeStyle=background?.stroke||color("wire");ctx.lineWidth=background?.width??1;
			for(const {x,y,parent,r,kind} of motion.leaving)
			{
				const u=x+(parent.sx-x)*t,v=y+(parent.sy-y)*t;
				ctx.beginPath();ctx.moveTo(parent.sx,parent.sy);ctx.lineTo(u,v);ctx.stroke();
				ctx.beginPath();ctx.arc(u,v,r*(1-t),0,Math.PI*2);ctx.fillStyle=colors[kind];ctx.fill();
			}
			ctx.globalAlpha=1;
		}
		const accent=color("accent"),ink=color("ink"),focus=hover||center,directed=direction!=="both";
		const avoid=[];
		for(const active of focus?[false,true]:[false])
		{
			const arrows=[];
			const prominent=active||path||rings||ordered.length<150;
			const strong=trail && active;
			const sparse=dense && !active && zoom<2.5;
			const cells=new Set(),sizeHint=Math.max(10,26/zoom);
			const opacity=dense?Math.min(.65,.36*zoom):ordered.length<150 ? .91 : .63;
			const wire=active||path?null:background;
			const alpha=strong?1:(active||path) ? .88 : opacity*(1-.33*dim);
			ctx.strokeStyle=active||path?accent:wire?.stroke||color("wire");
			ctx.globalAlpha=wire?1:alpha;
			ctx.lineWidth=wire?.width??(strong?2.5:active?1.75:ordered.length<150?1.2:.85);
			let lines=0;
			ctx.beginPath();
			for(const [a,b] of edges)
			{
				const dual=directed && !path && !rings && b.near.has(a);
				const lit=trail?a.active&&b.active:a===focus||b===focus&&(!directed||dual||!!rings);
				if(lit!==active || outside(a,b,-10,-10,width+10,height+10)) continue;
				if(active) a.active=b.active=true;
				if(strong && directed && light<1)
				{
					const out=direction==="out",s=out?a:b,e=out?b:a;
					const layer=out?a.level:hover.level-b.level;
					const amount=Math.max(0,Math.min(1,light*hover.level-layer));
					ctx.moveTo(s.sx,s.sy);ctx.lineTo(s.sx+(e.sx-s.sx)*amount,s.sy+(e.sy-s.sy)*amount);
					if(amount<1) continue;
				}
				else {ctx.moveTo(a.sx,a.sy);ctx.lineTo(b.sx,b.sy);}
				if(++lines%192===0) {ctx.stroke();ctx.beginPath();}
				if(!directed) continue;
				const space=Math.hypot(a.sx-b.sx,a.sy-b.sy)-a.r-b.r;
				if(sparse)
				{
					if(space<32/zoom) continue;
					const target=direction==="in"?a:b;
					const cell=Math.floor(target.sx/sizeHint)+65536*Math.floor(target.sy/sizeHint);
					if(cells.has(cell)) continue;
					cells.add(cell);
				}
				const size=Math.min(trail&&active?10:prominent?8:6,(space-3)/(dual?2.5:1.5));
				if(size<3) continue;
				if(direction==="out"||dual) arrows.push(tip(a.sx,a.sy,b.sx,b.sy,b.r,size));
				if(direction==="in"||dual)
				{
					// Inward branches converge on the same dot. Leave space
					// between their arrowheads and the label at the junction.
					const gap=rings?Math.max(0,space-size-4)*.35:0;
					arrows.push(tip(b.sx,b.sy,a.sx,a.sy,a.r+gap,size));
				}
			}
			ctx.stroke();
			if(!arrows.length) continue;
			// Arrowheads keep their own contrast over background lines.
			ctx.globalAlpha=alpha;
			ctx.fillStyle=active||path?accent:color("map-arrow");
			if(!prominent) ctx.globalAlpha*=Math.min(1,zoom*.85);
			ctx.beginPath();
			for(const [x,y,u,v,s,t] of arrows)
			{
				if(prominent && !dense && avoid.length<250) avoid.push({x:(x+u+s)/3,y:(y+v+t)/3,r:5});
				ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.lineTo(s,t);ctx.closePath();
			}
			ctx.fill();
		}
		if(lit_wire)
		{
			const [a,b]=lit_wire;
			ctx.strokeStyle=accent;ctx.lineWidth=2;ctx.globalAlpha=.82;
			ctx.beginPath();ctx.moveTo(a.sx,a.sy);ctx.lineTo(b.sx,b.sy);ctx.stroke();
		}
		const visible=ordered.filter(p=>p.sx>=-20 && p.sx<width+20 && p.sy>=-20 && p.sy<height+20);
		for(const p of visible)
		{
			ctx.globalAlpha=p.active ? 1 : 1-.33*dim;
			const marked=p===focus || p===center || pins.includes(p);
			ctx.fillStyle=marked?accent:colors[p.tone];
			ctx.beginPath();ctx.arc(p.sx,p.sy,p.r,0,Math.PI*2);ctx.fill();
			if(marked || trail && p.active)
			{
				ctx.globalAlpha=.15;ctx.beginPath();ctx.arc(p.sx,p.sy,p.r+(marked?6:4),0,Math.PI*2);ctx.fill();
			}
		}
		ctx.globalAlpha=1;
		ctx.lineJoin="round";ctx.lineWidth=4;
		ctx.strokeStyle=color("panel");ctx.fillStyle=ink;ctx.textAlign="center";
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
		const font=(width<550?"12":"13")+"px system-ui, sans-serif";
		ctx.font=font;
		if(focus || pins.length) visible.sort((a,b)=>Number(b===hover)-Number(a===hover)||Number(b===center)-Number(a===center)||Number(pins.includes(b))-Number(pins.includes(a))||Number(b.active)-Number(a.active));
		const reserved=[];
		const box=canvas.getBoundingClientRect();
		for(const id of ["stats","zoom","selection"])
		{
			const rect=$(id).getBoundingClientRect();
			if(rect.width) reserved.push({left:rect.left-box.left-5,top:rect.top-box.top-5,right:rect.right-box.left+5,bottom:rect.bottom-box.top+5});
		}
		const screen={width,height,reserved,wires:center && edges.length<=240?edges:null};
		for(const p of visible)
			if(ordered.length<=240 || p===focus || p===center || pins.includes(p) || p.near.size>=10)
				avoid.push({x:p.sx,y:p.sy,r:p.r+1});
		const limit=dense?Math.max(4,Math.round(width*height/99000*Math.min(4,zoom))):width*height/34000*radius;
		for(const p of visible)
		{
			if(motion&&p!==center&&progress<.44) continue;
			if(!p.active && dense) continue;
			if((!hover || !p.active) && !columns && ordered.length>25 && labels.length>=limit) break;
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
				ctx.globalAlpha=p.active?1:1-.33*dim;
				ctx.fillStyle=p===hover?accent:ink;
				ctx.fillText(text,x,y);
				continue;
			}
			const limitChars=p===center&&width>=700?32:20;
			const text=title.length>limitChars?title.slice(0,limitChars-1)+"…":title;
			const key=p===focus || p===center || pins.includes(p);
			const important=key || hover && p.active;
			const emphasis=key || trail && p.active;
			ctx.font=emphasis?"600 "+font:font;
			const w=ctx.measureText(text).width+16;
			const above=directed && center && p.sy<center.sy-15;
			const label=names?{p,x:Math.max(w/2,Math.min(width-w/2,p.sx)),y:p.sy+p.r+17,w}:
				label_position(p,w,above,screen,labels,avoid,important,p===hover?preferred:null);
			if(!label || names && labels.some(b=>Math.abs(b.x-label.x)<(w+b.w)/2 && Math.abs(b.y-label.y)<40)) continue;
			const {x,y}=label;
			labels.push(label);
			const opacity=p===center?1:phase(progress,.44,.9);
			ctx.globalAlpha=(p.active?1:1-.33*dim)*opacity;
			if(p===center)
			{
				ctx.beginPath();ctx.roundRect(x-w/2,y-15,w,23,11);
				ctx.fillStyle=accent;ctx.fill();
			}
			else {ctx.strokeStyle=color("panel");ctx.lineWidth=3;ctx.strokeText(text,x,y);}
			ctx.fillStyle=p===center?color("bg"):emphasis?accent:ink;
			ctx.fillText(text,x,y);
			if(names)
			{
				ctx.fillStyle=color("muted");
				ctx.fillText(course_title(p.key),x,y+18);
				ctx.fillStyle=color("ink");
			}
		}
		ctx.globalAlpha=1;
	}
	function zoom_at(k,x,y)
	{
		const next=Math.max(.35,Math.min(24,k*zoom));
		ox=x-(x-ox)*next/zoom;oy=y-(y-oy)*next/zoom;zoom=next;
	}
	function scale(k,x=width/2,y=height/2)
	{
		previews.dismiss();
		clear_point();
		highlight(null,null,false);
		zoom_at(k,x,y);
		interact();
	}
	function fly(k)
	{
		previews.dismiss();
		clear_point();clear_tile();stop_fade();
		highlight(null,null,false);
		const from={zoom,x:ox,y:oy},base=flight?.to||from;
		const z=k?Math.max(.35,Math.min(24,base.zoom*k)):1;
		const to=k?{zoom:z,x:width/2+(base.x-width/2)*z/base.zoom,y:height/2+(base.y-height/2)*z/base.zoom}:
			{zoom:1,x:width/2,y:Math.max(60,height-100)/2+6};
		flight={from,to,start:performance.now(),ms:k?205:275};
		redraw();
	}
	canvas.onwheel=e=>
	{
		e.preventDefault();
		scale(Math.exp(-e.deltaY*.0016),e.offsetX,e.offsetY);
	};
	const citation=edge=>uses(edge[0].n,edge[1].n,direction)[0]?.hash;
	function hit({x,y},touch=false)
	{
		const label=labels.find(b=>Math.abs(b.x-x)<=b.w/2 && (b.half?Math.abs(y-b.y+4)<=b.half:y>=b.y-13 && y<=b.y+(names?22:4)));
		if(label && (bundle || label.half && !center)) return label.p;
		let best=null,d=Infinity;
		for(const p of ordered)
		{
			const dist=Math.hypot(p.sx-x,p.sy-y);
			if(dist<Math.max(p.r+4,10) && dist<d) {best=p;d=dist;}
		}
		if(best || label) return best || label.p;
		if(picking || motion || tile || touch && trail) return null;
		let edge;
		const margin=touch?8:4;
		if(bundle)
		{
			ctx.save();ctx.resetTransform();ctx.lineWidth=margin*2;
			const hits=edges.filter(e=>e.curve && ctx.isPointInStroke(e.curve,x,y));
			ctx.restore();
			if(hits.length===1) edge=hits[0];
		}
		else edge=nearest_wire(edges,x,y,margin);
		return edge && citation(edge)?edge:null;
	}
	function highlight(p,paths=trace,smooth=true)
	{
		if(p===hover) return;
		preferred=p && labels.find(b=>b.p===p);
		const animate=smooth && !reduced.matches && !motion && !settle;
		if(animate && ordered.length>240) dissolve(135);
		glow=animate && !bundle && !path && ordered.length<=240?{from:Number(!!hover),start:performance.now()}:null;
		trail=paths && p && p!==center?paths(p):null;
		hover=p;
		redraw();
	}
	function anchor(p,event)
	{
		if(Array.isArray(p)) return new DOMRect(event.clientX,event.clientY-6,0,12);
		const box=canvas.getBoundingClientRect(),top=box.top,y=top+p.sy;
		const caption=labels.find(b=>b.p===p);
		if(caption&&event.pointerType!=="touch")
		{
			const x=Math.min(caption.x-caption.w/2,p.sx-p.r-4),v=Math.min(caption.y-16,p.sy-p.r-4);
			return new DOMRect(box.left+x,top+v,Math.max(caption.x+caption.w/2,p.sx+p.r+4)-x,Math.max(caption.y+9,p.sy+p.r+4)-v);
		}
		const above=caption?.y<p.sy-5?caption:null;
		if(above) return new DOMRect(event.clientX,top+above.y-15,0,p.sy-above.y+p.r+18);
		const label=columns?0:names?40:direction!=="both"&&p===center?36:22;
		return new DOMRect(event.clientX,y-p.r-3,0,p.r*2+6+label);
	}
	function trail_bounds()
	{
		if(!trail) return;
		const box=canvas.getBoundingClientRect();
		let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
		for(const p of trail)
		{
			left=Math.min(left,p.sx-16);right=Math.max(right,p.sx+16);
			top=Math.min(top,p.sy-16);bottom=Math.max(bottom,p.sy+16);
		}
		for(const {p,x,y,w} of labels) if(trail.has(p))
		{
			left=Math.min(left,x-w/2);right=Math.max(right,x+w/2);
			top=Math.min(top,y-15);bottom=Math.max(bottom,y+5);
		}
		return new DOMRect(box.left+left,box.top+top,right-left,bottom-top);
	}
	function clear_point()
	{
		node_pause.clear();
		if(lit_wire) {lit_wire=null;redraw();}
		pointed=null;
		aim.hidden=true;
		canvas.style.cursor="grab";
	}
	function hover_node(p,event)
	{
		if(!event)
		{
			clear_point();
			return highlight(null,null,false);
		}
		if(!previews.moving(event)||flight) return;
		if(hover && hover!==p) highlight(null);
		if(p!==pointed)
		{
			if(lit_wire) {lit_wire=null;redraw();}
			if(p)
			{
				// A quick pass moves only this small ring, not the canvas.
				if(!pointed) canvas.style.cursor="pointer";
				pointed=p;
				const wire=Array.isArray(p);
				href=wire?citation(p):note_url(p.n.p);
				if(!wire) aim.style.transform="translate("+(p.sx-9)+"px,"+(p.sy-9)+"px)";
				aim.hidden=wire;
			}
			else clear_point();
		}
		node_pause.move(p,event);
		previews.point(canvas,p && href,event,p && (()=>anchor(p,event)),trail_bounds);
	}
	function clear_row()
	{
		row_pause.clear();
		active_row?.(false);
		active_row=null;
	}
	function follow(element,apply)
	{
		element.onpointermove=e=>{if(previews.moving(e)) row_pause.move(apply,e);};
		element.onpointerleave=element.onpointerdown=clear_row;
	}
	$("pairs").addEventListener("scroll",clear_row);
	$("path-list").addEventListener("scroll",clear_row);
	window.addEventListener("blur",()=>{
		clear_row();
		if(pointed) hover_node(null);
	});
	function hold_node(p,event,consume)
	{
		if(Array.isArray(p)) return previews.hold(event,canvas,citation(p),anchor(p,event),{consume});
		const focus=center && p!==center?active=>
		{
			if(active) highlight(p,trace || path_highlighter(center,edges,direction));
			else if(hover===p) highlight(null,null,false);
		}:null;
		previews.hold(event,canvas,note_url(p.n.p),anchor(p,event),{consume,focus,avoid:focus?trail_bounds:null});
	}
	gestures(canvas,{
		zoom_at,finish,hit,hover:hover_node,hold:hold_node,
		pan(dx,dy){ox+=dx;oy+=dy;interact(true);},
		click(p,touch)
		{
			// A short touch near a thin line must not navigate accidentally.
			if(Array.isArray(p)) {if(!touch) window.location.hash=citation(p);return;}
			if(!p && trail) return highlight(null);
			if(p && p===center) window.location.hash=note_url(p.n.p);
			else select(p);
		}
	});
	const [plus,minus,reset]=$("zoom").children;
	plus.onclick=()=>fly(1.4);minus.onclick=()=>fly(1/1.4);
	reset.onclick=()=>
	{
		clear_point();
		clear_tile();
		motion=flight=null;
		if(path || bundle || picking) return resize();
		if(!center) {camera=null;return fly();}
		select(null);
	};
	canvas.addEventListener("contextrestored",redraw);
	new ResizeObserver(()=>
	{
		clear_point();
		if(!canvas.clientWidth || !canvas.clientHeight) return;
		if(canvas.clientWidth===width && canvas.clientHeight===height) return redraw();
		remember();
		clear_tile();
		motion=flight=null;
		resize();
	}).observe(canvas);
	function display(nodes,links,{layers,depth,duplicates,split,path:route,pins:marked,direction:mode,bundle:group,home:key})
	{
		const next=layers?.[0][0];
		const keep=picking && marked && ordered===nodes || center && next && center.n.p===next.n.p;
		remember();
		clear_tile();
		clear_point();
		clear_row();
		stop_fade();
		motion=flight=glow=preferred=null;
		if(width && canvas.clientWidth && ordered.length && !reduced.matches)
		{
			if(home && (mode!==direction || next) || center && key || bundle && route || path && group)
				dissolve();
			if(next && nodes.length<=240)
			{
				const from=new Map(),leaving=[];
				for(const p of ordered)
					if(Number.isFinite(p.sx)) from.set(p.n.p,{x:p.sx,y:p.sy,r:p.r});
				const origin=from.get(next.n.p)||{x:width/2,y:height/2};
				// New children grow from the previous layer. Retiring children
				// move to their nearest surviving ancestor, not a random sibling.
				const parent=new Map();
				for(const [a,b] of layer_edges(layers)) if(!parent.has(b.n.p)) parent.set(b.n.p,a.n.p);
				for(const p of nodes) if(!from.has(p.n.p))
					from.set(p.n.p,{...(from.get(parent.get(p.n.p))||origin),fresh:true});
				if(keep && rings && ordered.length<=240)
				{
					const retained=new Map(nodes.map(p=>[p.n.p,p]));
					for(const [a,b] of layer_edges(rings)) if(!retained.has(b.n.p) && retained.has(a.n.p))
					{
						const parent=retained.get(a.n.p);
						retained.set(b.n.p,parent);
						if(Number.isFinite(b.sx)) leaving.push({x:b.sx,y:b.sy,r:b.r,kind:b.tone,parent});
					}
				}
				motion={from,leaving,start:performance.now(),duration:keep?240:310};
			}
		}
		home=key;bundle=group;row=null;
		ordered=nodes;edges=links;rings=layers;names=duplicates;
		path=route;
		direction=mode;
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
		center=next;
		angles=center && direction!=="both"?branch_angles(center,edges):null;
		trace=center && (direction==="both" || depth>=2)?path_highlighter(center,edges,direction):null;
		hover=trail=null;
		canvas.style.cursor="grab";
		resize(keep);
	}
	function emphasize(index)
	{
		if(!bundle) return;
		row=bundle.paths[index];redraw();
	}
	// A theme change must not leave a cached gesture or dissolve in the old colors.
	function refresh()
	{
		stop_fade();
		clear_tile();
		redraw();
	}
	function selection_anchor()
	{
		if(!center||!Number.isFinite(center.sx)||center.sx<0||center.sy<0||center.sx>width||center.sy>height) return;
		const box=canvas.getBoundingClientRect();
		return {x:box.left+center.sx,y:box.top+center.sy,width:2*center.r,height:2*center.r};
	}
	function arrive(source)
	{
		stop_fade();
		motion=null;
		if(!source||!center||ordered.length>240||reduced.matches) return;
		const box=canvas.getBoundingClientRect(),from=new Map();
		for(const p of ordered)
			from.set(p.n.p,{x:source.x-box.left,y:source.y-box.top,r:Math.min(12,source.width/2),fresh:p!==center});
		motion={from,leaving:[],start:performance.now(),duration:305};
		redraw();
	}
	return {redraw:refresh,display,follow,highlight,emphasize,selection_anchor,arrive};
}

export function full_graph(notes,layouts,link,icon,previews)
{
	for(const [id,refs] of Object.entries(layouts.uses || {})) notes[id].uses=refs;
	const mode=$("mode"),course=$("course"),picker=$("courses"),options=$("options");
	const find=$("find"),matches=$("matches"),selection=$("selection");
	const panel=$("comparison"),pairs=$("pairs"),levels=$("levels");
	const base=$("base-course");
	const [less,more]=$("depth").querySelectorAll("button");
	const map=graph_canvas(p=>routes.active?routes.choose(p):select(p),previews);
	const routes=path_panel(map,link,previews);
	let scope,chosen,depth=1,tab="cross",overview,entry,direction,groups;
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
				const members=new Set(groups.flat());
				nodes=nodes.filter(q=>members.has(q));
				if(tab==="same") names=scope.same;
				edges=names?edges.filter(([a,b])=>members.has(a)&&members.has(b)):groups;
			}
		}
		if(p)
		{
			rings=neighborhood(p,depth);
			nodes=rings.flat();
			const members=new Set(nodes);
			edges=direction==="both"?edges.filter(([a,b])=>members.has(a)&&members.has(b)):layer_edges(rings);
			const close=document.createElement("button"),info=document.createElement("small"),a=link(p.n);
			a.insertAdjacentHTML("beforeend",icon("external"));
			close.title="取消选中";close.innerHTML=icon("x");close.onclick=()=>select(null);
			const count=nodes.length-1;
			const side=direction==="out"?"向外":direction==="in"?"向内":"";
			const label=side?side+" "+depth+" 层 · "+count+" 篇":depth+" 层内 "+count+" 个关联节点";
			info.textContent=course_title(p.key)+" · "+label;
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
		const directed=direction!=="both";
		const total=edges.length+(directed && !rings?edges.filter(([a,b])=>b.near.has(a)).length:0);
		$("count").textContent=nodes.length.toLocaleString("en-US")+" 个节点 · "+total.toLocaleString("en-US")+(directed?" 条有向边":" 条连线");
		const neutral=$("stats").querySelector("span:last-child");
		neutral.hidden=!nodes.some(p=>p.tone==="other");
		neutral.textContent=mode.value==="core"?"条目":"其他";
		$("empty").hidden=nodes.length>0;
		$("zoom").hidden=!nodes.length;
		if(!nodes.length) $("empty").textContent=panel.hidden?"暂无结构化笔记，切换到「全部笔记」查看讲义。":
			$("compare-picked").disabled?"再选一门课进行对照":tab==="same"?"所选课程之间没有同名笔记":!directed?"所选课程之间没有直接引用":"这个方向没有跨课引用，试试切换方向";
		const home=!p && panel.hidden && !routes.active?scope.key:null;
		map.display(nodes,edges,{layers:rings,depth,duplicates:names,split,direction,home});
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

	function compare(active,focus=null)
	{
		if(routes.active) routes.close();
		panel.hidden=!active;
		$("compare").setAttribute("aria-pressed",active);
		if(active)
		{
			const cross=course_pairs(scope,base.value);
			const directed=direction!=="both" && tab==="cross";
			groups=tab==="same"?scope.same:cross;
			$("base-row").hidden=!directed;
			for(const key of ["cross","same"])
			{
				$(key).setAttribute("aria-pressed",key===tab);
				$(key).querySelector("span").textContent=key==="cross"?cross.length:scope.same.length;
			}
			const name=course_title(base.value);
			$("comparison-info").textContent=tab==="same"?"按标题分组。点一篇查看它的连接。":!directed?"互引计一次。点任一端展开连接。":direction==="out"?"其他课程中用到"+name+"的笔记":name+"用到的其他课程笔记";
			pairs.replaceChildren();
			for(const group of groups)
			{
				const box=document.createElement("div");
				if(directed) box.dataset.flow=group[1].near.has(group[0])?"↕":direction==="out"?"↓":"↑";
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
					map.follow(row,active=>{if(!chosen) map.highlight(active?p:null);});
					box.append(row);
				}
				if(tab==="cross") append_uses(box,group[0].n,group[1].n,direction);
				pairs.append(box);
			}
			pairs.scrollTop=0;
		}
		select(focus);
	}
	$("cross").onclick=()=>{tab="cross";compare(true);};
	$("same").onclick=()=>{tab="same";compare(true);};
	base.onchange=()=>compare(true);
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
		if(e.key!=="Escape" || e.defaultPrevented || $("scene").hidden) return;
		if(!picker.hidden) {menu(false);course.focus();}
		else if(!matches.hidden) matches.hidden=true;
		else if(routes.active) compare(false);
		else if(chosen) select(null);
		else if(!panel.hidden) compare(false);
	});
	function update(keep=false)
	{
		const focus=keep?chosen?.n.p:null;
		const selected=new Set([...options.querySelectorAll(":checked")].map(box=>box.value));
		const labels=[...selected].map(course_title);
		course.querySelector("span").textContent=!labels.length?"全部课程":labels.length<3?labels.join(" · "):"已选 "+labels.length+" 门";
		course.title=labels.join("、")||"选择课程，可多选";
		$("compare-picked").disabled=selected.size===1;
		$("compare-picked").textContent=selected.size===1?"再选一门课":"跨课对照";
		const previous=base.value;
		const keys=selected.size?[...selected]:Array.from(options.querySelectorAll("input"),box=>box.value);
		base.replaceChildren(...keys.map(key=>new Option(course_title(key),key)));
		if(keys.includes(previous)) base.value=previous;
		scope=network(notes,layouts[mode.value],selected,direction);
		overview=scope.ordered;
		scope.key=JSON.stringify([mode.value,...selected]);
		levels.max=Math.max(1,scope.points.size-1);
		levels.value=depth=Math.min(depth,Number(levels.max));
		if(routes.active)
		{
			select(null);
			routes.refresh(scope);
		}
		else compare(!panel.hidden,focus?scope.ordered.find(p=>p.n.p===focus):null);
	}
	options.onchange=()=>update();
	$("clear-courses").onclick=()=>
	{
		for(const box of options.querySelectorAll("input")) box.checked=false;
		update();
	};
	function courses(keep=false)
	{
		const selected=new Set(keep?[...options.querySelectorAll(":checked")].map(box=>box.value):[]);
		const counts=new Map();
		for(const [id] of layouts[mode.value])
		{
			const key=course_key(notes[id]);
			counts.set(key,(counts.get(key)||0)+1);
		}
		options.replaceChildren();
		for(const key of course_order(counts.keys()))
		{
			const row=document.createElement("label"),box=document.createElement("input"),num=document.createElement("small");
			box.type="checkbox";box.value=key;box.checked=selected.has(key);
			num.textContent=counts.get(key);
			row.append(box,course_title(key),num);
			options.append(row);
		}
		update(keep);
	}
	mode.onchange=()=>courses();
	function locate()
	{
		const q=normalize(find.value).trim();
		matches.hidden=!q;
		matches.replaceChildren();
		if(!q) return;
		const hits=locate_titles(overview,q);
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
	function set_direction(value)
	{
		if(direction===value) return;
		direction=value;
		update(true);
	}
	function replace(next,data)
	{
		notes=next;
		layouts=data;
		for(const [id,refs] of Object.entries(layouts.uses)) notes[id].uses=refs;
		courses(true);
	}
	return {redraw:map.redraw,set_direction,replace,selected:()=>chosen?.n,anchor:map.selection_anchor,open(n,key,value,source)
	{
		menu(false);
		if(entry===key)
		{
			set_direction(value);
			if(source) map.arrive(source);
			return map.redraw();
		}
		if(routes.active) routes.close();
		entry=key;
		direction=value;
		panel.hidden=true;
		tab="cross";
		mode.value=n&&!n.kind?"all":"core";
		courses();
		if(n)
		{
			base.value=course_key(n);
			select(scope.points.get(n.id));
		}
		if(source) map.arrive(source);
	}};
}
