import {note_url} from "./common.js";
import {citation_url} from "./usage.js";
import {gestures,begin_frame} from "./graph.js";
import {pointer_intent} from "./peek.js";
import {paint_stars,star_scene} from "./star-drawing.js";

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
	let model,layouts,view,scene,geometry,colors;
	let w=0,h=0,pad=0,ratio=1,camera=initial();
	let frame,layer,settle,painted,reveal,hover,pointed,href,intentPos,held;
	const pause=pointer_intent(110,item=>
	{
		hover=item;
		if(item.type!=="wire"&&item.type!=="note")
		{
			const group=item.type==="unit"?model.units[item.id]:item.type==="band"?model.bands[item.id]:model.courses[item.id];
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
	function stop()
	{
		cancelAnimationFrame(frame);frame=null;
		clearTimeout(settle);settle=null;
		reveal?.cancel();
		layer=null;
		canvas.style.transform="";
		canvas.classList.remove("sliding");
	}
	function draw()
	{
		frame=null;
		if(!w||!h||!scene||!area.clientWidth) return;
		begin_frame(ctx,w+2*pad,h+2*pad,ratio);
		ctx.translate(pad,pad);
		const label=Math.round(camera.z*100)+"%";
		if(scale.textContent!==label) scale.textContent=label;
		minus.disabled=camera.z<=.651;plus.disabled=camera.z>=12.99;
		const r=area.getBoundingClientRect();
		const blocked=[...$("star-tools").children,$("star-legend"),$("star-zoom")].map(el=>
		{
			const b=el.getBoundingClientRect();
			return {x:b.left-r.left-3,y:b.top-r.top-3,w:b.width+6,h:b.height+6};
		});
		geometry=paint_stars(ctx,scene,model,view,camera,colors,hover,blocked,pad);
		painted={...camera};
	}
	function redraw()
	{
		if(!frame&&!layer) frame=requestAnimationFrame(draw);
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
		draw();
		if(animate&&!reduce.matches)
			reveal=canvas.animate([{opacity:.78},{opacity:1}],{duration:155,easing:"ease-out"});
	}
	function refresh()
	{
		if(!model||!area.clientWidth) return;
		stop();colors=palette(model);layout();draw();
	}
	// Move the padded bitmap under the fingers. Repaint only beyond its
	// margin, at a large scale change, or when the gesture finishes.
	let lastPaint=0;
	function slide(now)
	{
		frame=null;
		if(!layer) return;
		const s=camera.z/layer.z,dx=(layer.x-camera.x)*w*camera.z,dy=(layer.y-camera.y)*h*camera.z;
		if((s<.76||s>1.46||Math.abs(dx)>pad*.94||Math.abs(dy)>pad*.94)&&now-lastPaint>85)
		{
			canvas.style.transform="";
			draw();layer=painted;lastPaint=now;
			return;
		}
		const x=(w/2+pad)*(1-s)+dx,y=(h/2+pad)*(1-s)+dy;
		canvas.style.transform="translate3d("+x+"px,"+y+"px,0) scale("+s+")";
	}
	function finish()
	{
		if(!layer) return;
		stop();draw();
	}
	function move(delay)
	{
		if(!layer)
		{
			cancelAnimationFrame(frame);frame=null;
			reveal?.cancel();previews.dismiss();reset_point();
			layer=painted;
			lastPaint=performance.now();
			canvas.classList.add("sliding");
		}
		if(!frame) frame=requestAnimationFrame(slide);
		clearTimeout(settle);settle=setTimeout(finish,delay);
	}
	function pan(dx,dy)
	{
		camera.x=clamp(camera.x-dx/(w*camera.z),.04,.96);
		camera.y=clamp(camera.y-dy/(h*camera.z),.04,.96);
		move(350);
	}
	function zoom(factor,x,y,delay=350)
	{
		const z=clamp(camera.z*factor,.65,13);
		camera.x=clamp(camera.x+(x/w-.5)*(1/camera.z-1/z),.04,.96);
		camera.y=clamp(camera.y+(y/h-.5)*(1/camera.z-1/z),.04,.96);
		camera.z=z;move(delay);
	}
	function hit(p,touch)
	{
		if(layer||!geometry) return null;
		return hit_star(geometry,p,touch);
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
	function anchor(e)
	{
		return new DOMRect(e.clientX-6,e.clientY-13,12,26);
	}
	function avoid(item)
	{
		const box=area.getBoundingClientRect();
		const pts=(item.path||[item.id]).map(i=>geometry.positions[i]);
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
		if(!previews.moving(e)||layer) return;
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
		previews.point(canvas,href,e,href?()=>anchor(e):null,href?()=>avoid(item):null);
	}
	gestures(canvas,{
		bounds:area,pan,zoom_at:zoom,finish,hit,hover:point,
		hold(item,e,consume)
		{
			const hash=address(item);
			if(!hash) return;
			previews.hold(e,canvas,hash,anchor(e),{consume,avoid:()=>avoid(item),focus:on=>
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
	minus.onclick=()=>zoom(1/1.42,w/2,h/2,100);
	plus.onclick=()=>zoom(1.42,w/2,h/2,100);
	scale.onclick=()=>{stop();reset_point();camera=initial();draw();};
	fit.onclick=()=>choose({type:"all"});
	return {
		update,refresh,
		colors(data)
		{
			colors=palette(data);
			for(const c of data.courses) c.color=colors.courses[c.id];
		},
		clear()
		{
			stop();reset_point();view=geometry=scene=null;
			canvas.width=canvas.height=1;
		},
		leave(){stop();reset_point();}
	};
}
