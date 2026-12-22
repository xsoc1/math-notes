// The direction is always cited result -> place of use. Count distinct pairs
// of notes, not occurrences of the same link inside a paragraph.
export function graph_scope(model,home,chapter=-1,keys=[])
{
	const {courses,units,nodes,bands}=model;
	const course=courses[home],unit=units[chapter],multi=keys.length>1;
	if(!course&&!multi) return null;
	const chosen=multi?courses.filter(c=>keys.includes(c.key)):[course];
	const ids=new Set(unit?unit.ids:chosen.flatMap(c=>c.ids));
	const name=multi?chosen.map(c=>c.name).join("、"):(unit||course).name;
	const parts=(unit?[unit]:chosen.flatMap(c=>c.units.map(i=>units[i]))).map(u=>
		({unit:u,before:new Map(),after:new Map(),inside:0}));
	const stats=new Map(parts.map(item=>[item.unit.id,item]));
	const groups=[new Map(),new Map()],inside=[];
	function add(side,node,pair)
	{
		const local=unit&&node.c===home;
		const key=local?"unit:"+node.u:"band:"+node.band;
		const label=local?units[node.u].name:bands[node.band].name;
		const rows=groups[side];
		if(!rows.has(key)) rows.set(key,{name:label,course:node.c,chapter:local?node.u:-1,rows:[]});
		rows.get(key).rows.push(pair);
	}
	for(const id of ids)
	{
		const n=nodes[id],part=stats.get(n.u);
		for(const a of n.basis)
		{
			const other=nodes[a],pair=[a,id];
			if(!ids.has(a))
			{
				if(!multi) add(0,other,pair);
				continue;
			}
			inside.push(pair);
			if(n.u===other.u) part.inside++;
			else
			{
				if(!part.before.has(other.u))
				{
					const pairs=[];
					part.before.set(other.u,pairs);
					stats.get(other.u).after.set(n.u,pairs);
				}
				part.before.get(other.u).push(pair);
			}
			if(multi&&other.c!==n.c)
			{
				add(0,other,pair);
				add(1,n,pair);
			}
		}
		if(!multi) for(const b of n.uses)
			if(!ids.has(b)) add(1,nodes[b],[id,b]);
	}
	const sides=groups.map(side=>[...side.values()].sort((a,b)=>b.rows.length-a.rows.length||a.course-b.course));
	const counts=sides.map(side=>side.reduce((sum,g)=>sum+g.rows.length,0));
	const kind=multi?"课程组":unit?"章节":"课程";
	const labels=multi?["提供依据","使用依据"]:unit?["本章引用","引用本章"]:["本课引用","引用本课"];
	return {name,kind,course,unit,chosen,ids,parts,inside,sides,counts,labels,multi};
}

export function scope_link(scope)
{
	const params=new URLSearchParams();
	for(const c of scope.chosen) params.append("course",c.key);
	if(scope.unit) params.set("chapter",scope.unit.name);
	return "#graph?"+params;
}

export function scope_material(scope,model)
{
	const {kind,name,ids,inside,sides,counts,labels,parts}=scope;
	const summary=[name+" · "+ids.size+" 篇结构化笔记，内部 "+inside.length+" 条引用。",
		"统计陈述所需的定义和证明、推导中实际用到的依据。箭头从依据指向使用处，同向的笔记对只计一次。区分定义前提和证明步骤。"];
	for(const [i,side] of sides.entries())
	{
		const rows=side.map(g=>
		{
			const pair=g.rows[0].map(id=>model.nodes[id].title);
			return g.name+" "+g.rows.length+" 条，例："+pair.join(" → ");
		});
		summary.push(labels[i]+"（"+counts[i]+" 条）："+(rows.join("；")||"无")+"。");
	}
	if(scope.unit)
	{
		summary.push("本章笔记："+Array.from(ids,id=>model.nodes[id].title).join("、")+"。");
	}
	else
	{
		const names=new Map(parts.map(p=>[p.unit.id,p.unit.name]));
		for(const p of parts)
		{
			const basis=Array.from(p.before.keys(),i=>names.get(i));
			summary.push(p.unit.name+"（"+p.unit.ids.length+" 篇）"+(basis.length?"引用："+basis.join("、"):""));
		}
	}
	const text=summary.join("\n");
	return {title:name,header:name+" · "+kind+"脉络",label:kind+"脉络",summary:true,
		href:scope_link(scope),
		text:text.slice(0,9600),clipped:text.length>9600,links:[],picked:true};
}
