import {bezier} from "./star-drawing.js";

const turn=Math.PI*2;

// Sample the actual cubic used by the map. Arc length controls the timing,
// so the head travels in the citation direction without speeding up at bends.
export function trace_path(positions,line)
{
	const [a,b]=line.path,p=positions[a],q=positions[b];
	const u={x:p.x+line.ux,y:p.y+line.uy},v={x:q.x+line.vx,y:q.y+line.vy};
	const steps=Math.max(12,Math.min(48,Math.ceil(Math.hypot(q.x-p.x,q.y-p.y)/8)));
	const samples=[{x:p.x,y:p.y,length:0}];
	for(let i=1;i<=steps;i++)
	{
		const pt=bezier(p,u,v,q,i/steps),last=samples[i-1];
		const dx=pt.x-last.x,dy=pt.y-last.y;
		let angle=Math.atan2(dy,dx);
		if(i>1) angle+=turn*Math.round((last.angle-angle)/turn);
		else last.angle=angle;
		samples.push({...pt,angle,length:last.length+Math.hypot(dx,dy)});
	}
	return samples;
}

// Select paths spread over the sheet. This affects only the moving lights,
// not the set of selectable notes, connections or the numbers in the rail.
export function currents(frame,w,h)
{
	const cells=new Set(),paths=[];
	const step=Math.max(55,Math.sqrt(w*h/66));
	const rank=line=>
	{
		const [i,j]=line.path,a=frame.positions[i],b=frame.positions[j];
		return line.emphasis*1000+Math.min(Math.hypot(a.x-b.x,a.y-b.y),180);
	};
	for(const line of [...frame.rays.values()].sort((a,b)=>rank(b)-rank(a)))
	{
		const [i,j]=line.path,a=frame.positions[i],b=frame.positions[j];
		if(Math.hypot(a.x-b.x,a.y-b.y)<33||line.opacity<.07) continue;
		const x=(a.x+b.x)/2,y=(a.y+b.y)/2;
		if(x<0||y<0||x>w||y>h) continue;
		const cell=Math.floor(x/step)+Math.floor(y/step)*1024;
		if(line.emphasis<.5&&cells.has(cell)) continue;
		cells.add(cell);
		paths.push(line);
		if(paths.length>=Math.min(34,Math.max(9,Math.round(w*h/18600)))) break;
	}
	return paths;
}

export function star_flow(icon)
{
	const layer=document.getElementById("star-flow"),button=document.getElementById("star-pause");
	const reduce=matchMedia("(prefers-reduced-motion: reduce)");
	const key="math-notes:star-flow";
	const base=document.createElement("div"),lit=document.createElement("div");
	base.className="base";
	layer.append(base,lit);
	let paused=false,current,focus;
	try{paused=localStorage.getItem(key)==="off";}catch{}
	function clear(group)
	{
		for(const light of group.children) for(const animation of light.getAnimations()) animation.cancel();
		group.replaceChildren();
	}
	function paint(group,frame)
	{
		clear(group);
		if(!current||!frame||paused||reduce.matches||document.hidden) return;
		const {w,h}=current,now=performance.now();
		for(const line of currents(frame,w,h))
		{
			const [a,b]=line.path,seed=(a*373+b*223)%401;
			const samples=trace_path(frame.positions,line),length=samples.at(-1).length;
			const tail=Math.min(46,length*.30);
			const light=document.createElement("i");
			light.style.setProperty("--tail",tail+"px");
			light.style.color=line.color;
			light.style.left=-tail+"px";
			group.append(light);
			const duration=Math.min(6800,Math.max(1750,740+length*16+seed*.7));
			const strength=line.emphasis ? .96 : .86;
			const frames=samples.map(s=>
			{
				const t=s.length/length;
				return {offset:t,opacity:strength*Math.min(1,t*5,(1-t)*6),
					transform:"translate3d("+s.x+"px,"+(s.y-1.1)+"px,0) rotate("+s.angle+"rad)"};
			});
			// Small transform/opacity tracks only: the full canvas stays put.
			light.animate(frames,{duration,iterations:Infinity,delay:-((now+duration*seed/401)%duration)});
		}
	}
	function render()
	{
		paint(base,current?.frame);
		paint(lit,focus);
	}
	function status()
	{
		button.hidden=reduce.matches;
		button.title=paused?"继续星流":"暂停星流";
		button.setAttribute("aria-label",button.title);
		button.innerHTML=icon(paused?"play":"pause");
		render();
	}
	button.onclick=()=>
	{
		paused=!paused;
		try{localStorage.setItem(key,paused?"off":"on");}catch{}
		status();
	};
	reduce.addEventListener("change",status);
	document.addEventListener("visibilitychange",render);
	status();
	return {
		show(frame,w,h){current={frame,w,h};focus=null;render();},
		highlight(frame){focus=frame;paint(lit,focus);},
		stop(){current=focus=null;clear(base);clear(lit);}
	};
}
