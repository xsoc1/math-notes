---
title: "§41 仿紧性"
date: 2026-07-28
tags: ["topology/munkres/chapter6", "topology/paracompactness"]
aliases: ["Paracompactness", "39_Paracompactness"]
---

# §41 Paracompactness

> [!abstract] 核心问题
> 紧性要求全空间只用有限个开集就能覆盖。若允许换成更小的开集，只要求每点附近遇到有限个成员，还能得到怎样的分离性质？

## 41.1 仿紧性的覆盖条件

> [!note] 定义（第 195 页）
> 若 $X$ 的每个开覆盖都有仍覆盖 $X$ 的局部有限开加细，则称 $X$ 仿紧。本书不把 Hausdorff 性列入定义。

这里要的是[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/开覆盖的加细#^top-refine|开加细]]，不必从原覆盖中直接选取。若要求新覆盖有限，就等价于紧性：给每个新成员选一个包含它的旧成员即可。所以紧空间一定[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧空间#^top-para|仿紧]]。 ^use-top-lecture41-definition

> [!example] 原书例 1：欧氏空间的环带
> 对 $\mathbb R^n$ 的任一开覆盖，先有限覆盖闭单位球；再对每个 $m\ge2$，有限覆盖紧环带 $m-1\le\|x\|\le m$，并把这一批开集与 $m-2<\|x\|<m+1$ 取交。

由 [[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/欧氏空间的 Heine–Borel 定理#^top-hb|Heine–Borel 定理]]，闭球与这些闭环带均紧，故每批开集均可有限选取。截取后各批仍覆盖指定环带，而每个有界球只遇有限批，故合并后局部有限。 ^use-top-lecture41-annulus

## 41.2 正规性与闭遗传

> [!note] 定理 41.1（第 196 页）
> 每个仿紧 Hausdorff 空间都正规。

^theorem-39-1

**证明：** 给定闭集 $F$ 和外点 $x$，为每个 $y\in F$ 取与 $x$ 的某邻域不交的开邻域。添 $X\setminus F$，取局部有限开覆盖加细。与 $F$ 相交的项的闭包都避开 $x$，由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族的闭包引理#^top-lfclosure|引理 39.1]]，这些项之并的闭包仍避开 $x$。这就得到了正则性。用一个闭集代替 $x$，以正则性代替 Hausdorff 性，重复上面的论证即可。$\square$ 见[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间正规#^top-paranormal|定理 41.1 的两步分离]]。 ^use-top-lecture41-normal

> [!note] 定理 41.2（第 196 页）
> 仿紧空间的闭子空间仿紧。

**证明：** 将闭子空间的开覆盖提升为环境开集，添上子空间的开补集，取局部有限开覆盖加细，再截回子空间即可。$\square$ 见[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧性的闭遗传与紧因子乘积#^top-paraprod|闭遗传与紧因子乘积]]。 ^use-top-lecture41-closed

> [!example] 原书例 2、3：闭集条件的作用
> $(0,1)$ 同胚于实轴，故仿紧，却不是实轴的闭集。另一方面，仿紧空间的开子空间不一定仿紧。

记 $S=S_\Omega$，$T=S\cup\{\Omega\}$。[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/两个正规良序空间的非正规乘积#^top-ordinalprod|有末点与无末点的两个良序空间]]给出紧 Hausdorff 空间 $T^2$ 及其不正规的开子空间 $S\times T$。此子空间仍 Hausdorff，故由定理 41.1 它不仿紧。 ^use-top-lecture41-subspace

## 41.3 加细的四种形式

> [!note] 引理 41.3（Michael，第 197–199 页）
> 设 $X$ 正则。要求每个开覆盖都有仍覆盖 $X$ 的加细时，以下四种要求等价：（i）可数局部有限的开加细；（ii）局部有限加细；（iii）局部有限闭加细；（iv）局部有限开加细。

**证明：** 由（i）取开覆盖加细 $\bigcup_n\mathcal B_n$，每层局部有限。从每一项中删去所有更早层的并。每点首次被覆盖时仍被保留，且该层原来含它的开集已避开所有后续新项。前面仅有限层，故得到（ii）。新项不一定开，这是下一步必须处理的问题。

由正则性，先取一族覆盖全空间的开集，使每项闭包都落在某个原成员内。对它用（ii），再逐项取闭包，由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族的闭包引理#^top-lfclosure|引理 39.1]]得（iii）。 ^use-top-lecture41-three

现取局部有限闭覆盖加细 $\mathcal B$，为每项选 $B\subseteq A(B)$，其中 $A(B)$ 是原成员。对只遇到有限个 $B$ 的开集组成的覆盖再用（iii），得局部有限闭覆盖加细 $\mathcal C$。令

$$
D(B)=A(B)\setminus\bigcup_{\substack{C\in\mathcal C\\C\cap B=\varnothing}}C.
$$

所删的并闭，所以 $D(B)$ 开且包含 $B$。每个 $C$ 只可能碰到与它相交的那些 $B$ 对应的 $D(B)$，只有有限个。每点附近又只有有限个 $C$，且它们盖住该邻域，故新族局部有限，得到（iv）。最后（iv）直接给出（i）。$\square$ 见 [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Michael 的仿紧性加细引理#^top-michael|Michael 加细引理]]。 ^use-top-lecture41-four

## 41.4 两类仿紧空间

> [!note] 定理 41.4（Stone，第 199 页）
> 每个可度量化空间都仿紧。

^theorem-39-2

**证明：** 度量空间正则，由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/度量开覆盖的分层离散加细#^top-layers|引理 39.2]]可得引理 41.3 中的（i），故有（iv）。$\square$ [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Stone 仿紧性定理#^top-stone|Stone 定理]]另给出用递增闭集截去后续层的证明。 ^use-top-lecture41-metric

> [!note] 定理 41.5（第 199 页）
> 每个正则 Lindelöf 空间都仿紧。

**证明：** 每个开覆盖有至多可数的子覆盖，每项单独成层即可用引理 41.3。$\square$ 若直接逐项删去闭包，应先选取闭包仍落在相应原成员内的小开集，见[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/正则 Lindelöf 空间仿紧#^top-lindpara|正则 Lindelöf 空间仿紧]]。 ^use-top-lecture41-lind

> [!example] 原书例 4、5：乘积与拓扑
> Sorgenfrey 直线仿紧，平方却不仿紧。$\mathbb R^\omega$ 取积拓扑或一致拓扑都仿紧。

前者由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Sorgenfrey 直线正规而平方不正规#^top-sorg|Sorgenfrey 直线的正规性和 Lindelöf 性]]与定理 41.5 得到，而平方 Hausdorff 却不正规，由定理 41.1 知不仿紧。后者分别用[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/可数积的加权度量#^top-prodmetric|可数积的相容度量]]与[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/一致度量与一致拓扑#^top-uniform|一致度量]]应用定理 41.4。原书这里的论证不适用于箱拓扑。 ^use-top-lecture41-products

> [!example] 原书例 6：不可数多个实轴的积
> 若 $J$ 不可数，积拓扑下的 $\mathbb R^J$ 不仿紧。

**证明（补充）：** 令 $D=\{0,1,2,\ldots\}^J$。因为非负整数集在实轴上闭，$D$ 是各坐标投射下闭集原像的交，也是闭集。对 $i=0,1$ 令 $F_i$ 为 $D$ 中所有满足“除 $i$ 外每个值最多出现一次”的点。若违反条件，只要固定那两个相等的坐标值（非负整数集离散），便得到与 $F_i$ 不交的相对开邻域，故 $F_i$ 在 $D$ 中闭，也在全空间闭。若同时属于两集，就给出了从 $J$ 到可数集的单射，矛盾。可是在任意可数坐标集上，两者可取完全相同的值：在这些坐标上单射地填入大于一的整数，其余坐标分别填 $0$ 和 $1$。

下面说明每个连续 $f:\mathbb R^J\to[0,1]$ 都只依赖可数多个坐标。在[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/有限坐标柱集基#^top-cylinder|有限坐标柱集基]]中只取有理端点区间。两两不交的非空基元素至多可数。否则可取不可数多项都有相同的受限坐标数 $k$。对 $k$ 归纳：$k=0$ 时只有全集这一项。若某坐标在不可数多项中受限，可让不可数多项在该处取同一区间，去掉这一限制后它们仍两两不交，与归纳假设矛盾。否则，固定一项，与它共用受限坐标的至多可数项，余项均与它相交，也矛盾。 ^use-top-lecture41-ccc

对每个 $n\ge1$，由 [[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/极大原理与链上界#^top-zorn|Zorn 引理]]选极大的两两不交的非空基元素族，每项上 $f$ 的振幅小于 $1/n$（链的并仍满足条件）。其并稠密，否则可在与该并不交的非空开集里，由连续性选出一个振幅小于 $1/n$ 的非空基元素，违背极大性。把各层中用到的坐标合成可数集 $I$。若 $x,y$ 在 $I$ 上相同而函数值不同，取两点的基本邻域，使两邻域上的函数值相距大于某个 $1/n$。两邻域在 $I$ 上的有限限制相容。由稠密性，第 $n$ 层有一项与这些合并限制相容。它只限制 $I$ 中的坐标，故与两个邻域都相交，与振幅界矛盾。 ^use-top-lecture41-depend

因此没有连续函数能在 $F_0,F_1$ 上分别恒为零、一。由 [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 引理与连续分离#^top-ury|Urysohn 引理]]知该积不正规。它是 Hausdorff 空间，由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间正规#^top-paranormal|定理 41.1]]知不仿紧。$\square$ ^use-top-lecture41-uncountable

本节续篇见 [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Partitions_of_Unity|单位分解]]。以下习题保留原讲义编号。

> [!note] 旧题 39.2 中先缩小再删去闭包的次序
> 先取仍覆盖全空间的开集 $V_n$，使 $\overline{V_n}\subseteq U_n$，再令 $W_n=U_n\setminus\bigcup_{i<n}\overline{V_i}$。若 $x$ 首次落入 $\overline{V_n}$，则 $x\in W_n$；若 $x\in V_k$，开邻域 $V_k$ 就避开所有 $n>k$ 的 $W_n$。直接令 $V_1=U_1$ 可能丢掉边界点，例如实轴开覆盖 $(-\infty,0),(-1,\infty)$ 中，第二项删去第一项的闭包后便不再覆盖 $0$。

## 39.3 习题解析

> [!question] **习题 39.1**
> 证明紧空间是仿紧的。

**证明**：紧空间的开覆盖有有限子覆盖，有限族自动局部有限。$\square$

> [!question] **习题 39.2**
> 证明 Lindelöf 正则空间是仿紧的。

**证明**：设 $\mathcal{U}$ 为开覆盖，由 Lindelöf 性取可数子覆盖 $\{U_n\}$。归纳构造 $V_n$：$V_1=U_1$，$V_n=U_n\setminus\bigcup_{i<n}\overline{V}_i$（利用正则性确保 $\overline{V}_n\subseteq U_n$）。$\{V_n\}$ 局部有限且加细 $\mathcal{U}$。$\square$

> [!question] **习题 39.3**
> 证明 $\mathbb{R}_\ell$ 是仿紧的（尽管非第二可数）。

**证明**：$\mathbb{R}_\ell$ 是 Lindelöf（习题 30.7）且正则（因是正规），由习题 39.2 得仿紧。$\square$

> [!question] **习题 39.4-39.6**
> 关于局部有限族的并、加细构造及乘积反例。详见 Munkres 原书。$\square$

## 相关链接

- 上一节：[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Metrization_Theorems|§40 Nagata–Smirnov 度量化定理]]
- 本节续篇：[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Partitions_of_Unity|§41 单位分解]]
- 返回总览：[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Chapter_06_Overview|Chapter 6 Overview]]
