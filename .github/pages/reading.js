// Both the overview and the sidebar use these same courses, tracks and ordered sections.
export const tracks=["结构化笔记","讲义"];
// Optional cover art and short descriptions. A new course never needs a row here.
export const subjects={
	"泛函分析":["H","度量空间、线性算子与谱理论"],
	"拓扑学 Munkres":["τ","集合、连续性与拓扑空间"],
	"高等概率论":["P","测度论基础、条件期望与极限定理"],
	"数学物理方程":["∂","调和方程、热传导与波动方程"],
	"李代数":["𝔤","李括号、表示与根系"],
	"SL谱理论":["λ","Sturm–Liouville 问题"],
	"变分法":["δ","变分法基本引理"],
	"代数几何初步":["V","Reid 代数几何讲义"],
	"代数几何课程记录":["X","2026 浙大暑期学校"],
	"黎曼几何课程记录":["K","2026 浙大暑期学校"],
	"MATLAB":["M","数值计算、程序设计与实验"]
};
const names={"SL谱理论":"SL 谱理论","代数几何课程记录":"代数几何 · 暑校","黎曼几何课程记录":"黎曼几何 · 暑校"};
export const title=key=>Object.hasOwn(names,key)?names[key]:key.replaceAll("/"," · ");
export const note_tone=n=>n.kind==="定义"?"blue":n.kind==="定理"?"gold":"other";
export function course_order(keys)
{
	const present=new Set(keys);
	const existing=Object.keys(subjects).filter(key=>present.has(key));
	const discovered=[...present].filter(key=>!Object.hasOwn(subjects,key));
	return existing.concat(discovered.sort((a,b)=>collator.compare(title(a),title(b))));
}
export function subject(key,pair)
{
	if(Object.hasOwn(subjects,key)) return subjects[key];
	const short=key.split("/").at(-1);
	const units=[];
	for(const t of pair) for(const [name,pages] of t.sections)
	{
		const samples=name?[name]:pages.slice(0,3).map(n=>n.title);
		for(const text of samples)
		{
			const label=text.replace(/^(?:第\s*[\d一二三四五六七八九十百]+\s*[讲章节]|chapter\s*\d+|\d+(?:\.\d+)*)[\s.：:_、-]*/i,"").trim();
			if(label && label!==short && !units.includes(label)) units.push(label);
			if(units.length>=3) break;
		}
		if(units.length>=3) return [short[0],units.join("、")];
	}
	return [short[0],units.join("、")];
}
export function course_key(n)
{
	if(n.course!=="2026浙大暑期学校") return n.course;
	return n.p.split("/").length>2?n.p.split("/")[1]:n.course;
}
export function entry_title(n)
{
	if(n.p==="README.md") return "仓库说明";
	if(n.lecture==null) return n.title;
	if(n.course==="SL谱理论" && n.lecture) return "第 "+n.lecture+" 章　"+n.title;
	if(n.course==="拓扑学 Munkres" && n.p.endsWith("/Chapter_01_Overview.md")) return "集合论与逻辑";
	return n.title;
}

const collator=new Intl.Collator("zh-CN",{numeric:true});
function section_name(n,topology)
{
	const unit=n.course==="高等概率论"?n.unit?.split(" / ").at(-1)||"":n.unit||"";
	if(n.course==="拓扑学 Munkres")
	{
		const number=Number(unit.match(/\d+/)?.[0]);
		return topology.get(number)||unit;
	}
	const match=unit.match(/^(\d+)[_ ]+(.+)/);
	if(!match) return unit;
	const prefix=n.course==="高等概率论"?"第 "+Number(match[1])+" 章":match[1];
	return prefix+"　"+match[2].replaceAll("_"," ");
}

// These guides list the actual teaching order, including unnumbered lectures
// and multiple Lie algebra results from the same subsection.
function guide_positions(notes)
{
	const positions=new Map();
	for(const guide of notes)
	{
		if(guide.p.endsWith("/专题总览.md") && guide.course==="泛函分析")
		{
			const unit=guide.p.slice(0,guide.p.lastIndexOf("/")+1);
			guide.links.filter(i=>notes[i].p.startsWith(unit)).forEach((id,i)=>positions.set(id,i));
		}
		if(guide.p.startsWith("李代数/结构化笔记/单元导读/") || guide.p==="2026浙大暑期学校/课程总结.md")
			guide.links.forEach((id,i)=>positions.set(id,i));
	}
	return positions;
}
// A reading sequence follows the rendered list, never the graph or the visit history.
function sequence(pages)
{
	for(const [i,n] of pages.entries())
	{
		n.prev=pages[i-1]?.id;
		n.next=pages[i+1]?.id;
	}
}

// The two volumes share chapter numbering, so a volume starts a heading, not a new sequence.
function volume_headings(track)
{
	const headings=new Map();
	let volume;
	for(const [name,pages] of track.sections)
	{
		const dir=pages[0].p.split("/").slice(0,-2).join("/");
		const match=dir.match(/\/\d+_([上下]册)_(.+)$/);
		if(!match) continue;
		if(dir!==volume?.dir)
		{
			volume={dir,label:match[1],subject:match[2],count:0};
			headings.set(name,volume);
		}
		volume.count+=pages.length;
		for(const n of pages) n.volume=volume.label;
	}
	return headings;
}
export function reading_list(notes)
{
	const positions=guide_positions(notes);
	const rank=n=>positions.get(n.id)??Infinity;
	const topology=new Map();
	for(const n of notes)
	{
		if(n.course!=="拓扑学 Munkres" || !n.nav) continue;
		const chapter=n.title.match(/^第\s*(\d+)\s*章\s*(.+)/);
		if(chapter) topology.set(Number(chapter[1]),"第 "+Number(chapter[1])+" 章　"+chapter[2]);
	}
	const courses=new Map(),extras=new Map();
	for(const n of notes)
	{
		const key=course_key(n);
		if(!n.kind && n.lecture==null)
		{
			if(!extras.has(key)) extras.set(key,[]);
			extras.get(key).push(n);
			continue;
		}
		if(!courses.has(key)) courses.set(key,tracks.map(()=>({sections:new Map(),count:0})));
		const track=courses.get(key)[n.kind?0:1],name=section_name(n,topology);
		if(!track.sections.has(name)) track.sections.set(name,[]);
		track.sections.get(name).push(n);
		track.count++;
	}
	for(const [key,pair] of courses)
	{
		for(const track of pair)
		{
			track.sections=new Map([...track.sections].sort(([a,left],[b,right])=>
				left[0].unitOrder-right[0].unitOrder || collator.compare(a,b)));
			for(const pages of track.sections.values())
			{
				pages.sort((a,b)=>
				{
					if(a.kind) return a.seq-b.seq||rank(a)-rank(b)||collator.compare(a.info,b.info)||collator.compare(a.p,b.p);
					if(key==="泛函分析" || a.course==="2026浙大暑期学校") return rank(a)-rank(b)||a.lecture-b.lecture;
					return a.lecture-b.lecture || collator.compare(a.p,b.p);
				});
			}
			sequence([...track.sections.values()].flat());
		}
		const volumes=volume_headings(pair[0]);
		if(volumes.size) pair[0].volumes=volumes;
	}
	for(const pages of extras.values())
	{
		pages.sort((a,b)=>material_order(a,notes)-material_order(b,notes));
		sequence(pages);
	}
	const groups=[
		{label:"结构化笔记与讲义",keys:[]},
		{label:"仅结构化笔记",keys:[]},
		{label:"其他课程讲义",keys:[]}
	];
	for(const key of course_order(courses.keys()))
	{
		const [structured,lectures]=courses.get(key);
		groups[!structured.count?2:lectures.count?0:1].keys.push(key);
	}
	return {courses,groups:groups.filter(g=>g.keys.length),extras};
}

// Sort chapter guides and weekly assignments by their printed numbers, not filenames.
function material_order(n,notes)
{
	if(n.p==="跨主题阅读索引.md") return -1;
	const heading=n.title.match(/(?:第\s*|Chapter\s+|作业\s*)(\d+|[一二三四五六七八九十]+)/);
	if(heading)
	{
		const num=heading[1];
		if(/^\d/.test(num)) return Number(num);
		const units="〇一二三四五六七八九".indexOf(num.at(-1));
		return num.startsWith("十")?10+Math.max(units,0):units;
	}
	if(n.p.includes("/单元导读/"))
	{
		const entry=n.links.map(id=>notes[id]).find(note=>note.kind);
		if(entry) return Math.floor(entry.seq/100000);
	}
	return 0;
}
