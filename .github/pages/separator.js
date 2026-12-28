// All workspace dividers use CSS pixels for pointer and keyboard input.
// The owner decides whether to remember a pixel size or a split ratio.
export function separator(grip,{pin,render,save,fromEnd=false})
{
	let range,value,drag,frame,tap;
	const view=grip.ownerDocument.defaultView;
	const sign=fromEnd?-1:1;
	const point=e=>range.axis==="height"?e.clientY:e.clientX;
	function apply(wanted)
	{
		const next=Math.max(range.min,Math.min(range.max,wanted));
		if(value===next) return;
		value=next;
		const text=render(value,range);
		grip.setAttribute("aria-valuenow",Math.round(value));
		grip.setAttribute("aria-valuetext",text || Math.round(value)+" 像素");
	}
	function finish()
	{
		if(frame!=null) cancelAnimationFrame(frame);
		frame=null;
		const id=drag.id;
		drag=null;
		view.removeEventListener("pointermove",move,true);
		view.removeEventListener("pointerup",end,true);
		view.removeEventListener("pointercancel",abort,true);
		if(grip.hasPointerCapture(id)) grip.releasePointerCapture(id);
		grip.classList.remove("moving");
	}
	function cancel()
	{
		tap=null;
		if(!drag) return;
		if(drag.moved) apply(drag.start);
		finish();
	}
	function sync(next,preferred)
	{
		if(range && range.axis===next.axis && range.min===next.min && range.max===next.max && range.initial===next.initial) return;
		cancel();
		range=next;
		value=undefined;
		grip.hidden=range.min===range.max;
		grip.title="拖动"+range.label+"，双击"+(range.reset || "恢复默认");
		grip.setAttribute("aria-label",range.label);
		grip.setAttribute("aria-orientation",range.axis==="height"?"horizontal":"vertical");
		grip.setAttribute("aria-valuemin",Math.round(range.min));
		grip.setAttribute("aria-valuemax",Math.round(range.max));
		apply(preferred??range.initial);
	}
	function reset()
	{
		cancel();
		pin();
		apply(range.initial);
		save(value,range,true);
	}

	grip.addEventListener("pointerdown",e=>
	{
		if(!e.isPrimary || e.button!==0 || drag) return;
		e.preventDefault();
		if(e.pointerType==="mouse") grip.focus({preventScroll:true});
		grip.setPointerCapture(e.pointerId);
		drag={id:e.pointerId,start:value,at:point(e),x:e.clientX,y:e.clientY,time:e.timeStamp,touch:e.pointerType!=="mouse"};
		// Also receive the final position if the pointer outruns the narrow grip.
		view.addEventListener("pointermove",move,true);
		view.addEventListener("pointerup",end,true);
		view.addEventListener("pointercancel",abort,true);
	});
	function measure(e)
	{
		const delta=point(e)-drag.at;
		if(!drag.moved)
		{
			// Allow a few pixels of finger movement without resizing on a tap.
			if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>8) drag.slipped=true;
			if(Math.abs(delta)<(drag.touch?5:1)) return;
			drag.moved=true;
			tap=null;
			pin();
			grip.classList.add("moving");
		}
		drag.next=drag.start+sign*Math.round(delta);
	}
	function move(e)
	{
		if(drag?.id!==e.pointerId) return;
		measure(e);
		if(drag.moved && frame==null) frame=requestAnimationFrame(()=>{frame=null;apply(drag.next);});
	}
	function end(e)
	{
		if(drag?.id!==e.pointerId) return;
		measure(e);
		const {moved,next,start,touch,slipped,time,x,y}=drag;
		finish();
		if(moved)
		{
			apply(next);
			if(value!==start) save(value,range);
			return;
		}
		// Safari need not synthesize dblclick after two captured touch taps.
		const prior=tap;
		tap=null;
		if(!touch || slipped || e.timeStamp-time>350) return;
		if(prior && e.timeStamp-prior.time<=375 && Math.hypot(x-prior.x,y-prior.y)<=24) reset();
		else tap={time:e.timeStamp,x,y};
	}
	function abort(e)
	{
		if(e.pointerId===drag?.id) cancel();
	}
	grip.addEventListener("lostpointercapture",abort);
	view.addEventListener("pointerdown",e=>
	{
		if(drag || tap && e.target!==grip) cancel();
	},true);
	view.addEventListener("blur",cancel);
	grip.ondblclick=reset;
	grip.onkeydown=e=>
	{
		const step=sign*(e.shiftKey?48:16);
		if(e.key==="Escape" && drag) cancel();
		else if(e.key==="Enter") reset();
		else
		{
			const delta=range.axis==="height"?{ArrowUp:-step,ArrowDown:step}:{ArrowLeft:-step,ArrowRight:step};
			if(!Object.hasOwn(delta,e.key) && e.key!=="Home" && e.key!=="End") return;
			pin();
			apply(e.key==="Home"?range.min:e.key==="End"?range.max:value+delta[e.key]);
			save(value,range);
		}
		e.preventDefault();
		e.stopPropagation();
	};
	return {sync,cancel,get size(){return value;}};
}
