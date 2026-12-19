// Derive course membership from the note, never from the presentation list.
// Hard exclusions precede folders: even a tagged theorem in an assignment
// belongs to the supporting material, not to the knowledge graph.
const definitions=/^(定义|概念|definition|concept)$/i;
const results=/^(定理|引理|命题|推论|性质|原理|判据|结论|公理|法则|theorem|lemma|proposition|corollary|property|principle|criterion|result|axiom)$/i;
const structured=/^(结构化笔记|知识条目|知识点|structured(?: notes?)?)$/i;
const lectures=/^(讲义|课程讲义|课堂讲义|单元讲义|专题讲义|整合讲义|整体讲义|教师讲义|课程记录|课堂笔记|课记|lectures?(?: notes?)?)$/i;
const guide=/^(导航|目录|导读|总览|索引|导航页|overview|navigation|index|guide|readme)$|(?:总览|导读|导航|目录|(?:课程|章|章节|单元|课次|专题|分类|分篇|问题|习题|讲义|笔记)索引)$|[-/](?:overview|navigation|index)$/i;
const support=/^(作业|课后作业|课程作业|测验|测试|自测|试卷|模拟卷|考试|练习|例题集|配套习题|习题|习题集|习题册|题集|题解|解答|参考答案|参考资料|配套资料|课程资料|教材原件|教材原文|教师原件|原件|原文|原书|附件|备课说明|考前速查|homework|assignments?|quiz(?:zes)?|exams?|exercises?|exercise-book|solutions?|problem sets?|attachments?|originals?)$/i;
const plain=value=>typeof value==="string"?value.trim():"";
const category=value=>plain(value).toLowerCase().replace(/[_-]+/g," ");
const unnumbered=s=>s.replace(/^\d+(?:[._-]\d+)*[_ .、-]+/,"");
const asType=value=>definitions.test(value)?"定义":results.test(value)?"定理":"";

function track(folder)
{
	const name=category(unnumbered(folder));
	if(structured.test(name)) return "structured";
	if(lectures.test(name)) return "lecture";
}

// Both 课程/讲义/第2章 and 课程/第2章/讲义 occur in course archives.
// A nested course keeps its whole prefix to disambiguate namesakes.
function placement(parts)
{
	const mark=parts.findIndex(d=>track(d));
	let depth=mark;
	while(depth>1 && /^(?:第[\d零〇一二两三四五六七八九十百千 ]+(?:[章篇册]|单元)|(?:chapter|unit)[ _-]*\d+)/i.test(parts[depth-1])) depth--;
	return {mark,depth};
}
export function course_roots(paths)
{
	const roots=new Set();
	for(const p of paths)
	{
		const parts=p.split("/").slice(0,-1);
		const {depth}=placement(parts);
		if(depth>0) roots.add(parts.slice(0,depth).join("/"));
	}
	return roots;
}

const digits="零一二三四五六七八九";
function number(text)
{
	if(/^\d+$/.test(text)) return Number(text);
	let value=0,part=0;
	for(const ch of text.replaceAll("两","二").replaceAll("〇","零"))
	{
		const unit={十:10,百:100,千:1000}[ch];
		if(unit) {value+=(part||1)*unit;part=0;}
		else part=part*10+digits.indexOf(ch);
	}
	return value+part;
}
const ordinal=/第\s*([零〇一二两三四五六七八九十百千\d]+)\s*(?:[讲课章节篇周]|单元)/;
function order(text)
{
	const match=text.match(ordinal) || text.match(/^(?:(?:chapter|lecture|unit)\s*[_-]?\s*|§\s*)?(\d+)(?=[\s._、:：-]|$)/i);
	return match?number(match[1]):null;
}
function field_order(...values)
{
	for(const value of values) if(value!=null && String(value).trim()!=="" && Number.isFinite(Number(value))) return Number(value);
}

// Preserve the numbering used in the older course material. These rules only
// affect ordering and labels, not the admission of a course to the catalog.
function lecture_order(p,props,name,heading)
{
	const explicit=field_order(props.sequence,props.order,props.lecture_number,props.lecture_chapter);
	if(explicit!=null) return explicit;
	if(p.startsWith("MATLAB/课程讲义/"))
	{
		const lesson=name.match(/^(\d+)([A-Z]?)_/);
		if(lesson) return Number(lesson[1])*10+"ABCD".indexOf(lesson[2]||"A");
	}
	const section=heading.match(/^§(\d+)\.(\d+)/);
	if(p.startsWith("数学物理方程/") && section) return (section[1]==="2"?5:11)+Number(section[2]);
	if(p.startsWith("李代数/") && name==="李代数基础课程记录") return 1;
	if(p.startsWith("高等概率论/") && name.startsWith("从正交到独立")) return 2;
	if(props.note_type==="整合讲义" || name==="课程总导入" || name==="Chapter_01_Overview") return 0;
	return order(name)??order(heading)??field_order(props.chapter)??0;
}

function primary_type(name,heading,body)
{
	const block=body.match(/^>\s*\[!([\w-]+)\][+-]?\s*([^\n]*)/m);
	const prefix=/^(?:原书)?(定义|概念|定理|命题|引理|性质|推论|原理|判据|结论|definition\b|theorem\b|lemma\b|proposition\b|corollary\b)/i;
	for(const text of [block?.[1],block?.[2],heading,name])
	{
		if(!text) continue;
		const label=unnumbered(text.replace(/^\*+/,""));
		const type=asType(label.match(prefix)?.[1]) || asType(label.match(/(定义|定理|命题|引理|性质|推论|原理|判据)$/)?.[1]);
		if(type) return type;
	}
	return "条目";
}

export function classify(p,props,body,roots)
{
	const parts=p.split("/"),name=parts.pop().replace(/\.md$/i,"");
	const tags=[props.tags||[]].flat().join(" ").toLowerCase().split(/[\s,#]+/).filter(Boolean);
	const labels=[props.note_type,props.type,props.stage_type,props["类型"]].map(plain).filter(Boolean);
	const {mark,depth}=placement(parts);
	const declared=plain(props.course)||plain(props["课程"]);
	let start=depth;
	if(mark<0)
	{
		start=parts.length;
		while(start>1 && !roots?.has(parts.slice(0,start).join("/"))) start--;
	}
	const root=parts.slice(0,start).join("/");
	// Preserve the existing summer-school deep links and offline IDs.
	const course=declared||(parts[0]==="2026浙大暑期学校"?parts[0]:root)||"仓库";
	const subfolders=parts.filter((_,i)=>i>=start && i!==mark);
	// Only explicit navigation tags suppress statement bookmarks. A course
	// overview can still contain mathematics worth bookmarking and searching.
	const nav=tags.some(t=>t==="navigation"||t.startsWith("navigation/"));
	const isGuide=tags.some(t=>guide.test(t)) || labels.some(t=>guide.test(t)) ||
		guide.test(unnumbered(name)) || guide.test(plain(props.title)) || subfolders.some(d=>guide.test(unnumbered(d)));
	const entry={course,nav,kind:""};
	const excluded=parts.some(d=>support.test(unnumbered(d))) || support.test(unnumbered(name)) ||
		labels.some(t=>support.test(t)||/作业|测验|习题集|题解/.test(t)) ||
		tags.some(t=>support.test(t.split("/").at(-1))) ||
		/^(?:第[一二三四五六七八九十\d]+[次周章])?(?:作业|习题集|测验|配套习题|试卷|备课说明|课后练习|quiz\b|homework\b)|(?:习题集|习题册|参考映射|文档映射表)$|^符号表$/i.test(unnumbered(name));
	if((!root && !declared) || nav || isGuide || excluded) return entry;
	// The MATLAB mirror tags tools, reference sheets and exam prep as
	// lectures too. Keep those separate from its regular course stream.
	if(p.startsWith("MATLAB/期末备考/") || p.startsWith("MATLAB/课程讲义/") && /^(工具|补充)_/.test(name)) return entry;

	const explicit=labels.map(asType).find(Boolean);
	const tagTypes=tags.flatMap(t=>t.split("/")).map(category);
	const fromTags=tagTypes.map(asType).find(Boolean);
	const folder=mark>=0 && track(parts[mark]);
	// Keep an entire lecture out of the graph even when its opening
	// callout is a theorem or a legacy folder puts it among definitions.
	const isLecture=labels.some(t=>lectures.test(category(t))) || /(?:整体|整合|课程)讲义$/.test(name);
	let role=isLecture?"lecture":folder;
	if(!role)
	{
		if(explicit || labels.some(t=>structured.test(category(t)))) role="structured";
		else if(fromTags || tagTypes.some(t=>structured.test(t))) role="structured";
		else if(tagTypes.some(t=>lectures.test(t)) || /(?:第[零〇一二两三四五六七八九十百千\d]+讲|课程讲义|课堂讲义|讲义$)/.test(name)) role="lecture";
	}
	const heading=body.match(/^#[ \t]+([^\n]+)/m)?.[1]||plain(props.title);
	const inferred=(!role && declared || role==="structured") && primary_type(name,heading,body);
	if(!role && inferred && inferred!=="条目") role="structured";
	if(!role) return entry;
	if(role==="structured")
		entry.kind=explicit || fromTags || subfolders.map(asType).find(Boolean) || inferred;
	else entry.lecture=lecture_order(p,props,name,heading);
	const unit=subfolders.filter(d=>!asType(d));
	if(unit.length) entry.unit=unit.join(" / ");
	const chapter=String(props.chapter??"").trim();
	if(!entry.unit && chapter) entry.unit=/^\d+$/.test(chapter)?"第 "+Number(chapter)+" 章":chapter;
	if(entry.unit)
	{
		const chapterOrder=entry.unit.match(/^第\s*([零〇一二两三四五六七八九十百千\d]+)\s*(?:章|篇|单元)/);
		if(chapterOrder) entry.unitOrder=number(chapterOrder[1]);
	}
	const seq=field_order(props.sequence,props.order);
	if(seq!=null) entry.seq=seq;
	else if(entry.kind && !props.source_chapter && !/^\d+\.\d+/.test(heading)) entry.seq=order(name)??order(heading)??0;
	return entry;
}
