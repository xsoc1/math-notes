import assert from "node:assert/strict";
import test from "node:test";
import {reading_list} from "./reading.js";
import {changes,chosen,download_tracks,files_of,jobs_for,merge_rows,pool} from "./downloads.js";

const note=(id,p,fields={})=>({id,p,course:p.split("/")[0],title:p,links:[],version:p+"-v1",bytes:100,...fields});
const notes=[
	note(0,"分析/后.md",{kind:"定理",seq:2}),
	note(1,"分析/讲义.md",{lecture:0}),
	note(2,"分析/前.md",{kind:"定义",seq:1}),
	note(3,"分析/习题.md"),
	note(4,"分析/导读.md",{nav:true}),
	note(5,"2026浙大暑期学校/甲/课.md",{lecture:1}),
	note(6,"2026浙大暑期学校/乙/课.md",{lecture:1})
];
const by_path=new Map(notes.map(n=>[n.p,n]));
const {courses,groups}=reading_list(notes);
const tracks=download_tracks(courses,groups);
const prior=(...ns)=>new Map(ns.map(n=>[n.p,{...n,rev:"prior",id:n.id+20}]));

test("bulk choices follow chapter order, include lecture zero and keep the two summer courses separate",()=>
{
	assert.deepEqual([...tracks.keys()],["分析/0","分析/1","甲/1","乙/1"]);
	const selected=ids=>chosen({ids},tracks,null,by_path).map(n=>n.id);
	assert.deepEqual(selected(["分析/0"]),[2,0]);
	assert.deepEqual(selected(["分析/1","乙/1"]),[1,6]);
	assert.deepEqual(selected(["分析/0","分析/1","分析/0"]),[2,0,1]);
});

test("update all includes a tracked course's additions and individual saves, not unselected lectures or removed notes",()=>
{
	const state={items:prior(notes[0],notes[3]),tracked:new Set(["分析/0"])};
	const plan=()=>changes(chosen({all:true},tracks,state,by_path),state.items);
	assert.deepEqual(plan(),{pending:[notes[2]],missing:1,changed:0,bytes:100});
	state.items.get(notes[3].p).version="before the edit";
	assert.deepEqual(plan().pending,[notes[2],notes[3]]);
	state.tracked.delete("分析/0");
	assert.deepEqual(plan().pending,[notes[3]]);
});

test("a revision and numeric reindex alone cost no article downloads; damaged and legacy copies are repairable",()=>
{
	const items=prior(...notes);
	assert.deepEqual(changes(notes,items).pending,[]);
	items.get(notes[0].p).damaged=true;
	delete items.get(notes[1].p).version;
	items.delete(notes[2].p);
	assert.deepEqual(changes(notes,items),{pending:notes.slice(0,3),changed:2,missing:1,bytes:300});
});

test("a pack is transferred only for a complete pending set; repairs reuse the saved HTML",()=>
{
	const [a,b,c]=notes,packs=[["pack.json",[a.id,b.id]]];
	assert.deepEqual(jobs_for(packs,[a,b,c],new Map()),[{file:"pack.json",notes:[a,b]},{notes:[c]}]);
	assert.deepEqual(jobs_for(packs,[a,c],prior(b)),[{notes:[a]},{notes:[c]}]);
	const damaged=prior(b);
	damaged.get(b.p).damaged=true;
	assert.deepEqual(jobs_for(packs,[a,b],damaged),[{notes:[a]},{notes:[b]}]);
});

test("dependencies include legacy batches, content-addressed formulas, versioned illustrations and diagrams once",()=>
{
	const field=name=>'<span data-eq="'+name+':3"></span>';
	const html=field("abc-101-2")+field("eq-edited")+field("eq-edited")+
		'<img loading="lazy" src="media/plot.svg?v=34&amp;w=10"><div class="mermaid"></div>';
	assert.deepEqual(files_of(html),["notes/abc-101-2.json","notes/eq-edited.json","media/plot.svg?v=34&w=10","mermaid.min.js"]);
});

test("search updates request only new row contents, preserving reindexed, repeated and deleted rows",async ()=>
{
	const calls=[];
	const result=await merge_rows(["a","b","c"],[["A"],["B"],["C"]],["b","d","a","d"],async key=>
	{
		calls.push(key);
		return ["D"];
	});
	assert.deepEqual(calls,["d"]);
	assert.deepEqual(result,[["B"],["D"],["A"],["D"]]);
});

test("pause stops scheduling and waits for outstanding writes before releasing the cache",async ()=>
{
	const controller=new AbortController(),started=[],finished=[];
	await assert.rejects(pool([1,2,3,4,5],2,async n=>
	{
		started.push(n);
		if(n===1) await new Promise(done=>setImmediate(done));
		if(n===2) controller.abort();
		finished.push(n);
	},controller.signal),{name:"AbortError"});
	assert.deepEqual(started,[1,2]);
	assert.deepEqual(finished,[2,1]);
});
