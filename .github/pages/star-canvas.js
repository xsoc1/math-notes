import {note_url} from "./common.js";
import {citation_url} from "./usage.js";
import {gestures,begin_frame} from "./graph.js";
import {pointer_intent} from "./peek.js";
import {star_frame,star_scene} from "./star-drawing.js";
import {star_painter} from "./star-paint.js";
import {star_transition} from "./star-motion.js";

const $=id=>document.getElementById(id);
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const initial=()=>({x:.5,y:.5,z:1});

export function hit_star({boxes,objects,curves},p,touch)
{
	for(let i=boxes.length-1;i>=0;i--)
	{
		const b=boxes[i],d=touch?5:1;
		if(b.obj && p.x>=b.x-d&&p.y>=b.y-d&&p.x<=b.x+b.w+d&&p.y<=b.y+b.h+d) return b.obj;
	}
	let best=Infinity,chosen,far=Infinity,region;
	for(const s of objects)
	{
		const d=(p.x-s.x)**2+(p.y-s.y)**2;
		if(s.type!=="note")
		{
			if(d<(s.r+3)**2&&d<far){region=s;far=d;}
		}
		else if(d<Math.max(touch?18:8,s.r+3)**2&&d<best){chosen=s;best=d;}
	}
	if(chosen) return chosen;
	let second=Infinity;
	const margin=touch?9:4.5;
	for(const curve of curves)
	{
		const pts=curve.points;
		for(let i=1;i<pts.length;i++)
		{
			const a=pts[i-1],b=pts[i],x=b.x-a.x,y=b.y-a.y;
			if(p.x<Math.min(a.x,b.x)-margin||p.x>Math.max(a.x,b.x)+margin||
				p.y<Math.min(a.y,b.y)-margin||p.y>Math.max(a.y,b.y)+margin) continue;
			const t=clamp(((p.x-a.x)*x+(p.y-a.y)*y)/(x*x+y*y||1),0,1);
			const d=(p.x-a.x-t*x)**2+(p.y-a.y-t*y)**2;
			if(d>=margin*margin) continue;
			if(d<best){if(chosen!==curve) second=best;chosen=curve;best=d;}
			else if(chosen!==curve) second=Math.min(second,d);
		}
	}
	// Avoid opening an arbitrary paragraph at a crossing.
	return Math.sqrt(second)-Math.sqrt(best)<1.55?null:chosen||region;
}

function palette(model)
{
	const style=getComputedStyle($("star")),dark=document.documentElement.dataset.theme==="dark";
	const read=k=>style.getPropertyValue("--"+k).trim();
	const colors={dark,family:style.fontFamily,field:read("sky"),paper:read("bg"),ink:read("ink"),
		muted:read("muted"),wire:read("map-near")};
	const swatches=read("sky-colors").split(/\s+/);
	const brush=document.createElement("canvas").getContext("2d");
	colors.courses=model.courses.map(c=>
	{
		if(c.id<swatches.length) return swatches[c.id];
		// Extend the palette for automatically discovered courses.
		brush.fillStyle="hsl("+Math.round(c.id*137.508%360)+" 59% "+(dark?72:46)+"%)";
		return brush.fillStyle;
	});
	return colors;
}

export function star_canvas(previews,choose,detail)
{
	const canvas=$("star-map"),ctx=canvas.getContext("2d"),area=$("star-window"),tip=$("star-tip");
	const [minus,scale,plus,fit]=$("star-zoom").children;
	const reduce=matchMedia("(prefers-reduced-motion: reduce)");
	let model,layouts,view,scene,geometry,colors,paint;
	let w=0,h=0,pad=0,ratio=1,camera=initial();
	let frame,layer,settle,shown,motion,hover,pointed,href,intentPos,held;
	const pause=pointer_intent(110,item=>
	{
		hover=item;
		if(item.type==="unit"||item.type==="band")
		{
			const group=item.type==="unit"?model.units[item.id]:model.bands[item.id];
			tip.textContent=group.name+" · "+group.ids.length+" 篇";
			tip.hidden=false;
			tip.style.left=clamp(intentPos.x-tip.offsetWidth/2,6,w-tip.offsetWidth-6)+"px";
			tip.style.top=(intentPos.y<65?intentPos.y+14:intentPos.y-14-tip.offsetHeight)+"px";
		}
		redraw();
	});
	function reset_point()
	{
		pause.clear();
		pointed=hover=href=null;
		if(held){held=false;detail(null);}
		tip.hidden=true;canvas.style.cursor="";
	}
	function cancel()
	{
		cancelAnimationFrame(frame);frame=null;
		motion=null;
	}
	function stop()
	{
		cancel();
		clearTimeout(settle);settle=null;
		layer=null;
		canvas.style.transform="";
		canvas.classList.remove("sliding");
	}
	function plan()
	{
		const r=area.getBoundingClientRect();
		const blocked=[...$("star-tools").children,$("star-legend"),$("star-zoom")].map(el=>
		{
			const b=el.getBoundingClientRect();
			return {x:b.left-r.left-3,y:b.top-r.top-3,w:b.width+6,h:b.height+6};
		});
		return star_frame(ctx,scene,model,view,camera,colors,hover,blocked,pad);
	}
	function present(sample)
	{
		begin_frame(ctx,w+2*pad,h+2*pad,motion?.ratio??ratio);
		ctx.translate(pad,pad);
		paint(sample,w,h,pad);
		shown=sample;
	}
	function tick(now)
	{
		frame=null;
		const t=(now-motion.start)/motion.ms;
		if(reduce.matches||t>=1)
		{
			motion=null;present(geometry);
			return;
		}
		present(motion.sample(t));
		frame=requestAnimationFrame(tick);
	}
	function transition(target,ms,spatial=true,trace=false)
	{
		cancel();
		geometry=target;
		const label=Math.round(camera.z*100)+"%";
		if(scale.textContent!==label) scale.textContent=label;
		minus.disabled=camera.z<=.651;plus.disabled=camera.z>=12.99;
		if(!ms||!shown||reduce.matches) return present(geometry);
		// A new choice starts at the pixels on screen, not at the abandoned
		// destination. The complete target supplies hits once motion settles.
		const sample=star_transition(shown,geometry,model.ids,trace);
		// Reserve the full tablet bitmap for reading. A dense flight only
		// needs an intermediate raster; all hit coordinates stay in CSS px.
		const dense=spatial&&[...shown.lines,...geometry.lines].some(batch=>batch.segments.length>600);
		motion={sample,spatial,start:performance.now(),ms,ratio:dense?Math.min(1.125,ratio):ratio};
		frame=requestAnimationFrame(tick);
	}
	function draw(ms=0,spatial=true)
	{
		transition(plan(),ms,spatial);
	}
	function arrive(source,id)
	{
		if(!shown||reduce.matches) return;
		const target=geometry,end=camera;
		const focus=id==null?null:scene.points[id];
		camera={...end,z:end.z*1.09};
		if(focus&&source)
		{
			const box=area.getBoundingClientRect();
			camera.x=focus.x/w-((source.x-box.x)/w-.5)/camera.z;
			camera.y=focus.y/h-((source.y-box.y)/h-.5)/camera.z;
		}
		const first=plan();
		camera=end;
		present(first);
		transition(target,310);
	}
	function redraw()
	{
		if(layer||motion?.spatial||!view) return;
		cancel();
		frame=requestAnimationFrame(()=>draw(115,false));
	}
	function layout()
	{
		w=area.clientWidth;h=area.clientHeight;
		if(!w||!h||!view) return;
		pad=Math.round(clamp(w*.093,46,100));
		ratio=Math.min(2,window.devicePixelRatio||1);
		canvas.style.width=(w+pad*2)+"px";canvas.style.height=(h+pad*2)+"px";
		canvas.style.left=canvas.style.top=-pad+"px";
		const top=$("star-tools").offsetTop+$("star-tools").offsetHeight+3;
		const bottom=h-Math.min($("star-legend").offsetTop,$("star-zoom").offsetTop)+4;
		scene=star_scene(model,layouts,view,w,h,top,bottom);
	}
	function update(next,data,state,{reset=false,locate=null,animate=false}={})
	{
		const previous=view,canMove=model===next&&shown&&animate,traveling=motion?.spatial;
		stop();reset_point();
		model=next;layouts=data;view=state;
		if(reset) camera=initial();
		if(!area.clientWidth) return;
		layout();
		if(locate!=null&&scene.points[locate])
		{
			const p=scene.points[locate];
			camera={x:p.x/w,y:p.y/h,z:2.65};
		}
		canvas.setAttribute("aria-label",view.description);
		const changing=previous?.home!==view.home||locate!=null;
		const ms=changing?380:animate==="focus"?275:325;
		transition(plan(),canMove?ms:0,animate!=="focus"||changing||Boolean(traveling),true);
	}
	function refresh()
	{
		if(!model||!view||!area.clientWidth) return;
		stop();layout();draw();
	}
	reduce.addEventListener("change",()=>
	{
		if(reduce.matches&&motion){cancel();present(geometry);}
	});

	// Move the padded bitmap under the fingers. Repaint only beyond its
	// margin, at a large scale change, or when the gesture finishes.
	let lastPaint=0,interrupted=false;
	function grab()
	{
		if(layer) return;
		interrupted=Boolean(motion?.spatial);
		previews.dismiss();reset_point();cancel();
		layer=shown.camera;camera={...layer};
		lastPaint=performance.now();
		canvas.classList.add("sliding");
	}
	function rebase()
	{
		canvas.style.transform="";
		if(interrupted)
		{
			// Reproject the paused scene, even if the gesture started part
			// way through a flight. Finish the flight only after release.
			const s=camera.z/layer.z;
			const x=w/2*(1-s)+(layer.x-camera.x)*w*camera.z;
			const y=h/2*(1-s)+(layer.y-camera.y)*h*camera.z;
			const project=p=>{p.x=p.x*s+x;p.y=p.y*s+y;p.r*=s;};
			shown.positions.forEach(project);shown.mist.forEach(project);
			for(const ray of shown.rays.values())
			{
				ray.ux*=s;ray.uy*=s;ray.vx*=s;ray.vy*=s;
			}
			for(const b of shown.labels.values())
			{
				b.x=b.x*s+x;b.y=b.y*s+y;
			}
			shown.camera={...camera};
			present(shown);
		}
		else draw();
		layer=shown.camera;
	}
	function slide(now)
	{
		frame=null;
		const s=camera.z/layer.z,dx=(layer.x-camera.x)*w*camera.z,dy=(layer.y-camera.y)*h*camera.z;
		if((s<.76||s>1.46||Math.abs(dx)>pad*.94||Math.abs(dy)>pad*.94)&&now-lastPaint>85)
		{
			rebase();lastPaint=now;
			return;
		}
		const x=(w/2+pad)*(1-s)+dx,y=(h/2+pad)*(1-s)+dy;
		canvas.style.transform="translate3d("+x+"px,"+y+"px,0) scale("+s+")";
	}
	function finish()
	{
		if(!layer) return;
		if(interrupted) rebase();
		stop();draw(interrupted?185:0);
	}
	function move(delay)
	{
		if(!frame) frame=requestAnimationFrame(slide);
		clearTimeout(settle);settle=setTimeout(finish,delay);
	}
	function pan(dx,dy)
	{
		grab();
		camera.x=clamp(camera.x-dx/(w*camera.z),.04,.96);
		camera.y=clamp(camera.y-dy/(h*camera.z),.04,.96);
		move(350);
	}
	function zoom(factor,x,y,delay=350)
	{
		grab();
		const z=clamp(camera.z*factor,.65,13);
		camera.x=clamp(camera.x+(x/w-.5)*(1/camera.z-1/z),.04,.96);
		camera.y=clamp(camera.y+(y/h-.5)*(1/camera.z-1/z),.04,.96);
		camera.z=z;move(delay);
	}
	function magnify(factor)
	{
		previews.dismiss();stop();reset_point();
		camera=factor?{...camera,z:clamp(camera.z*factor,.65,13)}:initial();
		draw(factor?210:290);
	}
	function hit(p,touch)
	{
		if(layer||!geometry) return null;
		if(!motion?.spatial) return hit_star(geometry,p,touch);
		// Only labels and points which are actually visible are tappable
		// in flight. Moving curves have no unambiguous hit region yet.
		const boxes=[],objects=[];
		for(const b of shown.labels.values())
		{
			const {w,h,obj}=b.content;
			if(b.opacity>.65) boxes.push({x:b.x,y:b.y,w,h,obj});
		}
		for(const obj of geometry.objects) if(obj.type==="note")
		{
			const {x,y,r,opacity}=shown.positions[obj.id];
			if(opacity>.55) objects.push({type:"note",id:obj.id,x,y,r});
		}
		return hit_star({boxes,objects,curves:[]},p,touch);
	}
	function address(item)
	{
		if(item.type==="note") return note_url(model.nodes[item.id].n.p);
		if(item.type==="wire")
		{
			const [a,b]=item.path.map(i=>model.nodes[i].n);
			return citation_url(b,a);
		}
	}
	function anchor(e,item)
	{
		const b=geometry.labels.get("note:"+item.id);
		if(item.type==="note"&&b&&e.pointerType!=="touch")
		{
			const box=area.getBoundingClientRect(),p=geometry.positions[item.id];
			const x=Math.min(b.x,p.x-12),y=Math.min(b.y,p.y-12);
			return new DOMRect(box.left+x,box.top+y,Math.max(b.x+b.content.w,p.x+12)-x,Math.max(b.y+b.content.h,p.y+12)-y);
		}
		return new DOMRect(e.clientX-6,e.clientY-13,12,26);
	}
	function avoid(item)
	{
		const box=area.getBoundingClientRect();
		const pts=[],ids=new Set(item.path||[item.id]);
		if(item.type==="note")
			for(const [a,b] of view.meeting?.rows||view.rows)
			{
				if(a===item.id) ids.add(b);
				if(b===item.id) ids.add(a);
			}
		for(const id of ids)
		{
			pts.push(geometry.positions[id]);
			const label=geometry.labels.get("note:"+id);
			if(label) pts.push(label,{x:label.x+label.content.w,y:label.y+label.content.h});
		}
		const x=pts.map(p=>p.x),y=pts.map(p=>p.y);
		return new DOMRect(box.x+Math.min(...x)-14,box.y+Math.min(...y)-14,
			Math.max(...x)-Math.min(...x)+28,Math.max(...y)-Math.min(...y)+28);
	}
	function point(item,e)
	{
		if(!e)
		{
			const active=hover;
			reset_point();
			if(active) redraw();
			return;
		}
		if(!previews.moving(e)||layer||motion?.spatial) return;
		if(item?.type!==pointed?.type||item?.id!==pointed?.id)
		{
			const active=hover;
			reset_point();
			if(active) redraw();
			pointed=item;
			if(item){canvas.style.cursor="pointer";href=address(item);}
		}
		const box=area.getBoundingClientRect();
		intentPos={x:e.clientX-box.x,y:e.clientY-box.y};
		pause.move(pointed,e);
		previews.point(canvas,href,e,href?()=>anchor(e,item):null,href?()=>avoid(item):null);
	}
	gestures(canvas,{
		bounds:area,pan,zoom_at:zoom,finish,hit,hover:point,
		hold(item,e,consume)
		{
			const hash=address(item);
			if(!hash) return;
			previews.hold(e,canvas,hash,anchor(e,item),{consume,avoid:()=>avoid(item),focus:on=>
			{
				held=on;hover=on?item:null;detail(hover);redraw();
			}});
		},
		click(item,touch)
		{
			if(!item)
			{
				if(hover){reset_point();redraw();}
				return;
			}
			choose(item,touch);
		}
	});
	canvas.addEventListener("wheel",e=>
	{
		e.preventDefault();
		const box=area.getBoundingClientRect();
		zoom(Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),-190,190)*(e.ctrlKey?.009:.002)),e.clientX-box.x,e.clientY-box.y,110);
	},{passive:false});
	canvas.addEventListener("contextrestored",refresh);
	new ResizeObserver(()=>
	{
		if(!view||!area.clientWidth||w===area.clientWidth&&h===area.clientHeight) return;
		previews.dismiss();reset_point();refresh();
	}).observe(area);
	minus.onclick=()=>magnify(1/1.42);
	plus.onclick=()=>magnify(1.42);
	scale.onclick=()=>magnify();
	fit.onclick=()=>choose({type:"all"});
	return {
		update,refresh,arrive,
		colors(data)
		{
			colors=palette(data);
			paint=star_painter(ctx,data,colors);
			for(const c of data.courses) c.color=colors.courses[c.id];
		},
		anchor(id)
		{
			const p=shown?.positions[id];
			if(!p||p.x<0||p.x>w||p.y<0||p.y>h) return;
			const r=area.getBoundingClientRect();
			return {x:r.x+p.x,y:r.y+p.y,width:p.r*2,height:p.r*2};
		},
		clear()
		{
			stop();reset_point();view=geometry=scene=shown=null;
			canvas.width=canvas.height=1;
		},
		leave(){stop();reset_point();shown=null;}
	};
}
