---
title: "Radon–Nikodym 定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch08]
note_type: "定理"
source_volume: 上册
source_chapter: "第 8 章"
section: "8.2"
source_pages: "PDF 204–213"
aliases: ["袁书上册 · Radon–Nikodym 定理"]
---

# Radon–Nikodym 定理

> [!note] 定理 · 08.02.03
> $\mu$ 为 [[σ 有限性#^sf|σ 有限]]正测度，$\nu$ 为 $\sigma$ 有限[[符号测度#^signed|符号测度]]且[[绝对连续性#^ac|绝对连续]]于 $\mu$，则存在几乎处处有限且几乎处处唯一的 $f=d\nu/d\mu$，满足 $\nu(A)=\int_A f\,d\mu$。

^rn

## 1. 证明与推导

**证明：** 先设两者有限且非负。取所有非负可测 $g$ 使 $g\mu\le\nu$，其积分上确界有限。两候选取最大仍可行（按大小分片），故取逼近上确界的序列再取逐项累积最大，由[[单调收敛定理#^levi|单调收敛定理]]得最优 $f$。 ^proof-via-levi

余量 $\rho=\nu-f\mu\ge0$。若 $\rho(\Omega)>0$，选 $c>0$ 使 $(\rho-c\mu)(\Omega)>0$，由 [[Hahn 分解定理#^hahn|Hahn 分解定理]]有正片 $P$ 取严格正值。因 $\rho\ll\mu$，$\mu(P)>0$，加 $c1_P$ 改进 $f$，矛盾。 ^proof

一般用 [[σ 有限性#^sf|σ 有限性]]对 $\mu,|\nu|$ 的有限分片交叉细分，再对 [[Jordan 分解定理#^jordan|Jordan 分解定理]]所得的正、负两部分逐片用[[泛函分析/结构化笔记/08_Riesz表示与变分问题/用Hilbert空间证明Radon–Nikodym定理#^fa-08-06|有限正测度情形]]构造密度并相减。逐片比较两个密度，在其严格大小集上用[[零积分判据#^zero|零积分判据]]得相等 a.e.。 $\square$ ^use-rn-pieces

## 2. 几何直观

绝对连续性保证参考测度为零的集合不携带额外质量。密度进一步给出一个可测函数，使每个可测集上的质量都能由积分恢复。

## 3. 例题

> [!example] $\nu((0,t])=t^2$ 在 $(0,1]$ 上相对长度的密度？

**解：** $2x$ 的积分具有相同增量，由[[测度唯一性定理#^uniq|测度唯一性定理]]确认。 ^example

## 4. 反例与边界

不可数单位区间上长度绝对连续于计数测度，但单点迫使候选密度处处为零；底测度不 $\sigma$ 有限。

---

[[符号测度与Radon-Nikodym定理#^section-8-2|§8.2 绝对连续与 Radon-Nikodym 定理]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 204–213。

> [!info] 在哪些地方用到 · 4
> [[密度的链式法则#^proof|密度的链式法则]] · [[Lebesgue 分解定理#^proof|Lebesgue 分解定理]] · [[分布函数的类型与混合#^proof|分布函数的类型与混合]] · [[广义密度定理#^rnext|广义密度定理]]

[[测度论 · 四条问题路线#四条学习路线|返回问题路线]]

> [!info]- 使用处 · 高等概率论下册
> - [[条件数学期望#^use-conditional-proof0-1|条件数学期望：推导用到Radon–Nikodym 定理]]
> - [[可列混合支配引理#^use-domination-proof0-2|可列混合支配引理：证明用到密度表示]]
