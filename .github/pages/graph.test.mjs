import assert from "node:assert/strict";
import test from "node:test";
import {network,neighborhood} from "./graph.js";
import {simple_paths,pages} from "./paths.js";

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

test("paths use the filtered undirected graph, include detours and never count a shared title",()=>
{
	const paths=(courses,start,end)=>
	{
		const graph=network(notes,layout,new Set(courses)),neighbors=[];
		for(const p of graph.ordered) neighbors[p.id]=Array.from(p.near,q=>q.id);
		return [...simple_paths(neighbors,start,end)];
	};
	assert.deepEqual(paths([],0,3),[[0,4,3],[0,1,2,3]]);
	assert.deepEqual(paths([],0,1),[[0,1],[0,4,3,2,1]]);
	assert.deepEqual(paths(["A","B"],0,3),[[0,1,2,3]]);
	assert.deepEqual(paths([],0,5),[]);
});

test("cycles, ties and pagination agree with exhaustive DFS on every five-node graph",()=>
{
	for(let mask=0;mask<1024;mask++)
	{
		const graph=Array.from({length:5},()=>[]);
		let bit=1;
		for(let i=0;i<5;i++) for(let j=0;j<i;j++,bit*=2)
		{
			if(mask&bit) {graph[i].push(j);graph[j].push(i);}
		}
		const expected=[];
		function visit(path)
		{
			if(path.at(-1)===4) return expected.push(path);
			for(const id of graph[path.at(-1)]) if(!path.includes(id)) visit([...path,id]);
		}
		visit([0]);
		const chunks=[...pages(simple_paths(graph,0,4),4)];
		assert.equal(chunks.length,Math.max(1,Math.ceil(expected.length/4)));
		chunks.forEach(({done},i)=>assert.equal(done,i===chunks.length-1));
		const actual=chunks.flatMap(chunk=>chunk.rows);
		assert.ok(actual.every((row,i)=>!i || actual[i-1].length<=row.length));
		assert.deepEqual(actual.sort(),expected.sort());
	}
});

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
