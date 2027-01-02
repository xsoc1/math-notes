import MarkdownIt from "markdown-it";

const markdown=new MarkdownIt({html:false,linkify:false,breaks:true})
	.disable(["link","image","autolink","reference"]);
const pattern=/\x60{3}[\s\S]*?\x60{3}|\x60[^\x60\n]*\x60|\\\[[\s\S]+?\\\]|\\\(.+?\\\)|(?<!\\)\$\$[\s\S]+?(?<!\\)\$\$|(?<!\\)\$(?!\s)(?:\\.|[^$\n\\])+?(?<!\s)\$|\[S\d{1,3}\]/g;
let renderer;
function load_math()
{
	if(!renderer)
	{
		const link=document.getElementById("qa-fonts");
		link.rel="stylesheet";
		renderer=import(document.getElementById("qa-math").href).catch(()=>{renderer=null;});
	}
	return renderer;
}

// Keep the first expression whole even if it crosses the card's text limit.
export function render_snippet(root,text)
{
	let end=96;
	for(const m of text.matchAll(pattern))
	{
		if(m.index>=end) break;
		end=Math.max(end,m.index+m[0].length);
	}
	const line=text.slice(0,end).replace(/\s*\n\s*/g," ")+(text.length>end?"…":"");
	return render_answer(root,line,null,null);
}

// Markdown never creates actionable links. Only locally verified source IDs
// become controls. A snippet inside a button cannot have nested controls.
export function render_answer(root,text,sources,review)
{
	const slots=[];
	const safe=text.replace(/[\uE400\uE401]/g,"").replace(pattern,token=>
	{
		if(token.startsWith("\x60")) return token;
		slots.push(token);
		return "\uE400"+(slots.length-1)+"\uE401";
	});
	root.innerHTML=sources?markdown.render(safe):markdown.renderInline(safe);
	const doc=root.ownerDocument,walker=doc.createTreeWalker(root,4);
	const nodes=[];
	while(walker.nextNode()) if(walker.currentNode.data.includes("\uE400")) nodes.push(walker.currentNode);
	const math=[];
	for(const node of nodes)
	{
		const pieces=node.data.split(/\uE400(\d+)\uE401/g);
		node.replaceWith(...pieces.map((s,i)=>
		{
			if(i%2===0) return s;
			const token=slots[s];
			if(!token || node.parentElement.closest("code,pre")) return token||"";
			const cite=token.match(/^\[S(\d+)\]$/);
			if(cite)
			{
				if(!sources) return token;
				const id=Number(cite[1])-1,source=sources[id];
				if(!source) return token+"（未定位）";
				const b=doc.createElement("button");
				b.type="button";
				b.className="qa-cite";
				b.textContent="S"+(id+1);b.title="核对："+source.header;
				b.onclick=()=>review(source);
				return b;
			}
			const display=token.startsWith("$$") || token.startsWith("\\[");
			const count=display||token.startsWith("\\")?2:1;
			const span=doc.createElement("span");
			span.textContent=token;
			span.dataset.tex=token;
			span.className=display?"qa-math display":"qa-math";
			math.push([span,token.slice(count,-count).trim(),display && !!sources]);
			return span;
		}));
	}
	if(!math.length) return;
	return load_math().then(async api=>
	{
		if(!api) return;
		let start=performance.now();
		for(const [node,tex,display] of math)
		{
			if(!root.contains(node)) continue;
			api.typeset(node,tex,display);
			if(performance.now()-start>12)
			{
				await new Promise(resume=>setTimeout(resume,0));
				start=performance.now();
			}
		}
	});
}
