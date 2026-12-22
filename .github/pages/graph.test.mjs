import assert from "node:assert/strict";
import test from "node:test";
import {begin_frame,network,neighborhood,course_pairs,layer_edges,path_highlighter,gestures} from "./graph.js";
import {simple_paths,pages} from "./paths.js";
import {index_note,add_prerequisites} from "./citations.mjs";
import {graph_layers,evidence_section} from "./usage.js";
import {arrange_bundle,label_position,motion_tile,map_lines,route_bundle} from "./atlas.js";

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

test("a held touch and a two-finger pinch never turn into a click on release",()=>
{
	const canvas={getBoundingClientRect:()=>({left:30,top:20}),setPointerCapture(){}};
	const touch=(id,x)=>({pointerId:id,button:0,pointerType:"touch",clientX:x,clientY:120});
	let hold,finished=0;
	const zoom=[],clicks=[];
	gestures(canvas,{hit:()=>12,hover(){},hold:(_,e,confirm)=>{hold=confirm;},
		click:n=>clicks.push(n),pan(){},zoom_at:(...args)=>zoom.push(args),finish:()=>finished++});
	canvas.onpointerdown(touch(1,80));
	hold();
	canvas.onpointerup(touch(1,80));
	canvas.onpointerdown(touch(2,80));
	canvas.onpointerdown(touch(3,180));
	canvas.onpointermove(touch(3,230));
	canvas.onpointerup(touch(3,230));
	canvas.onpointerup(touch(2,80));
	assert.deepEqual(zoom,[[1.5,100,100]]);
	assert.equal(finished,2);
	assert.deepEqual(clicks,[]);
	canvas.onpointerdown(touch(4,80));
	canvas.onpointerup(touch(4,81));
	assert.deepEqual(clicks,[12]);
});

const palette={panel:"#1d1e28","map-far":"#2a334d","map-mid":"#394666","map-near":"#5a6484"};
const dark=key=>palette[key];

test("day wires keep the same blue ceiling across layers and match local contrast when zoomed",()=>
{
	const light=k=>({panel:"#f8f9fc","map-far":"#d1e1f3","map-mid":"#c2d6ef","map-near":"#9aaed0","map-width":".79","map-local":"1.15"})[k];
	assert.deepEqual(map_lines(light,1319,1,2),{stroke:"rgb(209,225,243)",width:.6});
	assert.deepEqual(map_lines(light,1319,3.5,2),{stroke:"rgb(194,214,239)",width:.79});
	assert.deepEqual(map_lines(light,1319,8,2),map_lines(light,25,1,2));
	assert.deepEqual(map_lines(light,25,1,2),{stroke:"rgb(154,174,208)",width:1.15});
});

test("night wires gain contrast when zoomed and dim toward the panel without changing width",()=>
{
	assert.equal(map_lines(()=>"",1319,1,2),null);
	const ink=(zoom,dim=0)=>map_lines(dark,1319,zoom,2,dim);
	assert.deepEqual(ink(1),{stroke:"rgb(42,51,77)",width:.6});
	assert.deepEqual(ink(1,1),{stroke:"rgb(38,44,65)",width:.6});
	assert.deepEqual(ink(2.25),{stroke:"rgb(50,61,90)",width:.75});
	assert.deepEqual(ink(3.5),{stroke:"rgb(57,70,102)",width:.9});
	assert.deepEqual(ink(8),map_lines(dark,35,1,2));
	assert.deepEqual(ink(24),ink(8));
	assert.equal(map_lines(dark,1319,1,1).width,.84);
});

test("the gesture bitmap uses the same opaque night ink across batches and reuses the tile while panning",()=>
{
	const strokes=[];
	const ctx={
		translate(){},beginPath(){},moveTo(){},lineTo(){},arc(){},fill(){},
		stroke(){strokes.push([this.strokeStyle,this.lineWidth,this.globalAlpha]);}
	};
	const points=Array.from({length:250},(_,i)=>({sx:i,sy:60,tone:"blue",r:2}));
	const edges=points.slice(1).map(p=>[points[0],p]);
	const cache={bitmap:{getContext:()=>ctx},zoom:.5,x:0,y:0};
	const first=motion_tile(cache,points,edges,500,300,1,250,150,dark,null,2);
	const wire=map_lines(dark,points.length,1,2);
	assert.ok(strokes.length>1);
	for(const stroke of strokes) assert.deepEqual(stroke,[wire.stroke,wire.width,1]);
	const before=strokes.length;
	const moved=motion_tile(first,points,edges,500,300,1,270,170,dark,null,2);
	assert.equal(moved.bitmap,first.bitmap);
	assert.equal(strokes.length,before);
	assert.equal(moved.dx-first.dx,20);
});

test("a restored graph clears the full bitmap without reallocating it on direction changes",()=>
{
	const canvas=Object.freeze({width:3060,height:1428});
	let scale,cleared;
	const ctx={
		canvas,
		resetTransform(){scale=[1,1];},
		clearRect(x,y,w,h){cleared=[x,y,w*scale[0],h*scale[1]];},
		setTransform(a,b,c,d,e,f){scale=[a,d];}
	};
	for(const previous of [[2,2],[1,1]])
	{
		scale=previous;
		begin_frame(ctx,1530,714,2);
		assert.deepEqual(cleared,[0,0,3060,1428]);
		assert.deepEqual(scale,[2,2]);
	}
	ctx.canvas={...canvas};
	begin_frame(ctx,901,603,1.25);
	assert.deepEqual(ctx.canvas,{width:1126,height:754});
	assert.deepEqual(cleared,[0,0,1126,754]);
	assert.deepEqual(scale,[1126/901,754/603]);
});

test("comparison merges shared notes and retains exactly the selected routes and edges",()=>
{
	const rows=[[0,1,3,5],[0,1,4,5],[0,2,4,5],[0,5]];
	const nodes=notes.map((n,id)=>({n,id}));
	const bundle=route_bundle(rows.map(row=>row.map(id=>nodes[id])));
	assert.deepEqual(ids(bundle.paths),rows);
	assert.deepEqual(ids(bundle.layers),[[0],[1,2],[3,4],[5]]);
	assert.equal(bundle.nodes.length,6);
	assert.equal(bundle.paths[1][2],bundle.paths[2][2]);
	assert.deepEqual(ids(bundle.edges).sort(),[[0,1],[0,2],[0,5],[1,3],[1,4],[2,4],[3,5],[4,5]]);
	for(const [w,h] of [[980,720],[410,840]]) for(const mode of ["both","in","out"])
	{
		arrange_bundle(bundle,w,h,mode);
		const axis=bundle.vertical?"v":"u";
		assert(bundle.edges.every(([a,b])=>mode==="in"?a[axis]>b[axis]:a[axis]<b[axis]));
	}
	assert(nodes.every(p=>!("level" in p)));
});

test("comparison preserves traversal order for conflicting ranks without inventing shortcuts",()=>
{
	const nodes=notes.map((n,id)=>({n,id}));
	for(const rows of [
		[[0,1,2,5],[0,2,1,5]],
		[[0,1,2,5],[0,2,3,4,5]],
		[[0,1,2,3,5],[0,3,2,5],[0,5]]
	])
	{
		const bundle=route_bundle(rows.map(row=>row.map(id=>nodes[id])));
		assert.deepEqual(ids(bundle.paths),rows);
		assert(bundle.edges.every(([a,b])=>a.level<b.level));
		assert.equal(bundle.layers.at(-1).length,1);
		assert.equal(bundle.layers.at(-1)[0].id,5);
		assert.deepEqual(new Set(ids(bundle.edges).map(e=>e.join())),
			new Set(rows.flatMap(row=>row.slice(1).map((p,i)=>[row[i],p].join()))));
	}
});

test("a caption avoids a nearby arrow and the graph controls",()=>
{
	const p={sx:100,sy:100,r:4};
	const screen={width:200,height:200,reserved:[{left:30,right:170,top:113,bottom:147}]};
	const label=label_position(p,54,true,screen,[],[{x:100,y:80,r:4}],true);
	assert.equal(label.y,104);
	assert(label.x+27<100 || label.x-27>100);
});

test("return boxes do not create citations or erase a citation elsewhere",()=>
{
	const link=id=>'<a href="#note/'+id+'?at=%5Euse-x">proof</a>';
	const box=(name,body)=>'<blockquote class="call"><div class="call-title">'+name+'</div>'+body+'</blockquote>';
	for(const title of ["在哪些地方用到","哪些笔记用到了本条","在哪里用到 · 4","使用处 · 高等概率论下册"])
	{
		const html=box("例题 "+link(1),link(2))+box(title,link(2)+box("证明",link(3))+link(4))+link(5);
		assert.deepEqual([...index_note(html,{}).refs.keys()],["#note/1","#note/2","#note/5"]);
	}
});

test("a definition used by a main statement is a prerequisite, not a reverse reading suggestion",()=>
{
	const block=(label,id,content)=>'<blockquote class="call note" data-block="^'+id+
		'"><div class="call-title">'+label+'</div><p>'+content+'</p></blockquote>';
	const a=(name,at="")=>'<a href="#note/'+name+(at?'?at=%5E'+at:'')+'">'+name+'</a>';
	const data=["result","metric","ball","lemma","other"].map((name,id)=>({
		p:name+".md",title:name,id,kind:id===0||id===3?"定理":"定义",proof:{}
	}));
	const html=[
		block("命题","claim",a("ball","b")+a("metric","d")+a("lemma")+a("other","example"))+
			'<h2>1. 证明</h2><p data-block="^step"><strong>证明：</strong>由'+a("metric","d")+'</p>',
		block("定义","d","由距离可以定义"+a("ball","b")),
		block("定义","b",a("metric","d")+'<i data-reason="aside"></i>'+a("other")),
		block("定理","l",a("other")+a("other"))+'<h2>例题</h2>'+block("定义","later",a("ball")),
		block("定义","o","定义内容")+block("例题","example",a("ball"))
	];
	const index=data.map((n,id)=>index_note(html[id],n));
	for(const n of data)
	{
		const entry=index[n.id];
		n.out=data.filter(m=>entry.refs.has("#note/"+m.title)).map(m=>m.id);
		for(const m of data) if(entry.proof.has("#note/"+m.title)) n.proof[m.id]=entry.proof.get("#note/"+m.title);
	}
	add_prerequisites(data,index.map(item=>item.statement));
	const {core,all}=graph_layers(data);
	assert.deepEqual(core[0].uses,{1:"^step",2:"^claim"});
	assert.equal(evidence_section(core[0],core[1]),"推导");
	assert.equal(evidence_section(core[0],core[2]),"陈述");
	assert.deepEqual(core[1].out,[]);
	assert.deepEqual(core[1].in,[0,2]);
	assert.deepEqual(core[2].out,[1]);
	assert.deepEqual(core[4].in,[3]);
	assert.deepEqual(core[3].uses,{4:"^l"});
	assert.deepEqual(all[0].out,[1,2,3,4]);
	assert.deepEqual(all[1].out,[2]);
	assert.deepEqual(all[2].out,[1,4]);
});

test("examples, navigation, linked captions and nested callouts cannot supply statement links",()=>
{
	const a='<a href="#note/tool">工具</a>';
	const box=(tag,content)=>'<blockquote class="call '+tag+'"><div class="call-title">定义'+a+'</div>'+content+'</blockquote>';
	const nested=box("note",box("example",a));
	assert.deepEqual(index_note(nested,{kind:"定义"}).statement.links,[]);
	for(const cue of ["由此可定义","另见：","下一节将引入"])
		assert.deepEqual(index_note(box("note",cue+a),{kind:"定义"}).statement.links,[]);
	const mixed=index_note(box("note","详见"+a+"。设空间满足"+a),{kind:"定理"});
	assert.deepEqual(mixed.statement.links,[{url:"#note/tool",anchor:null,at:2}]);
	for(const html of [box("example",a),'<h2>例题</h2>'+box("note",a),
		'<blockquote class="call"><div class="call-title">使用处</div>'+a+'</blockquote>'])
		assert.equal(index_note(html,{kind:"定理"}).statement,undefined);
	assert.equal(index_note(box("note",a),{kind:""}).statement,undefined);
});

test("proof extraction still excludes teaching material without hiding body links",()=>
{
	const a=name=>'<a href="#note/'+name+'">'+name+'</a>';
	const proof='<strong>证明：</strong>',end='<span class="formula">\\(\\square\\)</span>';
	const source='<blockquote class="call" data-block="^theorem"><div class="call-title">定理</div>'+a("Fubini")+'</blockquote>'+
		'<h2>1. 边界误差会放大多少</h2><p>'+proof+a("卷积")+'</p>'+
		'<h3>1.1 换序</h3><p data-block="^exchange"><span class="formula">\\(\\square u\\)</span>'+
		a("Fubini")+'，对比<i data-reason="aside"></i>'+a("对比")+'</p>'+
		'<blockquote class="call warning">'+a("反例")+'</blockquote><p>'+end+a("补充")+'</p>'+
		'<h3>1.2 另证</h3><p>'+proof+a("引理")+end+'</p>'+
		'<h2>2. 几何解释</h2><p>'+proof+a("图示")+'</p>'+
		'<h2>3. 例题与解答</h2><h3>3.1 检验</h3><p>'+proof+a("反演")+end+'</p>'+
		'<h2>4. 反例与边界</h2><p>'+a("反例")+'</p>';
	const {refs,proof:links}=index_note(source,{kind:"定理"});
	assert.equal(refs.get("#note/Fubini"),"^theorem");
	assert(refs.has("#note/反演")&&refs.has("#note/反例")&&refs.has("#note/图示"));
	assert.deepEqual([...links],[["#note/卷积",0],["#note/Fubini","^exchange"],["#note/引理",0]]);
	const mixed='<p>'+a("比较")+'，由<i data-reason="basis"></i>'+a("依据")+'得</p>';
	assert.deepEqual([...index_note(mixed,{kind:"定义"}).proof],[["#note/依据",0]]);
	assert.throws(()=>index_note('<p><i data-reason="basis"></i>空标记</p>',{kind:"定义"}),/紧贴内部链接/);
});

test("an example-only shortcut stays in the full graph and out of every proof path",()=>
{
	const raw=[{proof:{},out:[],in:[1,2]},{proof:{0:"^step"},out:[0],in:[2]},
		{proof:{1:0},out:[0,1],in:[]}].map((n,id)=>({...n,id,kind:"定理",course:id?"B":"A",title:String(id),links:n.out}));
	const {core,all}=graph_layers(raw);
	assert.deepEqual(core[0].in,[1]);
	assert.deepEqual(core[2].out,[1]);
	assert.deepEqual(core[1].uses,{0:"^step"});
	const routes=(layer,mode,a,b)=>
	{
		const g=network(layer,layout.slice(0,3),new Set(),mode);
		const next=raw.map(({id})=>Array.from(g.points.get(id).near,p=>p.id));
		return [...simple_paths(next,a,b)];
	};
	for(const direction of ["both","out","in"])
	{
		const [a,b]=direction==="in"?[2,0]:[0,2];
		assert.deepEqual(routes(core,direction,a,b),[[a,1,b]]);
		assert.deepEqual(routes(all,direction,a,b),[[a,b],[a,1,b]]);
	}
});

test("arrows lead from the cited note to its uses across levels and courses",()=>
{
	const refs=notes.map((n,i)=>({...n,out:n.links,in:notes.flatMap((m,j)=>m.links.includes(i)?[j]:[])}));
	const scope=mode=>network(refs,layout,new Set(["A","B"]),mode);
	const out=scope("out"),incoming=scope("in");
	// Note 2 cites 3. From 3 we can reach 2, while 2 traces back to 3.
	assert.deepEqual(ids(neighborhood(out.points.get(3),3)),[[3],[2]]);
	assert.deepEqual(ids(neighborhood(incoming.points.get(3),3)),[[3]]);
	assert.deepEqual(ids(neighborhood(out.points.get(1),2)),[[1],[0,2]]);
	assert.deepEqual(ids(neighborhood(incoming.points.get(2),2)),[[2],[1,3],[0]]);
	assert.deepEqual(ids(course_pairs(out,"B")),[[1,0]]);
	assert.deepEqual(ids(course_pairs(incoming,"B")),[[1,0],[2,3]]);
	assert.deepEqual(ids(course_pairs(out,"A")),[[0,1],[3,2]]);
	assert.equal(out.edges.length,3);
	assert.deepEqual(ids(out.same),ids(incoming.same));
	assert.deepEqual(ids(scope("both").cross),[[0,1],[2,3]]);
});

test("every directed layer keeps all forward parents and drops sideways and return edges",()=>
{
	// Diamond 0 -> {1,2} -> 3 -> 4, with a lateral edge, reciprocal pairs
	// and a return over two levels. The full graph must still keep them all.
	const uses=[[1,2],[0,2,3],[3],[0,2,4],[]];
	const refs=uses.map((row,id)=>({
		course:id===2?"B":"A",title:String(id),in:row,
		out:uses.flatMap((targets,i)=>targets.includes(id)?[i]:[])
	}));
	const net=(direction,courses=[])=>network(refs,layout.slice(0,5),new Set(courses),direction);
	const out=net("out"),back=net("in");
	const links=(scope,id,depth)=>ids(layer_edges(neighborhood(scope.points.get(id),depth)));
	assert.deepEqual(links(out,0,1),[[0,1],[0,2]]);
	assert.deepEqual(links(out,0,2),[[0,1],[0,2],[1,3],[2,3]]);
	assert.deepEqual(links(out,0,3),[[0,1],[0,2],[1,3],[2,3],[3,4]]);
	assert.deepEqual(links(back,4,3),[[4,3],[3,1],[3,2],[1,0],[2,0]]);
	assert.deepEqual(links(net("out",["A"]),0,3),[[0,1],[1,3],[3,4]]);
	assert.deepEqual(links(out,4,3),[]);
	assert.deepEqual([...out.points.get(3).near].map(p=>p.id),[0,2,4]);
	const trace=(scope,root,target)=>
	{
		const center=scope.points.get(root),edges=layer_edges(neighborhood(center,3));
		const lit=path_highlighter(center,edges,scope.direction)(scope.points.get(target));
		return ids(edges.filter(([a,b])=>lit.has(a)&&lit.has(b)));
	};
	assert.deepEqual(trace(out,0,3),[[0,1],[0,2],[1,3],[2,3]]);
	assert.deepEqual(trace(back,4,0),[[4,3],[3,1],[3,2],[1,0],[2,0]]);
	assert.deepEqual(trace(out,0,1),[[0,1]]);
	assert.deepEqual(trace(net("out",["A"]),0,3),[[0,1],[1,3]]);
});

test("undirected focus picks just one shortest route, including when two are equally short",()=>
{
	const edges=[[0,1],[1,2],[1,3],[2,4],[3,4],[2,3],[2,5],[5,6],[6,2],[4,7]];
	const trace=path_highlighter(0,edges,"both");
	assert.deepEqual(trace(4),new Set([0,1,2,4]));
	assert.deepEqual(trace(5),new Set([0,1,2,5]));
	assert.deepEqual(trace(1),new Set([0,1]));
	assert.deepEqual(trace(0),new Set([0]));
	assert.deepEqual(path_highlighter(0,[...edges,[4,0]],"both")(4),new Set([0,4]));
});

test("outward paths go from a basis to an application, inward paths retrace them",()=>
{
	// The application cites the basis both directly and through an intermediate note.
	const chain=[
		{course:"A",title:"basis",out:[],in:[1,2]},
		{course:"A",title:"lemma",out:[0],in:[2]},
		{course:"B",title:"application",out:[0,1],in:[]}
	];
	const paths=(direction,start,end)=>
	{
		const graph=network(chain,layout.slice(0,3),new Set(),direction);
		const neighbors=chain.map((_,id)=>Array.from(graph.points.get(id).near,p=>p.id));
		return [...simple_paths(neighbors,start,end)];
	};
	assert.deepEqual(paths("out",0,2),[[0,2],[0,1,2]]);
	assert.deepEqual(paths("in",2,0),[[2,0],[2,1,0]]);
	assert.deepEqual(paths("out",2,0),[]);
	assert.deepEqual(paths("in",0,2),[]);
});

test("directed paths match exhaustive DFS for all four-node digraphs",()=>
{
	for(let mask=0;mask<4096;mask++)
	{
		const graph=[[],[],[],[]],expected=[];
		let bit=1;
		for(let i=0;i<4;i++) for(let j=0;j<4;j++) if(i!==j)
		{
			if(mask&bit) graph[i].push(j);
			bit*=2;
		}
		function visit(path)
		{
			if(path.at(-1)===3) return expected.push(path);
			for(const next of graph[path.at(-1)]) if(!path.includes(next)) visit([...path,next]);
		}
		visit([0]);
		const chunks=[...pages(simple_paths(graph,0,3),2)];
		const actual=chunks.flatMap(chunk=>chunk.rows);
		assert.ok(actual.every((row,i)=>!i || actual[i-1].length<=row.length));
		assert.deepEqual(actual.sort(),expected.sort());
		assert.equal(chunks.length,Math.max(1,Math.ceil(expected.length/2)));
	}
});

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
		const edges=graph.flatMap((row,i)=>row.filter(j=>i<j).map(j=>[i,j]));
		const lit=path_highlighter(0,edges,"both")(4);
		if(!expected.length) assert.equal(lit.size,0);
		else
		{
			const length=Math.min(...expected.map(path=>path.length));
			assert.equal(lit.size,length);
			assert.ok(expected.some(path=>path.length===length && path.every(p=>lit.has(p))));
			assert.equal(edges.filter(([a,b])=>lit.has(a)&&lit.has(b)).length,length-1);
		}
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
