---
title: "SL · 正交展开与谱理论"
tags: [SL, spectral-theory, sl-lecture, navigation]
note_type: "专题导读"
source_chapter: "第 4–9 章"
---

# SL · 正交展开与谱理论

[[SL谱理论讲义总览|返回 SL 谱理论讲义总览]]

| 章 | 章名 | 章内入口 (＊选读) |
|---|---|---|
| 4 | [[特征函数正交性与广义Fourier级数\|正交补、对偶性与完备性]] | [[特征函数正交性与广义Fourier级数#^kernel-dichotomy\|核的闭包]], [[特征函数正交性与广义Fourier级数#^constraint-combinations\|连续组合]], [[特征函数正交性与广义Fourier级数#^legendre-common\|Legendre 本征方向]] |
| 5 | [[自伴边界条件与Hilbert空间框架\|一维 Sobolev 空间, 算子域与边界形式]] | [[自伴边界条件与Hilbert空间框架#^min-max-adjoints\|最小与最大算子]], [[自伴边界条件与Hilbert空间框架#^boundary-dictionary\|边界角和 Robin 参数]], [[自伴边界条件与Hilbert空间框架#^sobolev-polynomial-density\|高阶迹与多项式逼近]] |
| 6 | [[Green函数预解式与紧性\|Green 函数, 紧预解式与自伴性]] | [[Green函数预解式与紧性#^form-resolvent\|型域与预解算子]], [[Green函数预解式与紧性#^nonreal-resolvent\|非实满射点]] |
| 7 | [[完备性与Fourier收敛\|紧自伴谱定理与特征函数完备性]] | [[完备性与Fourier收敛#^dirichlet-phase-lambda\|相位和归一化]], [[完备性与Fourier收敛#^dirichlet-oscillation\|谱序号与零点数]], [[完备性与Fourier收敛#^compact-review\|＊紧自伴谱分解与截断误差]], [[完备性与Fourier收敛#习题 7.1\|有限弦与半线弦]] |
| 8 | [[特征值的变分刻画与单调性\|变分原理, 系数单调性与方向导数]] | [[特征值的变分刻画与单调性#^projection-point-error\|点值的截断误差]], [[特征值的变分刻画与单调性#^dirichlet-poincare\|Poincaré 不等式]], [[特征值的变分刻画与单调性#^strict-monotonicity\|增重与正负谱]], [[特征值的变分刻画与单调性#^below-first\|移位范围]] |
| 9 | [[特征值渐近与Weyl公式\|特征值渐近与 Weyl 公式]] | [[特征值渐近与Weyl公式#^fig-nodal-string\|中点测量]], [[特征值渐近与Weyl公式#^piecewise-weyl\|分段系数的渐近式]], [[特征值渐近与Weyl公式#^moving-dirichlet-zero-speed\|＊移动端点与追踪零点]], [[特征值渐近与Weyl公式#^integrable-ivp\|可积系数下的紧预解式]], [[特征值渐近与Weyl公式#^phase-uniform\|相位的一致估计]], [[特征值渐近与Weyl公式#^phase-comparison\|相位比较]], [[特征值渐近与Weyl公式#^integrable-schrodinger\|可积势的 Weyl 公式]], [[特征值渐近与Weyl公式#^integrable-oscillation\|单端交错与振荡]], [[特征值渐近与Weyl公式#^adjacent-nodes\|零点交错]], [[特征值渐近与Weyl公式#^flux-weyl\|可积系数和零点分布]] |

^chapters

**同一根弦.** 若只增加密度, [[特征值的变分刻画与单调性#^strict-monotonicity|正谱与负谱]]怎样移动? 在共同的固定移位下, 这决定[[谱逼近与最优子空间#^width-variation|有限维宽度]]的变化方向. 对[[谱逼近与最优子空间#习题 19.6|固定总质量下的密度变化]], 少数振型与高频首项要分别用[[特征值的变分刻画与单调性#^eq-fh-full|变分公式]]和[[特征值渐近与Weyl公式#^eq-weyl-count|Weyl 公式]]计算.

**两条求逆路线.** 从[[自伴边界条件与Hilbert空间框架#^min-max-adjoints|互为伴随的最小与最大算子]]出发, 对照[[Green函数预解式与紧性#^form-resolvent|型域中的解]]与[[Green函数预解式与紧性#^green-inverse|由两个齐次解构造的核]]. 再读[[特征值的变分刻画与单调性#^green-evaluation|点值的表示公式]], 看[[特征值渐近与Weyl公式#^one-point-cut|增加一个内点约束]]怎样改变预解算子.

**零点与谱序.** 从[[完备性与Fourier收敛#^dirichlet-oscillation|两端 Dirichlet]]出发, 用[[特征值渐近与Weyl公式#^moving-end-phase-index|左端固定时的相位编号]]得到[[特征值渐近与Weyl公式#^separated-oscillation|一般实分离条件的零点计数]]. [[特征值渐近与Weyl公式#^flux-parameter|固定一点改变参数]]与沿区间改变位置, 相位的单调性有何不同?

**从正则到奇异.** [[Liouville标准形#^liouville-explicit|第 2 章的换元]]在光滑函数上给出微分恒等式, [[特征值渐近与Weyl公式#^liouville-operators|引理 9.1]] 再检验两个算子域是否对应. 当端点处的系数退化时, 转到[[S1 奇异端点的选解|专题一]], 比较有限能量与零通量的要求. 可分别用[[S1 奇异端点的选解#习题 S1.1|习题 S1.1]]选择有限能量解, 用[[S1 奇异端点的选解#习题 S1.2|习题 S1.2]]判断零通量方程的可解性.

先看[[特征值渐近与Weyl公式#^integrable-cut|有限个分点]]为何能确定阈值以下的模态组合. 在无穷远处怎样选解? 比较[[S1 奇异端点的选解#^weyl-alternative|两种端点]]和[[S1 奇异端点的选解#^weyl-circle|极限圆周上的边界角]]. 把[[S1 奇异端点的选解#^weyl-data|两端的 Weyl 系数]]代回 Green 核, 再读[[S1 奇异端点的选解#^weyl-halfline|半线的谱变换]].

**同一个解算子.** [[完备性与Fourier收敛#习题 7.1|习题 7.1]]在半线上构造一列散开的函数. [[S1 奇异端点的选解#^weyl-halfline|谱变换]]把这个解算子化成乘以 $1/x$. 到[[S2 一般左定理论与插值空间#^continuous-width|专题二的最坏误差]]再看, 阻碍有限秩逼近的正是谱底附近那一小段. [[S2 一般左定理论与插值空间#^band-rank-width|谱带的秩]]给出了任意精度下所需的维数.

## 为什么没有遗漏振型?

从左端出发解方程, 右端条件选出一列参数. 即使能把这些参数逐个排好, 还有一个问题: 若某个位形同全部振型都正交, 它是否一定为零?

**从边值问题到紧算子.** [[自伴边界条件与Hilbert空间框架|第 5 章]]分清求位移时要施加的条件和计算能量时要保留的条件. [[Green函数预解式与紧性|第 6 章]]给定外力求位移, 用两端的解写出 Green 核. [[完备性与Fourier收敛#^sl-spectral|第 7 章]]对这个紧的预解算子作谱分解. 它的核空间只有零向量, 于是上述问题就有了答案.

**从展开到估计.** 用前 $M$ 个振型逼近整根弦, 剩余的能量如何限制位移误差? [[特征值的变分刻画与单调性#^form-parseval|第 8 章]]把能量写成带权平方和, [[特征值渐近与Weyl公式|第 9 章]]估计这些权增长得多快. 从同一个相位还可以读出, 当振动频率升高时, 弦上的零点会集中在哪里.

若把弦的一端移到无穷远, 哪一步会失效? [[S1 奇异端点的选解#^weyl-halfline|专题一的半线弦]]与[[S2 一般左定理论与插值空间#^multiplier-width|专题二的谱带]]可接在一起读.
