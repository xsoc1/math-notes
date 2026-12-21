// The right rail and the bottom sheet have independent preferences. A smaller
// viewport (including the on-screen keyboard) only clamps the current size.
function panel_range(width,room)
{
	if(width>980)
	{
		const paper=width>1220?728:492;
		return {axis:"width",min:328,max:Math.floor(Math.min(width*.6,width-paper)),
			initial:Math.round(Math.min(480,Math.max(352,width*.31)))};
	}
	const reserve=document.body.classList.contains("graph-mode")?Math.min(340,room*.45):Math.min(180,room*.22);
	const max=Math.floor(room-Math.max(0,Math.min(room-336,reserve)));
	return {axis:"height",min:Math.min(336,max),max,initial:Math.min(540,Math.round(room*.52))};
}

export function panel_resize(panel,pin,settle)
{
	const grip=document.createElement("div");
	grip.className="qa-grip";
	grip.tabIndex=0;
	grip.setAttribute("role","separator");
	grip.setAttribute("aria-controls",panel.id);
	panel.prepend(grip);
	const key="math-notes:qa-size:"+location.pathname+":";
	const sizes={};
	for(const axis of ["width","height"])
	{
		try
		{
			const saved=Number(localStorage.getItem(key+axis));
			if(Number.isSafeInteger(saved) && saved>0) sizes[axis]=saved;
		}
		catch {}
	}
	let range,value,drag,frame;
	function apply(size)
	{
		value=Math.max(range.min,Math.min(range.max,Math.round(size)));
		document.body.style.setProperty("--qa-user-"+range.axis,value+"px");
		grip.setAttribute("aria-valuenow",value);
		grip.setAttribute("aria-valuetext",value+" 像素");
	}
	function save(reset=false)
	{
		const axis=range.axis;
		if(reset) delete sizes[axis];
		else sizes[axis]=value;
		try
		{
			if(reset) localStorage.removeItem(key+axis);
			else localStorage.setItem(key+axis,value);
		}
		catch {}
		settle();
	}
	function cancel()
	{
		if(!drag) return;
		cancelAnimationFrame(frame);
		frame=null;
		apply(drag.start);
		drag=null;
		grip.classList.remove("moving");
	}
	function sync()
	{
		if(panel.hidden) return;
		const room=panel.getBoundingClientRect().bottom-document.querySelector("header").getBoundingClientRect().bottom;
		const next=panel_range(innerWidth,Math.max(0,room));
		if(range && range.axis===next.axis && range.max===next.max && range.initial===next.initial) return;
		cancel();
		range=next;
		const wide=range.axis==="width",label=wide?"调整答疑栏宽度":"调整答疑栏高度";
		grip.hidden=range.min===range.max;
		grip.title="拖动"+label+"，双击恢复默认";
		grip.setAttribute("aria-label",label);
		grip.setAttribute("aria-orientation",wide?"vertical":"horizontal");
		grip.setAttribute("aria-valuemin",range.min);
		grip.setAttribute("aria-valuemax",range.max);
		apply(sizes[range.axis]??range.initial);
	}
	const point=e=>range.axis==="width"?e.clientX:e.clientY;
	grip.onpointerdown=e=>
	{
		if(!e.isPrimary || e.button!==0 || drag) return;
		e.preventDefault();
		if(e.pointerType==="mouse") grip.focus({preventScroll:true});
		pin();
		grip.setPointerCapture(e.pointerId);
		drag={id:e.pointerId,start:value,at:point(e)};
		grip.classList.add("moving");
	};
	grip.onpointermove=e=>
	{
		if(drag?.id!==e.pointerId) return;
		drag.next=drag.start+drag.at-point(e);
		if(!frame) frame=requestAnimationFrame(()=>{frame=null;apply(drag.next);});
	};
	grip.onpointerup=e=>
	{
		if(drag?.id!==e.pointerId) return;
		cancelAnimationFrame(frame);
		frame=null;
		const {start,at}=drag;
		drag=null;
		grip.classList.remove("moving");
		apply(start+at-point(e));
		if(value!==start) save();
	};
	grip.onpointercancel=grip.onlostpointercapture=e=>{if(e.pointerId===drag?.id) cancel();};
	function reset()
	{
		pin();
		apply(range.initial);
		save(true);
	}
	grip.ondblclick=reset;
	grip.onkeydown=e=>
	{
		const wide=range.axis==="width",step=e.shiftKey?48:16;
		if(e.key==="Escape" && drag) cancel();
		else if(e.key==="Enter") reset();
		else
		{
			const delta=wide?{ArrowLeft:step,ArrowRight:-step}:{ArrowUp:step,ArrowDown:-step};
			if(!Object.hasOwn(delta,e.key) && e.key!=="Home" && e.key!=="End") return;
			pin();
			apply(e.key==="Home"?range.min:e.key==="End"?range.max:value+delta[e.key]);
			save();
		}
		e.preventDefault();
		e.stopPropagation();
	};
	window.addEventListener("blur",cancel);
	window.addEventListener("hashchange",sync);
	window.addEventListener("resize",sync);
	return {sync,cancel};
}
