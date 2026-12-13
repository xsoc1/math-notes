---
title: "Riesz 表示定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch11]
note_type: "定理"
source_volume: 上册
source_chapter: "第 11 章"
section: "11.2"
source_pages: "PDF 275–283"
aliases: ["袁书上册 · Riesz 表示定理"]
---

# Riesz 表示定理

> [!note] 定理 · 11.02.06
> 在[[局部紧 Hausdorff 空间#^lc|局部紧 Hausdorff 空间]]上，每个 $C_c(X)$ 的正线性泛函唯一表示为 $L(f)=\int f\,d\mu$，$\mu$ 为 Radon 测度。

^rieszrep

## 1. 证明与推导

**证明：** 取[[由正泛函构造 Radon 测度#^rieszm|由正泛函构造 Radon 测度]]的测度。令 $f\ge0$，$K=\operatorname{supp}f$，取 $h\ge\mathbf{1}_K$ 的非负截断。固定 $\delta>0$，$N\delta\ge\Vert f\Vert_\infty$，置 $U_j=\{f>j\delta\}$，$S=\delta\sum_{j=1}^N \mu(U_j)$。任取 $g_j\prec U_j$，有 $\delta\sum g_j\le f$，取上确界得 $S\le L(f)$。反向将 $f$ 拆成 $\delta\sum_{j=0}^{N-1}\min(1,(f/\delta-j)^+)$；前两层各由 $h$ 控制，第 $j\ge2$ 层支撑在 $U_{j-1}$ 内。因此 $L(f)\le S+2\delta L(h)$。而 $S\le\int f\le S+\delta\mu(K)$，令 $\delta\downarrow0$，再拆正负部。 ^proof-via-rieszm

唯一性：任何表示测度在开集上的值均等于试探读数上确界（用[[连续截断函数引理#^cut|连续截断函数引理]]覆盖紧芯和内正则），再用外正则。 $\square$ ^proof

## 2. 几何直观

按高度 $\delta$ 把非负函数分层，分别估计泛函值与积分。两者都由同一个层和逼近，边缘各层的误差随 $\delta$ 趋于零。

## 3. 例题

> [!example] $L(f)=\sum_{n\in\mathbb{Z}}f(n)$ 的表示？

**解：** 每个紧支撑只见有限项，故由整数点质量和表示，整空间质量无限。

## 4. 反例与边界

不能断言总质量有限，上例测试任意多整数可获任意大读数。

---

[[局部紧空间上的测度与Riesz表示#^section-11-2|§11.2 局部紧 Hausdorff 空间上的测度与 Riesz 表现定理]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 275–283。

> [!info] 在哪些地方用到 · 3
> [[Radon 乘积的存在唯一性#^proof|Radon 乘积的存在唯一性]] · [[胎紧推出相对紧#^use-tight-diagonal|胎紧推出相对紧]] · [[胎紧与分离族的弱收敛判据#^example|胎紧与分离族的弱收敛判据]]

[[测度论 · 四条问题路线#四条学习路线|返回问题路线]]
