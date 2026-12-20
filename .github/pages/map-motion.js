// All map movements use elapsed time. A dropped frame changes the number
// of samples, not the duration or the final position.
export const glide="cubic-bezier(.22,.72,.22,1)";
export const reduced=()=>globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
export const mix=(a,b,t)=>a+(b-a)*t;
export function ease(t)
{
	const u=Math.max(0,Math.min(t,1));
	return 1-(1-u)**3*(1+2.4*u);
}
export function phase(t,start,end)
{
	const f=Math.max(0,Math.min(1,(t-start)/(end-start)));
	return f*f*(3-2*f);
}

export function animate(element,frames,ms,delay=0)
{
	if(!element||reduced()) return;
	return element.animate(frames,{duration:ms,delay,easing:glide,fill:"backwards"});
}

export function middle(element)
{
	if(!element?.offsetWidth) return;
	const {x,y,width,height}=element.getBoundingClientRect();
	return {x:x+width/2,y:y+height/2,width,height};
}

// Keep one piece of text on the screen while its element moves.
export function travel(element,from,ms=280,resize=false)
{
	if(!from||reduced()) return;
	const to=middle(element);
	if(!to) return;
	const x=from.x-to.x,y=from.y-to.y;
	const point=resize&&from.width<42;
	const scale=resize?Math.max(point?.32:.58,Math.min(1.1,from.width/to.width,from.height/to.height)):1;
	if(Math.hypot(x,y)<1&&Math.abs(scale-1)<.01) return;
	return animate(element,[
		{transform:"translate3d("+x+"px,"+y+"px,0) scale("+scale+")",opacity:point?.65:1},
		{transform:"translate3d(0,0,0) scale(1)",opacity:1}
	],ms);
}
