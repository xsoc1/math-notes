import {pool} from "./downloads.js";
import {search_row} from "./search.js";

// Grams only rule out impossible blocks. Final matching still uses the
// normalized, complete text, including formulas and punctuation.
export function* grams(text)
{
	for(const [run] of text.matchAll(/[\u3400-\u9fff]{2,}|[a-z]{4,}/g))
	{
		const width=run.charCodeAt(0)<128?4:2;
		for(let i=0;i<=run.length-width;i++) yield run.slice(i,i+width);
	}
}
export const bucket=word=>word.charCodeAt(0)%32;
export const bundle_size=4;

function transfers({blocks,bundles},ids)
{
	const jobs=[];
	for(let i=0;i<ids.length;)
	{
		const first=ids[i];
		const group=first%bundle_size===0 && ids[i+bundle_size-1]===first+bundle_size-1;
		const key=group?bundles[first/bundle_size]:blocks[first][1];
		const length=group?bundle_size:1;
		jobs.push({key,ids:ids.slice(i,i+length)});
		i+=length;
	}
	return jobs;
}

async function candidates(terms,all,guide)
{
	const filters=terms.map(term=>
	{
		// Three necessary substrings are enough to narrow long pasted text.
		const keys=[...grams(term)];
		return keys.length<=3?keys:[keys[0],keys[Math.floor(keys.length/2)],keys.at(-1)];
	});
	if(filters.some(keys=>!keys.length)) return all;
	const buckets=new Set();
	for(const keys of filters) for(const word of keys) buckets.add(bucket(word));
	const tables=new Map();
	await pool([...buckets],4,async id=>tables.set(id,await guide(id)));
	const lookup=word=>tables.get(bucket(word))[word] || [];
	// Terms may be split between title, metadata and body. A block that
	// contributes even ONE term is relevant; only grams of one term intersect.
	const included=new Set();
	for(const keys of filters)
	{
		const [first,...rest]=keys.map(lookup);
		for(const i of first) if(rest.every(list=>list.includes(i))) included.add(i);
	}
	return all.filter(i=>included.has(i));
}

export function search_blocks(plan,read,whole,saved)
{
	const rows=[],guides=new Map(),ready=new Set();
	let complete=false;
	async function add(start,data,signal)
	{
		let since=performance.now();
		for(let i=0;i<data.length;i++)
		{
			rows[start+i]??=search_row(data[i]);
			// In particular, an offline save supplies the entire corpus at once.
			if(i+1<data.length && performance.now()-since>7)
			{
				await new Promise(resume=>setTimeout(resume,0));
				signal.throwIfAborted();
				since=performance.now();
			}
		}
	}
	async function load(terms,signal,partial)
	{
		if(complete) return;
		const local=await saved();
		signal.throwIfAborted();
		if(plan && !local)
		{
			const {blocks}=plan;
			const needed=blocks.map((_,i)=>i).filter(i=>!ready.has(i));
			try
			{
				const ids=await candidates(terms,needed,async id=>
				{
					if(!guides.has(id)) guides.set(id,await read(plan.guides[id],signal));
					return guides.get(id);
				});
				await pool(transfers(plan,ids),4,async ({key,ids})=>
				{
					const start=blocks[ids[0]][0];
					const data=await read(key,signal);
					signal.throwIfAborted();
					await add(start,data,signal);
					for(const id of ids) ready.add(id);
					partial(start,data.length);
				},signal);
				complete=ready.size===blocks.length;
				return;
			}
			catch
			{
				// An open tab may point at a block retired in a publication.
				// Use its reconciled full index, not a truncated set of results.
				signal.throwIfAborted();
			}
		}
		const data=local || await whole();
		signal.throwIfAborted();
		await add(0,data,signal);
		complete=true;
	}
	return {rows,load};
}
