import {normalize} from "./common.js";
import {bucket,bundle_size,grams} from "./search-blocks.js";

// Groups contain the same three zones as search.json. Keep the starting ID
// in this edition's catalog, never in reusable, content-addressed blocks.
export function build_search(notes,rows,publish)
{
	const tables=Array.from({length:32},()=>new Map()),blocks=[];
	let first=0,bytes=0;
	for(let i=0;i<notes.length;i++)
	{
		const size=Buffer.byteLength(JSON.stringify(rows[i]));
		if(i>first && (bytes+size>128000 || notes[i].course!==notes[first].course))
		{
			blocks.push([first,publish(rows.slice(first,i))]);
			first=i;
			bytes=0;
		}
		bytes+=size;
		for(const zone of rows[i]) for(const word of grams(normalize(zone)))
		{
			const table=tables[bucket(word)];
			if(!table.has(word)) table.set(word,[]);
			const ids=table.get(word);
			if(ids.at(-1)!==blocks.length) ids.push(blocks.length);
		}
	}
	blocks.push([first,publish(rows.slice(first))]);
	// A broad term can hit almost the entire library. Offer a single
	// transfer for consecutive blocks when all four are still needed.
	const bundles=[];
	for(let i=0;i+bundle_size<=blocks.length;i+=bundle_size)
		bundles.push(publish(rows.slice(blocks[i][0],blocks[i+bundle_size]?.[0])));
	const guides=tables.map(table=>publish(Object.fromEntries(table)));
	return {blocks,bundles,guides};
}
