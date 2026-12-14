import assert from "node:assert/strict";
import test from "node:test";
import {network,neighborhood} from "./graph.js";

// 0 and 1 cite each other. The only shortcut from 0 to 3 runs through course C.
const notes=[
	{course:"A",title:"f",links:[1,4]},
	{course:"B",title:"g",links:[0]},
	{course:"B",title:"h",links:[1,3]},
	{course:"A",title:"g",links:[]},
	{course:"C",title:"k",links:[3]},
	{course:"A",title:"f",links:[]}
];
const layout=notes.map((_,i)=>[i,0,0]);
const ids=groups=>groups.map(group=>group.map(p=>p.id));

test("only real cross-course links count, with reciprocal references counted once",()=>
{
	const graph=network(notes,layout,new Set(["A","B"]));
	assert.deepEqual(ids(graph.cross),[[0,1],[2,3]]);
	assert.deepEqual(ids(graph.same),[[1,3]]);
	assert.equal(graph.points.get(3).near.has(graph.points.get(1)),false);
	assert.equal(graph.points.get(5).near.size,0);
});

test("layers follow links in either direction by shortest distance within the current scope",()=>
{
	const all=network(notes,layout,new Set());
	assert.deepEqual(ids(neighborhood(all.points.get(0),2)),[[0],[1,4],[2,3]]);
	const chosen=network(notes,layout,new Set(["A","B"]));
	const start=chosen.points.get(0);
	assert.deepEqual(ids(neighborhood(start,1)),[[0],[1]]);
	assert.deepEqual(ids(neighborhood(start,2)),[[0],[1],[2]]);
	assert.deepEqual(ids(neighborhood(start,10)),[[0],[1],[2],[3]]);
	const partial=network(notes,layout.filter(([i])=>i!==4),new Set());
	assert.deepEqual(ids(neighborhood(partial.points.get(0),2)),[[0],[1],[2]]);
});
