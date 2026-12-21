import assert from "node:assert/strict";
import test from "node:test";
import {readFileSync} from "node:fs";
import {JSDOM} from "jsdom";
import {elements} from "./catalog-view.js";
import {graph_views} from "./map-views.js";
import {graph_rail} from "./graph-rail.js";
import {graph_layers} from "./usage.js";
import {icon} from "./icons.js";
import {reading_list} from "./reading.js";
import {build_stars} from "./star-layout.mjs";
import {star_model,course_view,edge_key} from "./star-model.js";
import {graph_scope,scope_material,scope_link} from "./graph-scope.js";
import {network} from "./graph.js";
import {star_scene,star_frame} from "./star-drawing.js";
import {star_transition} from "./star-motion.js";
import {trace_path,currents} from "./star-flow.js";
import {ease,mix} from "./map-motion.js";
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

test("all three views share the course, chapter and reset from the theory directory",t=>
{
	const {window}=new JSDOM(readFileSync(new URL("index.html",import.meta.url),"utf8"));
	const {document}=window;
	// Only exercise DOM navigation here. The canvas has no layout in jsdom.
	window.HTMLCanvasElement.prototype.getContext=()=>({
		createRadialGradient:()=>({addColorStop(){}}),
		fillRect(){},beginPath(){},arc(){},stroke(){},fill(){},moveTo(){},lineTo(){}
	});
	const env={window,document,Option:window.Option,getComputedStyle:window.getComputedStyle.bind(window),
		matchMedia:()=>({matches:true,addEventListener(){}}),requestAnimationFrame(){},cancelAnimationFrame(){},ResizeObserver:class{observe(){}}};
	Object.assign(globalThis,env);
	t.after(()=>{window.close();for(const key of Object.keys(env)) delete globalThis[key];});
	const course="高等概率论";
	const {model,atlas}=catalog([[course,"积分",[],"01_准备"],[course,"换序",[0],"02_后续"],["分析","卷积",[1],"01_积分"]]);
	const get=q=>document.querySelector(q);
	get("#graph").hidden=false;
	const core=model.ids.map(i=>[i,i,0]);
	const grouped=graph_layers(model.nodes.map(p=>({...p.n,proof:Object.fromEntries(p.basis.map(id=>[id,0]))})));
	const map=graph_views(grouped,{stars:atlas,core,uses:{}},{...elements(document),icon,
		previews:{attach(){},interrupt(){},dismiss(){},inspect(){}},questions:{picking:()=>false}});
	map.open(null,"graph","both",[course]);
	const stars=get('[data-view="stars"]'),free=get('[data-view="free"]'),theory=get('[data-view="theory"]'),home=get("#theory-home");
	function check_directory()
	{
		assert.equal(get("#theory-index").hidden,false);
		assert.equal(get("#theory-units").hidden,true);
		assert.equal(get("#graph-context").hidden,true);
		assert.equal(map.reference(),null);
		stars.click();
		assert.equal(get("#graph-context").hidden,true);
		assert.equal(get("#map-trail").textContent,"");
		free.click();
		assert.equal(get("#options :checked"),null);
		assert.match(get("#count").textContent,/^3 个节点/);
		theory.click();
		assert.equal(get("#theory-index").hidden,false);
	}
	free.click();
	assert.equal(get("#course span").textContent,course);
	assert.match(get("#count").textContent,/^2 个节点/);
	theory.click();
	assert.equal(get("#theory-index").hidden,true);
	assert.equal(get("#map-trail").textContent,course);
	get("#theory-axis button").click();
	assert.equal(get("#theory-units").hidden,false);
	assert.equal(get("#theory-dock").hidden,true);
	assert.equal(home.closest("[hidden]"),null);
	home.click();
	check_directory();
	get('[aria-label="查看高等概率论的课程脉络"]').click();
	get("#theory-axis button").click();
	get(".unit-line>button").click();
	assert.equal(get("#theory-field").hidden,false);
	stars.click();
	assert.match(get("#map-trail").textContent,/准备/);
	free.click();
	assert.match(get("#count").textContent,/^1 个节点/);
	theory.click();
	assert.match(get("#map-trail").textContent,/准备/);
	theory.click();
	check_directory();
	free.click();
	for(const box of document.querySelectorAll("#options input")) box.click();
	theory.click();
	assert.match(get("#map-trail").textContent,/高等概率论/);
	assert.match(get("#map-trail").textContent,/分析/);
	home.dispatchEvent(new window.KeyboardEvent("keydown",{key:"Escape",bubbles:true}));
	check_directory();
});

test("a reused preview updates its neighbors when leaving the complete graph",t=>
{
	const {window}=new JSDOM(readFileSync(new URL("index.html",import.meta.url),"utf8"));
	const {document}=window;
	globalThis.document=document;
	t.after(()=>{window.close();delete globalThis.document;});
	const {model}=catalog([["分析","换序",[]],["分析","反演",[]],["分析","卷积",[0]]]);
	const notes=model.nodes.map(p=>({...p.n,in:[],proof:{}}));
	notes[2].out=[0,1];
	notes[2].proof={0:"^exchange"};
	for(const i of [0,1]) notes[i].in=[2];
	let inspector,full=true;
	const rail=graph_rail({...elements(document),icon,previews:{attach(p){inspector=p}},
		mark(){},indicate(){},allNotes:()=>full});
	rail.catalog(model,graph_layers(notes));
	rail.context(null);
	inspector.show(notes[2]);
	const rows=()=>[...document.querySelectorAll("#rail-links strong")].map(n=>n.textContent);
	assert.deepEqual(rows(),["换序","反演"]);
	full=false;
	rail.context(null);
	assert.deepEqual(rows(),["换序"]);
	assert.match(document.querySelector("#rail-links .rail-quote").dataset.preview,/exchange/);
	full=true;
	rail.context(null);
	assert.deepEqual(rows(),["换序","反演"]);
});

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

test("course, chapter and multi-course scopes count directed citations without choosing a sample note",()=>
{
	const {model}=catalog([
		["甲","第一条",[1,2],"01_准备"],["甲","另一条",[0],"02_应用"],
		["乙","定义",[],"01_准备"],["丙","推论",[0,2],"01_准备"],["丁","孤立",[]]
	]);
	const {c:home,u:chapter}=model.nodes[0];
	const course=graph_scope(model,home),unit=graph_scope(model,home,chapter);
	assert.deepEqual(course.counts,[1,1]);
	assert.deepEqual(unit.counts,[2,2]);
	assert.equal(course.inside.length,2);
	assert.equal(unit.inside.length,0);
	assert.deepEqual(course.parts[0].before.get(model.nodes[1].u),[[1,0]]);
	assert.deepEqual(course.parts[0].after.get(model.nodes[1].u),[[0,1]]);
	for(const [side,direction] of ["in","out"].entries())
	{
		const view=course_view(model,{home,chapter,direction},unit.sides);
		assert.deepEqual(view.rows.map(edge_key).sort(),unit.sides[side].flatMap(g=>g.rows.map(edge_key)).sort());
	}
	const all=graph_scope(model,-1,-1,["甲","乙"]);
	assert.deepEqual(all.counts,[1,1]);
	assert.equal(all.inside.length,3);
	assert.equal(graph_scope(model,-1),null);
	assert.deepEqual(graph_scope(model,model.nodes[4].c).counts,[0,0]);
	assert.notEqual(scope_link(unit),scope_link(graph_scope(model,model.nodes[2].c,model.nodes[2].u)));
	const summary=scope_material(course,model);
	assert.match(summary.text,/定义 → 第一条/);
	assert.doesNotMatch(summary.text,/\.md|#note/);
	const notes=model.nodes.map(p=>({...p.n,links:[...p.near]}));
	const paths=new Set([...unit.ids].map(id=>notes[id].p));
	const free=network(notes,notes.map(n=>[n.id,0,0]),new Set(["甲"]),"both",{paths});
	assert.deepEqual([...free.points.keys()],[0]);
	assert.equal(free.edges.length,0);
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
});

function example_frames()
{
	const {model,atlas}=catalog([
		["图论","路",[]],["资料","讲义",[],"",""],["拓扑","连通",[0,3,4]],
		["分析","度量",[]],["拓扑","开集",[3]],["图论","回路",[0]]
	]);
	const home=model.nodes[2].c;
	function frame(c,peer=-1,z=1,hover=null)
	{
		const lens={home:c,chapter:-1,direction:"in",peer};
		const scope=course_view(model,lens),edge=c<0?null:scope.rows[0];
		const view={...lens,...scope,edge,endpoints:new Set(scope.rows.flat())};
		const scene=star_scene(model,atlas,view,1040,650,55,54);
		const ctx={measureText:text=>({width:text.length*12})};
		const ink={field:"#f8f8f3",paper:"#fffef9",ink:"#182d29",basis:"#337994",use:"#b46b26",
			courses:["#665896","#147051","#4a5787"]};
		return star_frame(ctx,scene,model,view,{x:.5,y:.5,z},ink,hover,[],48);
	}
	return {model,frame,sky:frame(-1),course:frame(home),pair:frame(home,model.nodes[3].band),zoom:frame(-1,-1,2)};
}

test("every visible note is a preview target at 100%, including notes with no cross-course reference",()=>
{
	const {model,sky,course,pair}=example_frames();
	assert(!model.cross.flat().includes(5));
	assert.deepEqual(new Set(sky.objects.map(p=>p.id)),new Set(model.ids));
	assert.deepEqual(new Set(pair.objects.map(p=>p.id)),new Set([2,3,4]));
	for(const f of [sky,course,pair]) for(const p of f.objects)
	{
		for(const touch of [true,false]) assert.equal(hit_star(f,p,touch).id,p.id);
	}
	const p=sky.objects.find(s=>s.id===5);
	const box={x:p.x+2,y:p.y-8,w:54,h:16,obj:{id:17,type:"unit"}};
	assert.equal(hit_star({...sky,boxes:[box]},p,true),p);
});

test("a local preview exposes actual uses and sources without leaking a hidden course into a filtered pair",()=>
{
	const {model,frame}=example_frames();
	const at=id=>({type:"note",id});
	const local=frame(-1,-1,1,at(5)),both=frame(-1,-1,1,at(4));
	assert.deepEqual([...local.rays.keys()],["0/5"]);
	assert.equal(both.rays.get("3/4").color,"#337994");
	assert.equal(both.rays.get("4/2").color,"#b46b26");
	const pair=frame(model.nodes[2].c,model.nodes[3].band,1,at(2));
	assert.deepEqual([...pair.rays.keys()],["3/2"]);
});

test("moving lights traverse only real visible citations, in the same direction as their arrows",()=>
{
	const {model,sky,pair}=example_frames();
	const actual=new Set(model.edges.map(edge_key));
	for(const f of [sky,pair])
	{
		const lights=currents(f,1040,650);
		assert(lights.length>0&&lights.length<=34);
		for(const line of lights)
		{
			assert(actual.has(edge_key(line.path)));
			const [i,j]=line.path,points=trace_path(f.positions,line);
			for(const axis of ["x","y"])
			{
				assert.equal(points[0][axis],f.positions[i][axis]);
				assert.equal(points.at(-1)[axis],f.positions[j][axis]);
			}
			for(let k=1;k<points.length;k++)
			{
				assert(points[k].length>points[k-1].length);
				assert(Math.abs(points[k].angle-points[k-1].angle)<=Math.PI);
			}
		}
	}
});

test("the sky moves each note and its attached curves instead of crossfading two graphs",()=>
{
	const {model,sky,course,pair}=example_frames();
	const sample=star_transition(sky,course,model.ids,true),t=.45;
	assert.equal(sample(0),sky);
	const moving=sample(t);
	assert.equal(moving.positions[1],undefined);
	for(const i of model.ids) for(const axis of ["x","y","r"])
		assert.equal(moving.positions[i][axis],mix(sky.positions[i][axis],course.positions[i][axis],ease(t)));
	const key="3/2",control=frame=>frame.positions[3].x+frame.rays.get(key).ux;
	assert.deepEqual(moving.rays.get(key).path,[3,2]);
	assert(Math.abs(control(moving)-mix(control(sky),control(course),ease(t)))<1e-8);
	assert.equal(sample(1),course);
	const through=star_transition(course,pair,model.ids)(.23);
	assert(through.rays.get("0/2").opacity<course.rays.get("0/2").opacity);
	assert.equal(through.labels.size,new Set([...course.labels.keys(),...pair.labels.keys()]).size);
});

test("interruptions resume on the displayed frame and preserve real citations and zoom anchors",()=>
{
	const {model,sky,course,pair,zoom}=example_frames();
	let shown=star_transition(sky,course,model.ids)(.31);
	const allowed=new Set(model.edges.map(edge_key));
	for(const next of [pair,course,sky,pair,zoom,course])
	{
		const state=structuredClone(shown);
		const sample=star_transition(shown,next,model.ids);
		assert.equal(sample(0),shown);
		const part=sample(.38);
		assert.deepEqual(shown,state);
		for(const [key] of part.rays) assert(allowed.has(key));
		const edges=part.lines.flatMap(b=>b.segments.map(edge_key));
		assert.equal(edges.length,new Set(edges).size);
		for(const [,l] of part.labels) assert(Number.isFinite(l.x+l.y+l.opacity));
		assert.equal(sample(2),next);
		shown=part;
	}
	const half=star_transition(sky,zoom,model.ids)(.5);
	for(const i of model.ids)
		assert(Math.abs(half.positions[i].x-520-(sky.positions[i].x-520)*half.camera.z)<1e-7);
});
