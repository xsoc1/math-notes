import assert from "node:assert/strict";
import test from "node:test";
import {reading_list} from "./reading.js";
import {build_stars} from "./star-layout.mjs";
import {star_model,course_view,edge_key} from "./star-model.js";
import {star_scene} from "./star-drawing.js";
import {hit_star} from "./star-canvas.js";

function catalog(rows)
{
	const notes=rows.map(([course,title,out,unit="",kind="定理"],id)=>({
		id,course,title,kind,out,unit,seq:id,info:"",links:out,p:[course,"结构化笔记",unit,title+".md"].filter(Boolean).join("/")
	}));
	const atlas=build_stars(notes,reading_list(notes).courses);
	const model=star_model(notes,atlas.outline);
	return {model,atlas};
}

test("the atlas follows the reading catalog and only real body citations, in either direction",()=>
{
	const {model,atlas}=catalog([
		["图论","路",[3]],["汇编","章节总览",[2],"",""],["代数","图的自同构",[0,1,3]],
		["图论","顶点",[2]],["几何","图的自同构",[]]
	]);
	assert.equal(model.courses.length,3);
	assert.deepEqual(model.cross.map(edge_key).sort(),["0/2","2/3","3/2"]);
	assert.equal(model.nodes[1],undefined);
	assert.equal(model.nodes[4].near.size,0);
	const home=model.nodes[2].c;
	assert.deepEqual(course_view(model,{home}).rows.map(edge_key),["0/2","3/2"]);
	assert.deepEqual(course_view(model,{home,direction:"out"}).rows,[[2,3]]);
	assert.equal(atlas.sky.points.length,4);
	assert.equal(model.courses[home].examples.length,0);
});

test("two steps through a local lemma expose real branches without duplicated edges",()=>
{
	const {model,atlas}=catalog([
		["环论","商",[1,4,6],"02_定理"],["环论","中间引理",[2,3,0],"01_引理"],
		["代数","核",[]],["集合","等价类",[]],["线性代数","线性映射",[]],
		["讲义","课程讲义",[],"",""],["集合","等价关系",[]]
	]);
	const home=model.nodes[0].c,example=model.courses[home].examples.find(e=>e.id===0);
	assert.equal(example.count,4);
	assert.deepEqual(example.rows.map(edge_key).sort(),["1/0","2/1","3/1","4/0","6/0"]);
	const state={home,chapter:-1,example:example.id,direction:"join",peer:model.nodes[3].band};
	const scope=course_view(model,state);
	assert.deepEqual(scope.rows.map(edge_key).sort(),["1/0","3/1","6/0"]);
	assert.deepEqual(course_view(model,{home,chapter:model.nodes[1].u}).rows.map(edge_key).sort(),["2/1","3/1"]);
	for(const [w,h] of [[320,520],[834,963],[1194,635]])
	{
		const field=star_scene(model,atlas,{...state,...scope},w,h,56,55);
		for(const i of example.rows.flat())
		{
			const p=field.points[i];
			assert(p.x>0&&p.x<w&&p.y>0&&p.y<h);
		}
	}
});

test("lecture-only catalogs, new subjects without links, and repeated chapter names",()=>
{
	const empty=catalog([["组合数学","第一讲",[],"",""]]);
	assert.equal(empty.model.ids.length,0);
	const rows=Array.from({length:9},(_,i)=>["学科"+i,"定义",i?[0]:[],"第一章"]);
	const {model,atlas}=catalog(rows);
	assert.equal(model.courses.length,9);
	for(const c of model.courses)
	{
		const view={home:c.id,chapter:-1,peer:-1,...course_view(model,{home:c.id})};
		const {points}=star_scene(model,atlas,view,800,580,50,46);
		assert.equal(points.length,9);
		assert(points.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)));
	}
	assert.deepEqual(catalog(rows).atlas,atlas);
});

test("a shared course is not two courses when the reader separates its volumes",()=>
{
	const rows=[
		["专题","甲",[],"01_上册_基础/01_预备"],
		["专题","乙",[0],"02_下册_应用/02_后续"],
		["新课程","结论",[0,1]]
	];
	const {model}=catalog(rows);
	const course=model.courses[model.nodes[2].c];
	const scope=course_view(model,{home:course.id});
	assert.equal(course.examples.length,0);
	assert.equal(scope.groups.size,2);
	assert.deepEqual([...scope.groups.keys()].map(i=>model.bands[i].name),["基础","应用"]);
	assert.equal(model.cross.length,2);
});

test("star hit testing favors notes and refuses ambiguous crossings",()=>
{
	const first={type:"wire",points:[{x:0,y:0},{x:100,y:100}]};
	const second={type:"wire",points:[{x:0,y:100},{x:100,y:0}]};
	const g={objects:[],boxes:[],curves:[first,second]};
	assert.equal(hit_star(g,{x:50,y:50},true),null);
	assert.equal(hit_star(g,{x:20,y:20},false),first);
	const p={type:"note",id:0,x:51,y:54,r:5};
	g.objects.push(p);
	assert.equal(hit_star(g,{x:50,y:50},true),p);
})
