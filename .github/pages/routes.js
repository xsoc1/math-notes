import {title as course_title} from "./reading.js";
import {note_url} from "./common.js";
import {append_uses} from "./usage.js";
import {route_bundle} from "./atlas.js";

const $=id=>document.getElementById(id);

export function path_panel(map,link,previews)
{
	const panel=$("routes"),ends=[$("path-start"),$("path-end")],find=$("find");
	const status=$("path-status"),list=$("path-list"),pages=$("path-pages");
	const prev=$("path-prev"),next=$("path-next"),compare=$("compare-paths");
	const tools=$("path-tools"),size=$("path-size");
	let scope,worker,points=[],results=[],page,total,complete;

	function stop()
	{
		worker?.terminate();
		worker=null;
		previews.interrupt();
	}
	function show_page(index)
	{
		previews.interrupt();
		page=index;
		const offset=index*results[0].length;
		const empty=scope.direction==="both"?"当前范围内两点不连通。可扩大课程范围再试。":"这个方向没有通路。试试反向或无向关联。";
		status.textContent=complete?total?"共 "+total+" 条通路 · 按步数排序":empty:"按步数从少到多 · 每条通路不重复经过节点";
		list.replaceChildren();
		pages.hidden=results.length===1 && complete;
		prev.disabled=!index;
		next.disabled=complete && index===results.length-1;
		pages.querySelector("span").textContent="第 "+(index+1)+" 页";
		const rows=results[index].map(path=>path.map(id=>scope.points.get(id)));
		if(rows.length) status.textContent=(complete?"共 "+total+" 条通路":"按步数从少到多")+" · 点连线查看使用处";
		tools.hidden=rows.length<2;
		const lengths=new Map();
		for(const r of rows) lengths.set(r.length,(lengths.get(r.length)||0)+1);
		size.replaceChildren(new Option("本页全部 · "+rows.length+" 条","0"));
		for(const [n,count] of lengths) if(count>1 && count<rows.length)
			size.add(new Option((n-1)+" 步 · "+count+" 条",n));
		if(size.options.length>1 && rows[0].length===rows[1].length) size.value=rows[0].length;
		size.hidden=size.options.length===1;
		compare.textContent=size.hidden?"通路对照 · 本页 "+rows.length+" 条":"通路对照";
		compare.setAttribute("aria-pressed","false");
		let group;
		compare.onclick=size.onchange=()=>
		{
			previews.interrupt();
			group=rows.filter(r=>!Number(size.value)||r.length===Number(size.value));
			const bundle=route_bundle(group);
			for(const b of list.querySelectorAll("button")) b.setAttribute("aria-pressed","false");
			compare.setAttribute("aria-pressed","true");
			map.display(bundle.nodes,bundle.edges,{bundle,direction:scope.direction});
		};
		for(const [i,nodes] of rows.entries())
		{
			const row=document.createElement("div"),button=document.createElement("button");
			const steps=document.createElement("small");
			button.textContent="通路 "+(offset+i+1);
			steps.textContent=nodes.length===2?"直接相连":(nodes.length-1)+" 步";
			button.append(steps);
			map.follow(row,active=>map.emphasize(active && group?group.indexOf(nodes):null));
			row.append(button);
			for(const [j,p] of nodes.entries())
			{
				if(j) append_uses(row,nodes[j-1].n,p.n,scope.direction,scope.direction==="in"?"←":scope.direction==="out"?"→":"—");
				const a=link(p.n);
				row.append(a);
			}
			const ask=document.createElement("button");
			ask.className="qa-path";
			ask.textContent="逐步解释";
			ask.setAttribute("aria-label","解释通路 "+(offset+i+1));
			row.append(ask);
			button.onclick=()=>
			{
				previews.interrupt();
				compare.setAttribute("aria-pressed","false");
				for(const b of list.querySelectorAll("button")) b.setAttribute("aria-pressed",b===button);
				map.display(nodes,nodes.slice(1).map((p,j)=>[nodes[j],p]),{path:true,direction:scope.direction});
			};
			list.append(row);
		}
		list.scrollTop=0;
		if(!tools.hidden) compare.click();
		else list.querySelector("button")?.click();
	}
	prev.onclick=()=>show_page(page-1);
	next.onclick=()=>
	{
		if(page+1<results.length) return show_page(page+1);
		next.disabled=prev.disabled=true;
		status.textContent="正在查找更多通路…";
		worker.postMessage(null);
	};
	function run()
	{
		const neighbors=[];
		for(const p of scope.ordered) neighbors[p.id]=Array.from(p.near,q=>q.id);
		// A tab opened before independent asset versions has no worker link.
		const url=document.getElementById("paths-worker")?.href || new URL("./paths.js",import.meta.url);
		const task=worker=new Worker(url,{type:"module"});
		task.onmessage=({data})=>
		{
			if(worker!==task) return;
			results.push(data.rows);
			total+=data.rows.length;
			complete=data.done;
			if(complete) stop();
			show_page(results.length-1);
		};
		task.onerror=()=>
		{
			if(worker!==task) return;
			stop();
			status.textContent="通路查询未能加载，请重选或刷新页面。";
		};
		task.postMessage({neighbors,start:points[0].id,end:points[1].id});
	}
	function pick()
	{
		stop();
		results=[];
		total=0;
		pages.hidden=tools.hidden=true;
		compare.onclick=size.onchange=null;
		list.replaceChildren();
		find.value="";
		$("matches").hidden=true;
		const missing=points.findIndex(p=>!p);
		find.placeholder=missing===0?"搜索起点…":missing===1?"搜索终点…":"更换终点…";
		for(const [i,button] of ends.entries())
		{
			const p=points[i],label=i?"终点":"起点";
			button.setAttribute("aria-pressed",missing===i);
			button.querySelector("strong").textContent=p?.n.title||"选择"+label;
			button.querySelector("small").textContent=p?course_title(p.key):"";
			button.title=p?"更换"+label+"："+p.n.p:"选择"+label;
		}
		map.display(scope.ordered,scope.edges,{pins:points.filter(Boolean),direction:scope.direction});
		if(missing!==-1)
		{
			status.textContent=scope.ordered.length<2?"请扩大范围，至少需要两个节点。":"点图中节点或用上方搜索框选择"+(missing?"终点":"起点")+"。";
			return;
		}
		status.textContent="正在查找通路…";
		run();
	}
	ends.forEach((button,i)=>button.onclick=()=>
	{
		points[i]=null;
		pick();
		find.focus();
	});
	$("restart-path").onclick=()=>{points=[null,null];pick();};
	function choose(p,search=false)
	{
		if(!p) return;
		if(!search && results[page]?.length)
		{
			location.hash=note_url(p.n.p);
			return;
		}
		const i=points[0]?1:0;
		if(points[1-i]===p)
		{
			status.textContent="起点和终点要选不同的节点。";
			$("matches").hidden=true;
			return;
		}
		points[i]=p;
		pick();
	}
	return {
		choose,
		get active(){return !panel.hidden;},
		open(graph,start)
		{
			scope=graph;
			points=[start||null,null];
			panel.hidden=false;
			$("paths").setAttribute("aria-pressed","true");
			$("depth").hidden=$("stats").hidden=true;
			pick();
		},
		refresh(graph)
		{
			scope=graph;
			points=points.map(p=>p && graph.ordered.find(candidate=>candidate.n.p===p.n.p));
			pick();
		},
		close()
		{
			stop();
			panel.hidden=true;
			$("paths").setAttribute("aria-pressed","false");
			$("depth").hidden=$("stats").hidden=false;
			find.placeholder="定位节点…";
			results=points=[];
			scope=null;
		}
	};
}
