// Read only the tags emitted by the note renderer. A return link in a
// "where used" box must not cancel a genuine citation elsewhere on the page.
export function citations(html)
{
	const urls=new Set();
	const tags=/<blockquote\b[^>]*>|<\/blockquote>|<a\b[^>]*?\bhref="(#note\/[^"?]+)(?:\?[^"]*)?"/g;
	const usage=/^<div class="call-title">\s*(?:在哪些地方用到|哪些笔记用到了本条|在哪里用到|使用处)/;
	let skip=0;
	for(const match of html.matchAll(tags))
	{
		if(match[1])
		{
			if(!skip) urls.add(match[1]);
		}
		else if(match[0]==="</blockquote>")
		{
			if(skip) skip--;
		}
		else if(skip || usage.test(html.slice(match.index+match[0].length))) skip++;
	}
	return urls;
}
