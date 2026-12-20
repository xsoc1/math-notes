import test from "node:test";
import assert from "node:assert/strict";
import {build_search} from "./search-build.mjs";
import {search_blocks} from "./search-blocks.js";
import {ranked,search_row} from "./search.js";

const rows=[
	["定理","利用一致有界原理。",""],
	["Fubini 定理","交换积分次序",""],
	["","Fubini 只出现在证明中",""],
	["","与之无关","另见积分估计"]
];
const notes=["共鸣定理","应用","积分换序","泛函分析"].map((title,id)=>({id,title,course:id,tags:""}));
function fixture()
{
	const files=[];
	const plan=build_search(notes,rows,data=>files.push(data)-1);
	return {files,plan};
}

test("shards preserve title aliases, terms split across title and body, symbols and original order",async ()=>
{
	const {plan,files}=fixture();
	for(const q of ["积分 fubini","一致有界原理","有界","另见","只","fubini","。","找不到的字词"])
	{
		const loaded=[],terms=q.split(" ");
		const index=search_blocks(plan,async key=>{loaded.push(key);return files[key];},assert.fail,async()=>null);
		const load=()=>index.load(terms,new AbortController().signal,()=>{});
		await load();
		assert.deepEqual(ranked(notes,terms,index.rows),ranked(notes,terms,rows.map(search_row)),q);
		if(q==="有界") assert.deepEqual(loaded.filter(k=>Array.isArray(files[k])),[plan.blocks[0][1]]);
		if(q==="只") assert.deepEqual(loaded,plan.bundles);
		const count=loaded.length;
		await load();
		assert.equal(loaded.length,count);
	}
});

test("the saved index works offline; a missing online block cannot produce incomplete results",async ()=>
{
	for(const cached of [true,false])
	{
		const {plan,files}=fixture();
		let fallback=0;
		const index=search_blocks(plan,async key=>
		{
			if(key===plan.blocks[1][1]) throw Error("retired article");
			return files[key];
		},async ()=>{fallback++;return rows;},async ()=>cached?rows:null);
		await index.load(["fubini"],new AbortController().signal,()=>{});
		assert.deepEqual(index.rows,rows.map(search_row));
		assert.equal(fallback,cached?0:1);
	}
});

test("changing the query while a block is arriving cancels paint and does not start a full download",async ()=>
{
	const {plan,files}=fixture();
	const job=new AbortController();
	const index=search_blocks(plan,async key=>
	{
		if(key===plan.blocks[0][1]) job.abort();
		return files[key];
	},assert.fail,async()=>null);
	await assert.rejects(index.load(["有界"],job.signal,assert.fail),{name:"AbortError"});
	assert.equal(index.rows.length,0);
});
