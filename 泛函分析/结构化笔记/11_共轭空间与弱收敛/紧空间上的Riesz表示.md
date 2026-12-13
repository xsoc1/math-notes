---
title: "紧空间上的Riesz表示"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-11
note_type: theorem
source_section: "§2.5"
reference: "原书定理 2.5.4"
book_page: 133
exercise_range: "2.1.4、2.5.13"
focus: "如何用连续函数逼近测度的相位"
---

# 11.05　紧空间上的Riesz表示

> [!important] 原书定理 2.5.4 · 第 133 页
> 紧 Hausdorff 空间 $K$ 上，$C(K)$ 的[[共轭空间#^fa-11-01|共轭空间]] $C(K)^*$ 与有限正则 Borel 符号测度或复测度等距对应：$F(u)=\int_Ku\,d\mu$，$\|F\|=|\mu|(K)$。限制到 Baire 集即得 Baire 测度表述。

^fa-11-05

## 1. 如何用连续函数逼近测度的相位

**证明：** 先设 $F$ 是[[高等概率论/结构化笔记/01_上册_测度论基础/11 局部紧空间上的测度与Riesz表示/正线性泛函#^rfunc|实正泛函]]。应用 Daniell 积分延拓定理：含常数的函数格上正线性泛函若对递降到零的非负函数列连续，就在该格生成的 $\sigma$ 代数上由测度表示。这里格是 $C(K,\mathbb R)$，递降列由紧性一致趋零（对每个 $\varepsilon$ 取递增开覆盖 $\{u_n<\varepsilon\}$），故满足条件。由紧 Hausdorff 空间上有限 Baire 测度的正则延拓定理，得正则 Borel 表示。 ^use-positive-riesz

一般实泛函在 $u\ge0$ 上取 $F^+(u)=\sup_{0\le v\le u}F(v)$。若 $0\le v\le u+w$，分成 $v\wedge u$ 与余项即可证可加，反向用两组逼近上确界的函数相加。由正齐次延为线性，$F^+$ 和 $F^+-F$ 都正。复情形分解实函数上的实部与虚部，再由复线性恢复。

对 $\|u\|_\infty\le1$，有 $|F(u)|\le\int|u|\,d|\mu|\le|\mu|(K)$。对任一有限 Borel 分拆，各块内取紧子集使漏失总变差小于 $\varepsilon$。正规性给互不相交的开邻域及取值于 $[0,1]$ 的[[高等概率论/结构化笔记/01_上册_测度论基础/11 局部紧空间上的测度与Riesz表示/连续截断函数引理#^cut|连续截断]]，在各紧集上为一。乘以消去各块测度相位的常数再相加，得模至多一的测试函数，读数与各块测度模之和相差至多 $2\varepsilon$。取上确界即得反向估计，应用到差测度亦得唯一性。 ^use-riesz-cutoff

把最后的误差估计写开。设分拆为 $E_j$，取 $K_j\subset E_j$ 紧，$\sum_j|\mu|(E_j\setminus K_j)<\varepsilon$。令 $h=\sum_j\alpha_j1_{E_j}$，其中 $\alpha_j\mu(E_j)=|\mu(E_j)|$ 且 $|\alpha_j|=1$。上述连续函数 $u$ 在每个 $K_j$ 上等于 $h$，其余点满足 $|u-h|\le2$。于是

$$
\left|F(u)-\sum_j|\mu(E_j)|\right|\le\int |u-h|\,d|\mu|<2\varepsilon.
$$

这解释了为何先用正则性选紧集，而不能直接把不连续的 $h$ 代入 $F$。 $\square$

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
