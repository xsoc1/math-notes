import {title as course_title} from "./reading.js?catalog=3";
import {note_url} from "./common.js";

const $=id=>document.getElementById(id);

export function path_panel(map,link,previews)
{
	const panel=$("routes"),ends=[$("path-start"),$("path-end")],find=$("find");
	const status=$("path-status"),list=$("path-list"),pages=$("path-pages");
	const prev=$("path-prev"),next=$("path-next");
	let scope,worker,points=[],results=[],page,total,complete;

	function stop()
	{
		worker?.terminate();
		worker=null;
		previews.dismiss();
	}
	function show_page(index)
	{
		previews.dismiss();
		page=index;
		const offset=index*results[0].length;
		const empty=scope.direction==="both"?"当前范围内两点不连通。可扩大课程范围再试。":"这个方向没有通路。试试反向或无向关联。";
		status.textContent=complete?total?"共 "+total+" 条通路 · 按步数排序":empty:"按步数从少到多 · 每条通路不重复经过节点";
		list.replaceChildren();
		pages.hidden=results.length===1 && complete;
		prev.disabled=!index;
		next.disabled=complete && index===results.length-1;
		pages.querySelector("span").textContent="第 "+(index+1)+" 页";
		for(const [i,path] of results[index].entries())
		{
			const row=document.createElement("div"),button=document.createElement("button");
			const steps=document.createElement("small");
			button.textContent="通路 "+(offset+i+1);
			steps.textContent=path.length===2?"直接相连":(path.length-1)+" 步";
			button.append(steps);
			const nodes=path.map(id=>scope.points.get(id));
			row.append(button);
			for(const [j,p] of nodes.entries())
			{
				if(j) row.append(scope.direction==="in"?" ← ":scope.direction==="out"?" → ":" — ");
				const a=link(p.n);
				row.append(a);
			}
			button.onclick=()=>
			{
				previews.dismiss();
				for(const b of list.querySelectorAll("button")) b.setAttribute("aria-pressed",b===button);
				map.display(nodes,nodes.slice(1).map((p,j)=>[nodes[j],p]),{path:true,direction:scope.direction});
			};
			list.append(row);
		}
		list.scrollTop=0;
		list.querySelector("button")?.click();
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
		const task=worker=new Worker(new URL("./paths.js?v=2",import.meta.url),{type:"module"});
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
		pages.hidden=true;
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
			points=points.map(p=>p && graph.points.get(p.id));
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
