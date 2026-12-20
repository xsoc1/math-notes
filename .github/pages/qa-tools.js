// A small exact arithmetic checker. Coefficients are rational numbers;
// variable denominators require a supplied value, never cancellation.
function rational(a,b=1n)
{
	if(!b) throw Error("分母为 0，表达式在这里没有定义。");
	if(b<0n){a=-a;b=-b;}
	let x=a<0n?-a:a,y=b;
	while(y) [x,y]=[y,x%y];
	if(a.toString().length>240 || b.toString().length>240) throw Error("计算量过大，请缩短算式。");
	return [a/x,b/x];
}
const number=x=>[rational(BigInt(x))];
const show=([a,b])=>b===1n?String(a):a+"/"+b;
const add=([a,b],[c,d])=>rational(a*d+c*b,b*d);
const times=([a,b],[c,d])=>rational(a*c,b*d);
const zero=rational(0n);
function tidy(p)
{
	while(p.length>1 && !p.at(-1)[0]) p.pop();
	if(p.length>13) throw Error("只核验次数不超过 12 的一元多项式。");
	return p;
}
function sum(p,q)
{
	return tidy(Array.from({length:Math.max(p.length,q.length)},(_,i)=>add(p[i]||zero,q[i]||zero)));
}
function product(p,q)
{
	const result=Array(p.length+q.length-1).fill(zero);
	for(let i=0;i<p.length;i++) for(let j=0;j<q.length;j++) result[i+j]=add(result[i+j],times(p[i],q[j]));
	return tidy(result);
}

export function verify(expression,value="")
{
	if(expression.length>200 || value.length>48) throw Error("请缩短要核验的这一步。");
	if(/∀|\\forall/.test(expression) && /∃|\\exists/.test(expression))
		return "先标出选择次序：逐点选出的上界可能依赖输入。要得到统一上界，需要先选定同一个值，再对所有输入验证。";
	const raw=expression.replace(/\s+/g,"").replaceAll("≤","<=").replaceAll("≥",">=").replaceAll("≠","!=")
		.replaceAll("×","*").replaceAll("−","-").replaceAll("²","^2");
	const parts=raw.match(/\d+(?:\.\d+)?|[a-zA-Z]|<=|>=|!=|[+*^/=()<>-]/g)||[];
	if(!parts.length || parts.join("")!==raw) throw Error("请输入数字、一个字母变量和四则运算；乘法用 *。");
	const letters=new Set(parts.filter(s=>/^[a-zA-Z]$/.test(s)));
	if(letters.size>1) throw Error("一次只核验一个变量。");
	const variable=[...letters][0];
	let replacement;
	if(value.trim())
	{
		const m=value.trim().match(/^(-?\d+)(?:\/(-?\d+))?$/);
		if(!m) throw Error("代入值请用整数或分数，例如 1/2。");
		replacement=[rational(BigInt(m[1]),BigInt(m[2]||1))];
	}
	let i=0;
	function atom()
	{
		const token=parts[i++];
		if(token==="(")
		{
			const v=plus();
			if(parts[i++]!==")") throw Error("请检查括号。");
			return v;
		}
		if(token && token===variable) return replacement||[zero,rational(1n)];
		if(!token || !/^\d/.test(token)) throw Error("缺少数字或变量。");
		const n=(token.split(".")[1]||"").length;
		return [rational(BigInt(token.replace(".","")),10n**BigInt(n))];
	}
	function power()
	{
		if(parts[i]==="-" || parts[i]==="+") return product(number(parts[i++]==="-"?-1:1),power());
		const base=atom();
		if(parts[i]!=="^") return base;
		const exponent=parts[++i];
		if(!/^\d+$/.test(exponent)||Number(exponent)>12) throw Error("指数应为 0 到 12 的整数。");
		i++;
		if(Number(exponent)===0 && base.length===1 && !base[0][0]) throw Error("请单独核对 0 的 0 次幂约定。");
		let v=number(1);
		for(let j=0;j<Number(exponent);j++) v=product(v,base);
		return v;
	}
	function multiply()
	{
		let p=power();
		while(["*","/"].includes(parts[i]))
		{
			const divide=parts[i++]==="/",q=power();
			if(divide && q.length>1) throw Error("分母含变量，请先指定代入值。");
			p=product(p,divide?[rational(q[0][1],q[0][0])]:q);
		}
		return p;
	}
	function plus()
	{
		let p=multiply();
		while(["+","-"].includes(parts[i]))
			p=sum(p,product(number(parts[i++]==="-"?-1:1),multiply()));
		return p;
	}
	let a=plus();
	const checks=[];
	while(i<parts.length)
	{
		const op=parts[i++];
		if(!["<","<=",">",">=","=","!="].includes(op)) throw Error("请检查运算符，乘法要写 *。");
		const b=plus(),diff=sum(a,product(number(-1),b));
		if(a.length>1 || b.length>1)
		{
			if(op!=="=") throw Error("请代入有理数，再比较大小。");
			const k=diff.findIndex(c=>c[0]!==0n);
			if(k>=0)
			{
				for(let x=0;x<=12;x++)
				{
					const val=diff.reduceRight((v,c)=>add(times(v,rational(BigInt(x))),c),zero);
					if(val[0]) return "不是恒等式。取 "+variable+" = "+x+"，左边减右边等于 "+show(val)+"。";
				}
			}
			checks.push("两边对应系数相等，恒等式成立。");
		}
		else
		{
			const d=diff[0][0];
			const valid={"<":d<0n,"<=":d<=0n,">":d>0n,">=":d>=0n,"=":d===0n,"!=":d!==0n}[op];
			checks.push(show(a[0])+" "+op+" "+show(b[0])+(valid?" 成立。":" 不成立。"));
		}
		a=b;
	}
	if(!checks.length && a.length>1) throw Error("请给出等式或代入值。");
	const result=checks.length?checks.join(" "):"结果："+show(a[0]);
	return replacement && variable?"代入 "+variable+" = "+show(replacement[0])+"："+result+" 这只核对了本次代入。":result;
}

// A notation search, not a proof of equivalence. Preserve operator order,
// repeated variables, commands and grouping; ignore spacing and dummy names.
const compact=tex=>tex.replace(/\\(?:left|right|displaystyle)\b|\\[,!;:]|\s+/g,"")
	.replace(/\\[dt]frac/g,"\\frac");
export function shape(tex)
{
	const names=new Map();
	return compact(tex).replace(/\\[a-zA-Z]+|[a-zA-Z]/g,token=>
	{
		if(token.length!==1) return token;
		if(!names.has(token)) names.set(token,names.size);
		return "@"+names.get(token)+":";
	});
}

export async function find_math(rows,query,active)
{
	const pattern=compact(query.replace(/^\$+|\$+$/g,""));
	const structure=pattern.length>1?shape(pattern):null;
	const hits=[];
	if(!pattern) return hits;
	let start=performance.now();
	for(const [id,zones] of rows.entries())
	{
		for(const [,tex] of zones.join("\n").matchAll(/\uE000(.*?)\uE001/g))
		{
			if(compact(tex).includes(pattern) || structure && tex.length<1200 && shape(tex)===structure)
			{
				hits.push({id,tex});
				break;
			}
		}
		if(hits.length>=30 || !active()) break;
		if(performance.now()-start>8)
		{
			await new Promise(done=>setTimeout(done,0));
			start=performance.now();
		}
	}
	return hits;
}
