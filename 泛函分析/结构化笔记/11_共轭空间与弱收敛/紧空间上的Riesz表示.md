---
title: "紧空间上的Riesz表示"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-11
note_type: theorem
source_section: "§2.5"
reference: "原书定理 2.5.4（Baire 测度）；补充正则 Borel 形式"
book_page: 133
exercise_range: "2.1.4、2.5.13"
focus: "如何用连续函数逼近测度的相位"
---

# 11.05　紧空间上的Riesz表示

> [!important] 原书定理 2.5.4 · 第 133 页（Baire 测度）及正则 Borel 形式
> 紧 Hausdorff 空间 $K$ 上，$C(K)$ 的[[共轭空间#^fa-11-01|共轭空间]] $C(K)^*$ 与有限正则 Borel 符号测度或复测度等距对应：$F(u)=\int_Ku\,d\mu$，$\|F\|=|\mu|(K)$。原书用有限 Baire 测度表示。这里 Baire $\sigma$ 代数 $\mathcal B_0$ 由实连续函数生成，正则 Borel 表示限制到 $\mathcal B_0$ 就给出原书的表示。

^fa-11-05

## 1. 如何用连续函数逼近测度的相位

**证明：** 先设 $F$ 是[[高等概率论/结构化笔记/01_上册_测度论基础/11 局部紧空间上的测度与Riesz表示/正线性泛函#^rfunc|实正泛函]]。应用 Daniell 积分延拓定理：含常数的实向量格上的正线性泛函若对递降到零的非负函数列连续，就在该格生成的 $\sigma$ 代数上由测度表示。这里格是 $C(K,\mathbb R)$，递降列由紧性一致趋零（对每个 $\varepsilon>0$ 取递增开覆盖 $\{u_n<\varepsilon\}$），故 $0\le F(u_n)\le F(1)\|u_n\|_\infty\to0$。因此有正 Baire 测度 $\nu$ 表示 $F$，且 $\nu(K)=F(1)<\infty$。 ^use-positive-riesz

**从 Baire 集延拓到 Borel 集。** 先证每个 $A\in\mathcal B_0$ 都能用闭 Baire 集 $L$ 和开 Baire 集 $V$ 夹逼：给定 $\varepsilon>0$，可使

$$
L\subset A\subset V,\qquad \nu(V\setminus L)<\varepsilon.
$$

连续函数 $g$ 的零集本身闭，开集 $\{|g|<1/n\}$ 递降到它，故由有限性可作这样的夹逼。能被夹逼的 Baire 集对补集封闭，也对可数并封闭：对 $A_j$ 分别取误差小于 $\varepsilon/2^{j+1}$ 的 $L_j,V_j$（$j\ge1$），外取 $\bigcup_jV_j$，内取 $\bigcup_{j\le N}L_j$。由测度的下连续性，$N$ 充分大时内侧截断的损失小于 $\varepsilon/2$。零集生成 $\mathcal B_0$，因为 $\{g\le c\}$ 是 $\max(g-c,0)$ 的零集，故夹逼对所有 Baire 集成立。

对任意开集 $U$ 和任意子集 $A\subset K$ 定义

$$
\begin{aligned}
m(U)&=\sup\{\nu(L):L\subset U,\ L\text{ 为闭 Baire 集}\},\\
\mu^*(A)&=\inf\{m(U): A\subset U,\ U\text{ 开}\}.
\end{aligned}
$$

若 $U\subset\bigcup_j U_j$，其中 $U_j$ 开，则 $m(U)\le\sum_jm(U_j)$。事实上，对每个闭 Baire 集 $L\subset U$ 及 $x\in L$，取 $U_j\ni x$。由紧 Hausdorff 空间的正规性，存在连续函数 $0\le g_x\le1$，在 $x$ 处为一，在 $U_j$ 外为零。由 $L$ 紧，从 $\{g_x>1/2\}$ 中取有限子覆盖。将选中的集合扩大为 $\{g_x\ge1/2\}$，再将对应同一 $j$ 的集合取并，便得到有限个闭 Baire 集覆盖 $L$，每个 $U_j$ 至多用一次。因此 $\nu(L)\le\sum_jm(U_j)$。逐项用开集从外逼近，误差取 $\varepsilon/2^j$，即得 $\mu^*$ 的可数次可加性；单调性和空集取零由定义即得。

对开集 $G$ 和任意 $A\subset U$（$U$ 开），在 $U\cap G$ 中取闭 Baire 集 $L$ 使 $\nu(L)>m(U\cap G)-\varepsilon$。把 $L$ 与 $U\setminus L$ 中任一闭 Baire 集作不交并，得

$$
\begin{aligned}
m(U)&\ge\nu(L)+m(U\setminus L)\\
&\ge\mu^*(A\cap G)+\mu^*(A\setminus G)-\varepsilon.
\end{aligned}
$$

对 $U$ 取下确界，再令 $\varepsilon\downarrow0$，由 Carathéodory 判据知 $G$ 可测。故 $\mu^*$ 限制在 Borel 集上是测度 $\mu$。对开集有 $\mu(U)=m(U)$，故 $\mu$ 外正则，又因 $\mu(K)<\infty$，对补集作开逼近便得紧内正则。对 $A\in\mathcal B_0$ 用前面的夹逼，有 $\nu(L)\le\mu(A)\le m(V)=\nu(V)$，所以 $\mu(A)=\nu(A)$。连续函数的积分因而不变。

**一般泛函。** 对实泛函，在 $u\ge0$ 上取 $F^+(u)=\sup_{0\le v\le u}F(v)$，上确界不超过 $\|F\|\|u\|_\infty$。若 $0\le v\le u+w$，分成 $v\wedge u$ 与余项即可证可加，反向用两组逼近上确界的函数相加。再由正齐次性，令 $F^+(u-w)=F^+(u)-F^+(w)$（$u,w\ge0$），可加性保证这与分解无关。于是 $F^+$ 和 $F^+-F$ 都是正线性泛函。复情形分解实函数上的实部与虚部，再由复线性恢复。所得测度的总变差受上述有限个正则正测度之和控制，故也正则。

对 $\|u\|_\infty\le1$，有 $|F(u)|\le\int|u|\,d|\mu|\le|\mu|(K)$。对任一有限 Borel 分拆，各块内取紧子集使漏失总变差小于 $\varepsilon$。正规性给互不相交的开邻域及取值于 $[0,1]$ 的[[高等概率论/结构化笔记/01_上册_测度论基础/11 局部紧空间上的测度与Riesz表示/连续截断函数引理#^cut|连续截断]]，在各紧集上为一。乘以消去各块测度相位的常数再相加，得模至多一的测试函数，读数与各块测度模之和相差至多 $2\varepsilon$。取上确界即得反向估计，应用到差测度亦得唯一性。 ^use-riesz-cutoff

把最后的误差估计写开。设分拆为 $E_j$，取 $K_j\subset E_j$ 紧，$\sum_j|\mu|(E_j\setminus K_j)<\varepsilon$。令 $h=\sum_j\alpha_j1_{E_j}$，其中 $\alpha_j\mu(E_j)=|\mu(E_j)|$ 且 $|\alpha_j|=1$。上述连续函数 $u$ 在每个 $K_j$ 上等于 $h$，其余点满足 $|u-h|\le2$。于是

$$
\left|F(u)-\sum_j|\mu(E_j)|\right|\le\int |u-h|\,d|\mu|<2\varepsilon.
$$

这解释了为何先用正则性选紧集，而不能直接把不连续的 $h$ 代入 $F$。

最后，任一表示 $F$ 的有限 Baire 测度都可将实部、虚部各自作正负分解，再逐项按上法延拓。所得正则 Borel 测度由唯一性必为 $\mu$，故原 Baire 测度只能是限制 $\nu_0=\mu|_{\mathcal B_0}$。由积分估计及限制不增加总变差，$\|F\|\le|\nu_0|(K)\le|\mu|(K)=\|F\|$。 $\square$

## 2. 几何意义

点值泛函对应于点质量，一般的连续线性泛函则由对某个测度的积分表示。

## 3. 例题与解答

若 $s\ne t$，$\delta_s-\delta_t$ 总变差为二。取连续函数在两点分别为一和负一且模不超一，便直接得到范数二。

> [!warning] 反例与条件辨析
> 在 $L^2[0,1]$ 上点值甚至不能由等价类确定。连续三角峰 $(1-nt)_+$ 的二范数趋零，而零点读数不变。

**对应习题**　[[泛函分析讲义上册习题册#2.1.4|2.1.4]] · [[泛函分析讲义上册习题册#2.5.13|2.5.13]]

> [!abstract] 哪些笔记用到了本条
> [[连续函数泛函的Stieltjes表示#^proof|连续函数泛函的Stieltjes表示]] · [[Runge逼近定理#^proof|Runge逼近定理]] · [[弱星收敛#^example|弱星收敛]] · [[弱星收敛的稠密测试判据#^example|弱星收敛的稠密测试判据]] · [[可分空间对偶球的弱星子列#^use-measure-weak-star|可分空间对偶球的弱星子列]]

---

[[共轭空间与弱收敛导读#^fa-idx-11-05|11 · 共轭空间与弱收敛 · 返回本条]]
