// The right rail and the bottom sheet have independent preferences. A smaller
// viewport (including the on-screen keyboard) only clamps the current size.
function bottom_dock(width)
{
	// A full-height sheet would hide every selectable point on a short screen.
	return width<640 || width<=980&&window.innerHeight>520 || width<=1100&&window.innerHeight>width;
}

function panel_range(width,room,left,limit)
{
	if(left)
	{
		const max=Math.min(limit,480,Math.floor(.88*width));
		return {axis:"left",min:Math.min(228,max),max,initial:280};
	}
	if(!bottom_dock(width))
	{
		const paper=width>980?492:Math.min(454,Math.floor(width*.53));
		const min=Math.min(320,Math.floor(width*.42));
		return {axis:"width",min,max:Math.floor(Math.min(width*.6,width-paper)),initial:380};
	}
	const phone=width<=640;
	const minimum=phone?268:336;
	const reserve=document.body.classList.contains("graph-mode")?Math.min(420,room*.5):Math.min(180,room*.22);
	const max=Math.floor(Math.min(room,Math.max(minimum,room-reserve)));
	return {axis:"height",min:Math.min(minimum,max),max,initial:Math.min(480,Math.round(room*(phone?.4:.45)))};
}

export function panel_resize(panel,pin,settle,left=false,onSize=()=>{})
{
	const grip=document.createElement("div");
	grip.className="pane-grip";
	grip.tabIndex=0;
	grip.setAttribute("role","separator");
	grip.setAttribute("aria-controls",panel.id);
	panel.prepend(grip);
	// Keep existing AI rail sizes when upgrading to the shared workspace.
	const key=(left?"math-notes:tree-size:":"math-notes:qa-size:")+location.pathname+":";
	const sizes={};
	for(const axis of left?["left"]:["width","height"])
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
		document.body.style.setProperty("--desk-"+range.axis,value+"px");
		grip.setAttribute("aria-valuenow",value);
		grip.setAttribute("aria-valuetext",value+" 像素");
		onSize(value);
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
	function sync(limit=480)
	{
		const room=left?0:panel.getBoundingClientRect().bottom-document.querySelector("header").getBoundingClientRect().bottom;
		const next=panel_range(innerWidth,Math.max(0,room),left,limit);
		if(range && range.axis===next.axis && range.min===next.min && range.max===next.max && range.initial===next.initial) return;
		cancel();
		range=next;
		const wide=range.axis!=="height",label=left?"调整课程目录宽度":wide?"调整右侧栏宽度":"调整底栏高度";
		grip.hidden=range.min===range.max;
		grip.title="拖动"+label+"，双击恢复默认";
		grip.setAttribute("aria-label",label);
		grip.setAttribute("aria-orientation",wide?"vertical":"horizontal");
		grip.setAttribute("aria-valuemin",range.min);
		grip.setAttribute("aria-valuemax",range.max);
		apply(sizes[range.axis]??range.initial);
	}
	const point=e=>left?-e.clientX:range.axis==="width"?e.clientX:e.clientY;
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
		const wide=range.axis!=="height",step=(e.shiftKey?48:16)*(left?-1:1);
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
	return {sync,cancel,get size(){return value;}};
}

const $=id=>document.getElementById(id);
const hoverKey="math-notes:previews:v1";
function read_flag(key,initial)
{
	try
	{
		const value=localStorage.getItem(key);
		if(value!==null) return value==="on";
	}
	catch {}
	return initial;
}
function write_flag(key,value)
{
	try {localStorage.setItem(key,value?"on":"off");} catch {}
}

// One slot owns geometry; changing its contents never changes the split.
export function workspace({pin,previews,questions,graphView})
{
	const preference="math-notes:panels:"+location.pathname+":";
	const body=document.body,desk=$("desk"),tree=$("sidebar"),toggle=$("preview-toggle");
	const qa=$("qa-panel"),outline=$("rail"),preview=$("graph-rail");
	const expand=$("desk-expand"),answerButton=$("qa-toggle"),previewButton=$("tab-preview"),outlineButton=$("show-outline");
	const caption=$("desk-title"),qaBar=$("desk-qa");
	let hover=read_flag(hoverKey,true);
	let narrow=bottom_dock(innerWidth),graph=false,reading=false;
	const visible={
		sheet:read_flag(preference+"sheet",false),
		outline:read_flag(preference+"outline",true),
		preview:read_flag(preference+"preview",true)
	};
	const pane=()=>graph?"preview":narrow?"sheet":"outline";
	const left=panel_resize(tree,pin,()=>fit(),true);
	const right=panel_resize(desk,pin,()=>questions()?.settle(),false,fit);
	body.classList.toggle("collapsed",!read_flag(preference+"tree",true));

	function fit(width=right.size)
	{
		const available=innerWidth-(!narrow&&!desk.hidden?width:0);
		const limit=available-452;
		const drawer=narrow||limit<280||$("reader").classList.contains("split");
		body.classList.toggle("compact-tree",drawer);
		if(!drawer) body.classList.remove("drawer");
		left.sync(drawer?480:limit);
		const open=drawer?body.classList.contains("drawer"):!body.classList.contains("collapsed");
		for(const button of [$("menu"),$("toggle")]) button.setAttribute("aria-expanded",open);
	}
	function geometry()
	{
		if(!desk.hidden)
		{
			const v=window.visualViewport;
			const keyboard=!qa.hidden && v?.scale===1?Math.max(0,innerHeight-v.height-v.offsetTop):0;
			body.style.setProperty("--desk-keyboard",keyboard+"px");
			right.sync();
		}
		fit();
	}
	function full(value)
	{
		desk.classList.toggle("large",value);
		expand.title=value?"缩小侧栏":"展开侧栏";
		expand.setAttribute("aria-label",expand.title);
		expand.setAttribute("aria-pressed",value);
	}
	function control(button,active,label)
	{
		button.setAttribute("aria-pressed",active);
		button.setAttribute("aria-expanded",active);
		button.title=(active?"收起":"打开")+label;
	}
	function refresh()
	{
		narrow=bottom_dock(innerWidth);
		body.classList.toggle("bottom-dock",narrow);
		graph=!$("graph").hidden;
		reading=!graph&&!$("sheet").hidden;
		const answer=!qa.hidden,picking=answer&&graph&&questions()?.picking();
		const previous=preview.hidden;
		const contextual=visible[pane()]&&!answer;
		preview.hidden=!graph||!(picking||contextual);
		outline.hidden=!reading||!contextual;
		desk.hidden=outline.hidden&&preview.hidden&&!answer;
		if(desk.hidden||picking||!narrow) full(false);
		expand.hidden=!!picking;
		body.classList.toggle("rail-open",!desk.hidden);
		body.classList.toggle("qa-open",answer);
		body.classList.toggle("picking",!!picking);
		// The preview inside the picker is part of the ongoing AI action,
		// not a second active pane.
		outlineButton.hidden=!reading;
		previewButton.hidden=!graph;
		control(outlineButton,!outline.hidden,"本页目录");
		control(previewButton,!preview.hidden&&!answer,"图谱预览");
		control(answerButton,answer," AI 答疑");
		qaBar.hidden=!answer||!!picking;
		caption.hidden=!qaBar.hidden;
		if(!caption.hidden) caption.textContent=picking?"图谱选材":graph?"图谱预览":"阅读目录";
		toggle.hidden=graph;
		toggle.setAttribute("aria-checked",hover);
		toggle.title=hover?"关闭浮窗预览":"开启浮窗预览";
		const enabled=graph?!preview.hidden:hover;
		body.classList.toggle("preview-enabled",enabled);
		if(graph&&!previous&&preview.hidden) graphView()?.pause_preview();
		previews.enable(enabled);
		geometry();
		if(graph&&previous&&!preview.hidden) graphView()?.resume_preview();
	}
	function layout(answer,contextual=false)
	{
		pin();
		right.cancel();
		if(!answer&&(graph||reading))
		{
			const key=pane();
			visible[key]=contextual;
			write_flag(preference+key,contextual);
		}
		qa.hidden=!answer;
		refresh();
	}
	function toggle_context()
	{
		if(!qa.hidden||answerButton.hasAttribute("aria-busy")) questions().close(true);
		else layout(false,desk.hidden);
	}
	toggle.onclick=()=>
	{
		hover=!hover;
		write_flag(hoverKey,hover);
		refresh();
	};
	outlineButton.onclick=previewButton.onclick=toggle_context;
	$("desk-close").onclick=()=>
	{
		const opener=qa.hidden?(graph?previewButton:outlineButton):answerButton;
		if(!qa.hidden||answerButton.hasAttribute("aria-busy")) questions().close();
		else layout(false);
		opener.focus({preventScroll:true});
	};
	expand.onclick=()=>
	{
		pin();
		full(!desk.classList.contains("large"));
		questions()?.settle();
	};
	function toggle_tree()
	{
		pin();
		if(body.classList.contains("compact-tree")) body.classList.toggle("drawer");
		else write_flag(preference+"tree",!body.classList.toggle("collapsed"));
		fit();
	}
	$("close-tree").onclick=$("toggle").onclick=toggle_tree;
	window.addEventListener("storage",e=>
	{
		if(e.key!==hoverKey&&e.key!==null&&!e.key.startsWith(preference)) return;
		hover=read_flag(hoverKey,true);
		visible.preview=read_flag(preference+"preview",true);
		visible.sheet=read_flag(preference+"sheet",false);
		visible.outline=read_flag(preference+"outline",true);
		body.classList.toggle("collapsed",!read_flag(preference+"tree",true));
		refresh();
	});
	window.addEventListener("resize",refresh);
	window.visualViewport?.addEventListener("resize",geometry);
	window.visualViewport?.addEventListener("scroll",geometry);
	return {refresh,toggle_tree,fit,layout};
}
