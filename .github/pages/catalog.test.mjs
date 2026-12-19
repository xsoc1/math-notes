import assert from "node:assert/strict";
import test from "node:test";
import {classify,course_roots} from "./catalog.mjs";
import {reading_list,course_key,subject,note_tone} from "./reading.js";
import {download_tracks,changes,chosen} from "./downloads.js";
import {network} from "./graph.js";
import {index_note} from "./citations.mjs";

function catalog(rows)
{
	const roots=course_roots(rows.map(([p])=>p));
	const notes=rows.map(([p,props={},text="",links=[]],id)=>({
		id,p,title:p.split("/").at(-1).slice(0,-3),links,info:"",seq:0,...classify(p,props,text,roots)
	}));
	const {courses,groups,extras}=reading_list(notes);
	const tracks=download_tracks(courses,groups);
	const graph=network(notes,notes.filter(n=>n.kind).map(n=>[n.id,0,0]),new Set());
	return {notes,courses,groups,extras,tracks,graph};
}

test("the two reading tracks, graph and offline choices agree for an unregistered course",()=>
{
	const {notes,groups,courses,tracks,graph}=catalog([
		["图论/结构化笔记/02_连通性/树的判据.md",{note_type:"命题"},"",[1]],
		["图论/结构化笔记/01_图与路径/简单路.md",{},"> [!note] 定义 1.2\n> 路径。"],
		["图论/结构化笔记/01_图与路径/最短路.md",{},"> [!lemma] 三角不等式"],
		["图论/结构化笔记/03_着色/图着色.md"],
		["图论/讲义/第十讲.md",{},"> [!theorem] 一个定理",[0]],
		["图论/讲义/第二讲.md"],
		["图论/讲义/专题导读.md",{tags:["navigation"]}]
	]);
	assert.deepEqual(groups.map(g=>g.keys),[["图论"]]);
	assert.deepEqual(subject("图论",courses.get("图论")),["图","图与路径、连通性、着色"]);
	const entries=tracks.get("图论/0").notes,lectures=tracks.get("图论/1").notes;
	assert.deepEqual(entries.map(n=>n.id),[1,2,0,3]);
	assert.deepEqual(entries.map(note_tone),["blue","gold","gold","other"]);
	assert.deepEqual(lectures.map(n=>n.id),[5,4]);
	assert.equal(notes[2].next,0);
	assert.equal(notes[3].next,undefined);
	assert.equal(notes[5].prev,undefined);
	assert.deepEqual(new Set(graph.points.keys()),new Set(entries.map(n=>n.id)));
	assert.equal(graph.edges.length,1);
});

test("explicit metadata works outside the standard folders; an absent track is not invented",()=>
{
	const {groups,tracks,extras}=catalog([
		["杂项/环.md",{course:"代数",note_type:"Definition",sequence:20}],
		["杂项/群.md",{course:"代数",type:"definition",sequence:10}],
		["代数/结构化笔记/域.md",{note_type:"定义",sequence:30}],
		["汇编/初步.md",{课程:"计算方法",类型:"教师讲义",lecture_number:1}],
		["计算方法/课程讲义/误差.md",{lecture_number:2}],
		["文学/短札.md"],
		["资料/例.md",{tags:["topology/structured"],course:"代数",sequence:40}]
	]);
	assert.deepEqual([...tracks.keys()],["代数/0","计算方法/1"]);
	assert.deepEqual(tracks.get("代数/0").notes.map(n=>n.title),["群","环","域","例"]);
	assert.deepEqual(tracks.get("计算方法/1").notes.map(n=>n.title),["初步","误差"]);
	assert.deepEqual(groups.map(g=>g.label),["仅结构化笔记","其他课程讲义"]);
	assert.equal(extras.get("文学").length,1);
});

test("navigation, worksheets, sources and tests cannot create a track or a knowledge node",()=>
{
	const {tracks,graph,extras}=catalog([
		["测试课/讲义/本章总览.md"],
		["测试课/讲义/README.md"],
		["测试课/结构化笔记/问题索引.md"],
		["测试课/结构化笔记/章节.md",{tags:["#navigation"],note_type:"定理"}],
		["测试课/结构化笔记/作业/例.md",{note_type:"theorem"}],
		["测试课/讲义/第一课.md",{note_type:"测验与解答"}],
		["测试课/讲义/题目.md",{tags:["exercise-book"]}],
		["测试课/讲义/教师原件/第一讲.md"],
		["测试课/讲义/配套习题/证明题.md"],
		["测试课/结构化笔记/例题.md",{stage_type:"navigation"}]
	]);
	assert.equal(tracks.size,0);
	assert.equal(graph.points.size,0);
	assert.equal(extras.get("测试课").length,10);
});

test("nested courses and alternative chapter positions preserve identity and numerical order",()=>
{
	const {notes,tracks}=catalog([
		["春季/几何/第十章/结构化笔记/覆叠.md"],
		["春季/几何/第二章/结构化笔记/曲面.md"],
		["春季/几何/讲义/第3章/公式.md"],
		["春季/几何/作业/练习.md"],
		["秋季/几何/结构化笔记/曲面.md"],
		["2026浙大暑期学校/代数几何课程记录/讲义/仿射簇.md"]
	]);
	assert.deepEqual(tracks.get("春季/几何/0").notes.map(n=>n.id),[1,0]);
	assert.equal(tracks.get("春季/几何/1").notes.length,1);
	assert.equal(course_key(notes[3]),"春季/几何");
	assert.equal(tracks.get("秋季/几何/0").notes.length,1);
	assert.equal(tracks.get("代数几何课程记录/1").notes.length,1);
});

test("only newly added members of the tracked course and type enter the offline update",()=>
{
	const original="分析/结构化笔记/极限.md";
	const {tracks,notes}=catalog([
		["新课/讲义/第一讲.md"],[original],["分析/讲义/第二讲.md"],["分析/结构化笔记/连续.md"],
		["分析/结构化笔记/目录.md"],["分析/作业/第一讲.md"]
	]);
	for(const n of notes) Object.assign(n,{version:n.p,bytes:10});
	const saved={tracked:new Set(["分析/0"]),items:new Map([[original,{version:original}]])};
	const plan=changes(chosen({all:true},tracks,saved,new Map(notes.map(n=>[n.p,n]))),saved.items);
	assert.deepEqual(plan.pending.map(n=>n.title),["连续"]);
});

test("a lecture is not a theorem and a mathematical index is not a course index",()=>
{
	const {tracks,graph}=catalog([
		["计算/结构化笔记/向量化.md",{note_type:"整合讲义"},"> [!theorem] 定理"],
		["计算/结构化笔记/逻辑索引.md",{note_type:"定义"}],
		["计算/结构化笔记/课程索引.md"],
		["计算/讲义/分块运算.md",{note_type:"定义"}]
	]);
	assert.deepEqual(tracks.get("计算/0").notes.map(n=>n.title),["逻辑索引"]);
	assert.equal(tracks.get("计算/1").notes.length,2);
	assert.deepEqual([...graph.points.keys()],[1]);
});

test("a mixed course overview stays out of the tracks but retains its saved headings",()=>
{
	const entry=classify("分析/讲义/学习总览.md",{note_type:"overview"},"");
	const html='<h2 data-heading="前两章·定义与定理">前两章 · 定义与定理</h2><p>沿证明查阅。</p>';
	assert.equal(entry.lecture,undefined);
	assert.equal(entry.kind,"");
	assert.equal(index_note(html,entry).saved[0][0],"前两章·定义与定理");
	const nav=classify("分析/讲义/学习总览.md",{tags:["navigation"]},"");
	assert.deepEqual(index_note(html,nav).saved,[]);
});
