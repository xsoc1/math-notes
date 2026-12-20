import katex from "katex";

// Model output is untrusted: no URLs, HTML attributes or extension loading.
export function typeset(node,tex,displayMode)
{
	if(tex.length>4096) return;
	try
	{
		katex.render(tex,node,{displayMode,trust:false,strict:"warn",maxSize:12,maxExpand:300,
			throwOnError:true,output:"htmlAndMathml"});
	}
	catch {node.textContent=tex;node.title="未能排版，显示原式";}
}
