import {normalize} from "./common.js";

// Alternative names point only to the named result, not to all its applications.
const compact=s=>normalize(s).replace(/[\s-]/g,"");
const names=new Map(Object.entries({
	"条件数学期望":["条件期望","conditional expectation"],
	"共鸣定理":["一致有界原理","一致有界性原理","Banach–Steinhaus 定理","uniform boundedness principle"],
	"Cauchy–Schwarz 不等式":["柯西不等式","柯西施瓦茨不等式","柯西施瓦兹不等式","Cauchy Schwarz","Cauchy Schwarz inequality"],
	"完备度量空间的 Baire 纲定理":["Baire 纲定理","贝尔纲定理","贝尔范畴定理","Baire category theorem"],
	"Baire 纲定理":["贝尔纲定理","贝尔范畴定理","Baire category theorem"],
	"控制收敛定理":["支配收敛定理","勒贝格控制收敛定理","Lebesgue 控制收敛定理","dominated convergence theorem"],
	"单调收敛定理":["Beppo Levi 定理","单调收敛原理","monotone convergence theorem"],
	"开映射定理":["open mapping theorem"],
	"闭图像定理":["闭图定理","closed graph theorem"],
	"Banach 不动点定理":["压缩映射原理","巴拿赫不动点定理","contraction mapping theorem"],
	"Banach 逆算子定理":["有界逆定理","逆映射定理（Banach 空间）","bounded inverse theorem"],
	"保范延拓定理":["Hahn Banach 保范延拓定理","哈恩巴拿赫保范延拓定理"]
}).map(([k,v])=>[compact(k),v.map(compact)]));

const labels=new WeakMap();
function title_rank(n,q)
{
	if(!q) return 0;
	if(!labels.has(n)) labels.set(n,[compact(n.title),compact(n.aliases || "")]);
	const [name,metadata]=labels.get(n);
	if(name===q) return 160;
	const aliases=names.get(name);
	if(aliases?.includes(q) || metadata===q) return 145;
	if(name.includes(q)) return 110;
	if(aliases?.some(a=>a.includes(q)) || metadata.includes(q)) return 85;
	return 0;
}

export function locate_titles(points,query)
{
	const q=compact(query);
	if(!q) return [];
	return points.map(p=>({p,rank:title_rank(p.n,q)})).filter(x=>x.rank)
		.sort((a,b)=>b.rank-a.rank || a.p.n.title.length-b.p.n.title.length).map(x=>x.p);
}

export const search_row=zones=>zones.map(text=>({text,key:normalize(text)}));

export function ranked(notes,terms,full)
{
	const hits=[],phrase=compact(terms.join(" "));
	const parts=terms.map(word=>[word,compact(word)]);
	for(const n of notes)
	{
		let score=title_rank(n,phrase),word,zone;
		if(score===85 && full?.[n.id])
		{
			const i=full[n.id].findIndex(s=>s.key.includes(terms[0]));
			if(i>=0) {word=terms[0];zone=i;}
		}
		if(!score)
		{
			for(const [term,q] of parts)
			{
				const title=title_rank(n,q);
				if(title) {score+=title;continue;}
				const i=full?.[n.id]?.findIndex(x=>x.key.includes(term))??-1;
				if(i<0)
				{
					if(!n.tags.includes(term)) {score=-1;break;}
					score+=12;
					continue;
				}
				if(zone==null || i<zone) {word=term;zone=i;}
				score+=[60,35,5][i];
			}
			if(score<=0) continue;
			score/=parts.length;
		}
		hits.push({n,word,zone,alias:score===145 || score===85 && word==null,score:score+(n.kind?3:n.nav?-3:0)});
	}
	return hits.sort((a,b)=>b.score-a.score||a.n.title.length-b.n.title.length);
}

// TeX is still searchable. Keep formulas atomic when trimming an excerpt;
// never present a concatenation of the numerator and denominator as math.
export function snippet({text,key},word)
{
	const index=key.indexOf(word);
	const start=text.lastIndexOf("\n",index)+1,end=text.indexOf("\n",index);
	let source=text.slice(start,end===-1?undefined:end);
	if(!normalize(source).includes(word)) source=text.split("\n").find(s=>normalize(s).includes(word)) || source;
	// Scanned books also have formulas inside link labels and old OCR tags.
	const line=source.replace(/\uE000(.*?)\uE001|\$([^$]+)\$|<eq>(.*?)<\/eq>/gi,(_,tex,raw,ocr)=>
		/^[a-zA-Z0-9]+$/.test(tex??raw??ocr)?(tex??raw??ocr):"…")
		.replace(/(?:\*\*|\x60+|^>\s*|\[\[|\]\])/g,"");
	if(/\\[a-zA-Z]+|---|\$|<\/?eq>/.test(line)) return "";
	const at=Math.max(0,normalize(line).indexOf(word));
	return ((at>27?"…":"")+line.slice(Math.max(0,at-27),at+70)+(line.length>at+70?"…":""))
		.replace(/(?:…[\s，、]*){2,}/g,"…").trim();
}
