import {note_url} from "./common.js";
import {pretty} from "./catalog-view.js";
import {heading_index} from "./lecture.js";
import {outline_entries} from "./preview.js";
import {separator} from "./separator.js";

const $=id=>document.getElementById(id);

function outline_row({heading:h,at},note)
{
	const row=document.createElement("a");
	row.className=h.tagName;
	row.href=note_url(note.p,at);
	// The heading already contains the typeset math. Do not copy its actions.
	const copy=h.cloneNode(true);
	for(const node of copy.querySelectorAll("button,.i")) node.remove();
	for(const a of copy.querySelectorAll("a")) a.replaceWith(...a.childNodes);
	row.append(...copy.childNodes);
	if(!row.querySelector(".formula")) row.title=row.textContent;
	return row;
}

function highlight(list,index,center=false)
{
	const next=list.children[index],prev=list.querySelector(".here");
	if(prev===next && !center) return;
	if(prev!==next)
	{
		prev?.classList.remove("here");
		prev?.removeAttribute("aria-current");
		next?.classList.add("here");
		next?.setAttribute("aria-current","location");
	}
	if(!next || list.scrollHeight<=list.clientHeight) return;
	// Scroll just the list, not the surrounding rail or the reading panes.
	const box=list.getBoundingClientRect(),item=next.getBoundingClientRect();
	if(center) list.scrollTop+=(item.top+item.bottom-box.top-box.bottom)/2;
	else if(item.top<box.top) list.scrollTop+=item.top-box.top;
	else if(item.bottom>box.bottom) list.scrollTop+=item.bottom-box.bottom;
}

// Keep the seam in the same place when the two articles trade places. Only
// the available reading area matters, not the width of the whole window.
function reading_divider(reader,swap,pin)
{
	const view=reader.ownerDocument.defaultView;
	const key="math-notes:spread:"+view.location.pathname+":";
	const ratios={width:.5,height:.5};
	for(const axis of Object.keys(ratios))
	{
		try
		{
			const saved=Number(view.localStorage.getItem(key+axis));
			if(saved>0 && saved<1) ratios[axis]=saved;
		}
		catch {}
	}
	const grip=separator($("reader-divider"),{
		pin,
		render(size,{axis,extent})
		{
			const share=100*size/extent,percent=Math.round(share);
			reader.style.setProperty("--divider-at",share+"%");
			swap.style.left=axis==="width"?share+"%":"";
			return axis==="width"?"左栏 "+percent+"%，右栏 "+(100-percent)+"%":
				"上栏 "+percent+"%，下栏 "+(100-percent)+"%";
		},
		save(size,{axis,extent},reset)
		{
			ratios[axis]=size/extent;
			try
			{
				if(reset) view.localStorage.removeItem(key+axis);
				else view.localStorage.setItem(key+axis,ratios[axis]);
			}
			catch {}
		}
	});
	function sync(stacked,extent)
	{
		if(!extent) return grip.cancel();
		const axis=stacked?"height":"width",min=Math.min(stacked?150:320,Math.floor(extent*.4));
		const label=stacked?"调整上下栏高度":"调整左右栏宽度";
		grip.sync({axis,extent,min,max:extent-min,initial:extent/2,label,reset:stacked?"恢复等高":"恢复等宽"},
			ratios[axis]*extent);
	}
	return {sync,cancel:grip.cancel};
}

// A reader owns its article and its history. Only the visual order changes.
export function reading_outlines({compare,dismiss,changed,pin})
{
	const reader=$("reader"),rail=$("rail"),toc=$("toc"),swap=$("swap-panes");
	const divider=reading_divider(reader,swap,pin);
	const dialog=$("contents"),list=$("contents-list");
	const main={pane:$("scroll"),offset:90},side={pane:$("side-scroll"),offset:70};
	let active=main,reversed=false,stacked=false,frame;
	const switches=[$("outline-switch"),$("contents-switch")];
	const order=()=>reversed?[side,main]:[main,side];

	function track(center=false)
	{
		if(!active.note || !active.heads.length) return;
		const {pane,heads,offset,destination}=active;
		const box=pane.getBoundingClientRect();
		let index=heading_index(heads,box.top+offset);
		// The last few headings can share the same maximum scroll position.
		// Keep the one the reader requested, not the one above it.
		if(destination>index && pane.scrollHeight-pane.clientHeight-pane.scrollTop<=1 &&
			heads[destination].getBoundingClientRect().top<box.bottom) index=destination;
		highlight(toc,index,center);
		if(dialog.open) highlight(list,index,center);
	}
	function schedule()
	{
		if(!frame) frame=requestAnimationFrame(()=>{frame=null;track();});
	}
	for(const entry of [main,side])
		entry.pane.addEventListener("scroll",()=>{if(active===entry) schedule();});

	function labels()
	{
		if(!side.note) return;
		const position=stacked?["上栏","下栏"]:["左栏","右栏"];
		swap.title=stacked?"交换上下位置":"交换左右位置";
		swap.setAttribute("aria-label",swap.title);
		for(const group of switches)
			order().forEach((entry,i)=>
			{
				const button=group.children[i],name=pretty(entry.note.title);
				button.firstElementChild.textContent=position[i];
				button.lastElementChild.textContent=name;
				button.title=position[i]+"目录："+name;
				button.setAttribute("aria-label",button.title);
				button.setAttribute("aria-pressed",entry===active);
			});
	}
	function layout(width,height)
	{
		// The right dock can make a wide tablet's reading area quite narrow.
		const narrow=width<=760;
		divider.sync(narrow,narrow?height:width);
		if(stacked===narrow) return;
		stacked=narrow;
		reader.classList.toggle("stacked",stacked);
		labels();
	}
	const resize=new ResizeObserver(entries=>
	{
		for(const {target,contentRect:{width,height}} of entries)
		{
			if(target===reader && side.note) layout(width,height);
			if(target===toc && width) track(true);
		}
	});
	resize.observe(toc);
	swap.onclick=()=>
	{
		divider.cancel();
		dismiss();
		pin();
		reversed=!reversed;
		reader.classList.toggle("swapped",reversed);
		labels();
	};

	function show(entry)
	{
		active=entry;
		labels();
		if(side.note) rail.dataset.pane=entry===side?"reference":"main";
		else delete rail.dataset.pane;
		$("outline-switch").hidden=!side.note;
		$("outline").hidden=!side.note&&!entry.heads.length;
		entry.rows??=entry.items.map(item=>outline_row(item,entry.note));
		toc.replaceChildren(...entry.rows);
		if(!entry.heads.length) toc.textContent="本篇没有小节标题";
		if(dialog.open) copy_list();
		rail.scrollTop=0;
		track(true);
		changed();
	}
	function copy_list()
	{
		list.replaceChildren(...[...toc.childNodes].map(row=>row.cloneNode(true)));
	}
	for(const group of switches)
		for(let i=0;i<2;i++)
		{
			const button=document.createElement("button");
			button.append(document.createElement("span"),document.createElement("span"));
			button.setAttribute("aria-controls",group===switches[0]?toc.id:list.id);
			button.onclick=()=>
			{
				const entry=order()[i];
				if(entry===active) return;
				dismiss();
				show(entry);
			};
			group.append(button);
		}

	function open(entry)
	{
		dismiss();
		if(active!==entry) show(entry);
		copy_list();
		dialog.showModal();
		track(true);
	}
	function follow(e)
	{
		const link=e.target.closest('a[href^="#note/"]');
		if(!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
		if(e.currentTarget===list) dialog.close();
		if(active===side)
		{
			e.preventDefault();
			compare(link.getAttribute("href"));
		}
	}
	rail.onclick=list.onclick=follow;
	$("main-outline").onclick=()=>open(main);
	$("side-outline").onclick=()=>open(side);
	$("contents-close").onclick=()=>dialog.close();
	dialog.onclick=e=>{if(e.target===dialog) dialog.close();};
	dialog.onclose=()=>{if(!dialog.open) list.replaceChildren();};

	function mount(article,note)
	{
		const entry=article.id==="paper"?main:side;
		const opening=entry===side && !side.note;
		entry.note=note;
		entry.rows=null;
		entry.destination=-1;
		entry.items=outline_entries(article);
		entry.heads=entry.items.map(item=>item.heading);
		if(opening)
		{
			resize.observe(reader);
			layout(reader.clientWidth,reader.clientHeight);
		}
		if(opening && !main.heads.length && side.heads.length) show(side);
		else if(opening || entry===active) show(active);
		else labels();
	}
	function locate(article,at)
	{
		const entry=article.id==="paper"?main:side;
		entry.destination=at?entry.items.findIndex(item=>item.at===at):-1;
		if(entry===active) track();
	}
	function close()
	{
		divider.cancel();
		resize.unobserve(reader);
		if(dialog.open) dialog.close();
		list.replaceChildren();
		side.note=side.rows=side.heads=side.items=null;
		reversed=stacked=false;
		reader.classList.remove("stacked","swapped");
		show(main);
	}
	return {mount,close,locate,get reference(){return active===side;},get headings(){return main.heads;}};
}
