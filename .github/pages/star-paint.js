import {bezier,blend} from "./star-drawing.js";

const turn=2*Math.PI;
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));

// One soft brush per course and palette. Avoid creating hundreds of
// radial gradients on each frame, especially on high-density displays.
function brush(color)
{
	const stamp=document.createElement("canvas");
	stamp.width=stamp.height=160;
	const ctx=stamp.getContext("2d"),paint=ctx.createRadialGradient(80,80,0,80,80,80);
	paint.addColorStop(0,color);paint.addColorStop(.5,color+"66");paint.addColorStop(1,color+"00");
	ctx.fillStyle=paint;ctx.fillRect(0,0,160,160);
	return stamp;
}

export function star_painter(ctx,model,colors)
{
	const {nodes,ids}=model,ink=colors.courses,stamps=ink.map(brush);
	// In a dense flight each moving star is a single copy from a small
	// sheet. Settled stars and every selected point use full-size vectors.
	const sheet=document.createElement("canvas");
	sheet.width=48;sheet.height=16*ink.length;
	const glyph=sheet.getContext("2d");
	for(const [i,color] of ink.entries())
	{
		const y=i*16+8;
		glyph.fillStyle=color;glyph.strokeStyle=color;glyph.lineWidth=3;
		glyph.beginPath();glyph.arc(8,y,5.8,0,turn);glyph.stroke();
		glyph.beginPath();glyph.arc(24,y,6,0,turn);glyph.fill();
		glyph.beginPath();glyph.moveTo(33,y);glyph.lineTo(40,y+7);glyph.lineTo(47,y);glyph.lineTo(40,y-7);glyph.fill();
	}
	const wires=Array.from({length:101},(_,i)=>blend(colors.field,colors.wire,i/100));
	function glow(p,c,rx,ry,opacity)
	{
		ctx.globalAlpha=opacity;
		ctx.drawImage(stamps[c],p.x-rx,p.y-ry,2*rx,2*ry);
	}
	function dot(x,y,r,fill,stroke,width=1)
	{
		ctx.beginPath();ctx.arc(x,y,r,0,turn);
		if(fill){ctx.fillStyle=fill;ctx.fill();}
		if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}
	}
	function mark(p,node,light)
	{
		const {x,y,r,halo,ring}=p,c=node.c,color=ink[c];
		if(light&&ring<.01&&halo<.01)
		{
			const s=r*1.34,type=node.n.kind==="定义"?0:node.n.kind==="定理"?1:2;
			ctx.globalAlpha=p.opacity;
			ctx.drawImage(sheet,type*16,c*16,16,16,x-s,y-s,s*2,s*2);
			return;
		}
		if(p.glow>.01)
		{
			const radius=r*(halo?3.6:2.8);
			glow(p,c,radius,radius,p.glow);
		}
		if(halo>.002){ctx.globalAlpha=halo;dot(x,y,r+2.5,color);}
		ctx.globalAlpha=p.opacity;
		if(node.n.kind==="定义") dot(x,y,r,colors.field,color,Math.min(2.55,r*.5));
		else if(node.n.kind==="定理") dot(x,y,r,color,colors.field);
		else
		{
			const d=r*1.13;
			ctx.fillStyle=color;ctx.beginPath();
			ctx.moveTo(x-d,y);ctx.lineTo(x,y-d);ctx.lineTo(x+d,y);ctx.lineTo(x,y+d);ctx.fill();
		}
		if(ring>.002)
		{
			ctx.globalAlpha=ring;dot(x,y,r+4,null,color,1.4);
			ctx.globalAlpha=ring*.32;dot(x,y,r+6.5,null,color,1.1);
		}
	}
	function ray(positions,line,light=false)
	{
		const {path,color,toColor,opacity,tip,emphasis,at}=line;
		const p=positions[path[0]],q=positions[path[1]];
		const u={x:p.x+line.ux,y:p.y+line.uy},v={x:q.x+line.vx,y:q.y+line.vy};
		ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.bezierCurveTo(u.x,u.y,v.x,v.y,q.x,q.y);
		if(emphasis>.01)
		{
			ctx.globalAlpha=emphasis*.15;ctx.strokeStyle=color;ctx.lineWidth=7;ctx.stroke();
		}
		ctx.globalAlpha=opacity;
		if(toColor&&color!==toColor&&!light)
		{
			const grad=ctx.createLinearGradient(p.x,p.y,q.x,q.y);
			grad.addColorStop(0,color);grad.addColorStop(.46,color);grad.addColorStop(1,toColor);
			ctx.strokeStyle=grad;
		}
		else ctx.strokeStyle=color;
		ctx.lineWidth=line.strength;ctx.stroke();
		// One pass on a newly selected reference, never an idle animation.
		if(line.flow>0&&line.flow<1)
		{
			const t=line.flow,h=bezier(p,u,v,q,t);
			const a=Math.sin(Math.PI*t);
			ctx.globalAlpha=.26*a;dot(h.x,h.y,7,color);
			ctx.globalAlpha=a;dot(h.x,h.y,3.5,color,colors.paper,1);
			ctx.globalAlpha=opacity;
		}
		if(tip<.6) return;
		const a=bezier(p,u,v,q,at),b=bezier(p,u,v,q,at-.03);
		const dx=a.x-b.x,dy=a.y-b.y,length=Math.hypot(dx,dy);
		if(length<.15) return;
		const x=dx*tip/length,y=dy*tip/length;
		ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(a.x,a.y);
		ctx.lineTo(a.x-x-.49*y,a.y-y+.49*x);ctx.lineTo(a.x-x+.49*y,a.y-y-.49*x);ctx.fill();
	}
	function badge({x,y,opacity,content},frame)
	{
		const {w,h,obj,leader,fill,border,text}=content;
		ctx.globalAlpha=opacity;
		if(leader)
		{
			const p=obj.type==="unit"?frame.centers[obj.id]:frame.positions[obj.id];
			ctx.beginPath();ctx.moveTo(p.x,p.y);
			ctx.lineTo(clamp(p.x,x+1,x+w-1),clamp(p.y,y+1,y+h-1));
			ctx.strokeStyle=leader;ctx.lineWidth=.85;ctx.stroke();
		}
		ctx.beginPath();ctx.roundRect(x,y,w,h,5);
		ctx.fillStyle=fill;ctx.fill();
		if(border){ctx.strokeStyle=border;ctx.lineWidth=1;ctx.stroke();}
		if(content.dot) dot(x+13,y+h/2,3.8,content.dot);
		for(const line of text)
		{
			ctx.font=line.font;ctx.textAlign=line.align;ctx.fillStyle=line.color;
			ctx.fillText(line.text,x+line.x,y+line.y);
		}
	}
	return (frame,width,height,pad,light=false)=>
	{
		const {positions,lines,rays,labels}=frame;
		ctx.lineCap=ctx.lineJoin="round";
		ctx.globalAlpha=1;
		for(const batch of lines)
		{
			// Large translucent paths incur a full-surface mask. Use the
			// final line color and bounded paths, just as in the free map.
			if(batch.opacity<.015) continue;
			ctx.strokeStyle=wires[Math.round(batch.opacity*100)];ctx.lineWidth=batch.width;
			let count=0;
			ctx.beginPath();
			for(const [i,j] of batch.segments)
			{
				const p=positions[i],q=positions[j];
				ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
				if(++count%128===0){ctx.stroke();ctx.beginPath();}
			}
			ctx.stroke();
		}
		const reach=pad+18;
		for(const i of frame.indices||ids)
		{
			const p=positions[i];
			if(p.opacity<.01||p.halo>.002||p.ring>.002||p.x<-reach||p.y<-reach||p.x>width+reach||p.y>height+reach) continue;
			mark(p,nodes[i],light);
		}
		// Keep the selected citation above ordinary connections.
		for(const line of rays.values()) if(line.opacity>.005&&line.emphasis<=.3) ray(positions,line,light);
		for(const line of rays.values()) if(line.opacity>.005&&line.emphasis>.3) ray(positions,line);
		for(const i of frame.indices||ids)
		{
			const p=positions[i];
			if((p.halo>.002||p.ring>.002)&&p.x>=-reach&&p.y>=-reach&&p.x<=width+reach&&p.y<=height+reach)
				mark(p,nodes[i]);
		}
		ctx.textBaseline="middle";
		for(const label of labels.values()) if(label.opacity>.01) badge(label,frame);
		ctx.globalAlpha=1;
	};
}
