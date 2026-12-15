// Each bucket holds prefixes whose shortest *possible* completion has that length.
// After excluding the entire prefix, one reverse BFS prices all its next steps.
// Extending cannot reduce the price. LIFO within a tie finishes a path before
// exploring its siblings, even when there are exponentially many shortest paths.
export function* simple_paths(neighbors,start,end)
{
	// Search backwards from the target, even for a one-way edge.
	const reverse=Array.from({length:neighbors.length},()=>[]);
	neighbors.forEach((row,v)=>
	{
		for(const w of row) reverse[w].push(v);
	});
	const buckets=[[{id:start,depth:0}]];
	const dist=new Int32Array(neighbors.length),queue=new Int32Array(neighbors.length);
	for(let length=0;length<buckets.length;length++)
	{
		const bucket=buckets[length];
		while(bucket?.length)
		{
			const prefix=bucket.pop();
			if(prefix.id===end)
			{
				const path=[];
				for(let p=prefix;p;p=p.parent) path.push(p.id);
				yield path.reverse();
				continue;
			}
			dist.fill(-1);
			for(let p=prefix;p;p=p.parent) dist[p.id]=-2;
			queue[0]=end;
			dist[end]=0;
			let tail=1;
			for(let i=0;i<tail;i++)
			{
				const v=queue[i];
				for(const w of reverse[v]) if(dist[w]===-1)
				{
					dist[w]=dist[v]+1;
					queue[tail++]=w;
				}
			}
			const depth=prefix.depth+1;
			for(const id of neighbors[prefix.id]) if(dist[id]>=0)
			{
				(buckets[depth+dist[id]]??=[]).push({id,depth,parent:prefix});
			}
		}
	}
}

// Look one path ahead so an exact multiple of the page size also ends cleanly.
export function* pages(paths,size)
{
	let item=paths.next();
	do
	{
		const rows=[];
		while(!item.done && rows.length<size)
		{
			rows.push(item.value);
			item=paths.next();
		}
		yield {rows,done:item.done};
	} while(!item.done);
}

if(typeof WorkerGlobalScope!=="undefined")
{
	let stream;
	self.onmessage=({data})=>
	{
		if(data) stream=pages(simple_paths(data.neighbors,data.start,data.end),10);
		self.postMessage(stream.next().value);
	};
}
