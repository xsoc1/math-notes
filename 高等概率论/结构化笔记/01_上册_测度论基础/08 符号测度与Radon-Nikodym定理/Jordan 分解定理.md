---
title: "Jordan 分解定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch08]
note_type: "定理"
source_volume: 上册
source_chapter: "第 8 章"
section: "8.1"
source_pages: "PDF 195–203"
aliases: ["袁书上册 · Jordan 分解定理"]
---

# Jordan 分解定理

> [!note] 定理 · 08.01.05
> 每个符号测度唯一表示为互相奇异的正测度之差 $\nu=\nu^+-\nu^-$，至少一项有限。

^jordan

## 1. 证明与推导

**证明：** 按 [[Hahn 分解定理#^hahn|Hahn 分解定理]]令 $\nu^+(A)=\nu(A\cap P)$、$\nu^-(A)=-\nu(A\cap N)$，满足要求。且 $\nu^+(A)=\sup_{B\subseteq A}\nu(B)$（取可测子集），上界由去掉负片得到，取正片达到。负部同理。任何[[相互奇异#^sing|相互奇异]]表示都有这样的正负支撑，故唯一。 $\square$ ^proof

## 2. 几何直观

在正集上保留原测度，在负集上取其相反数，得到两个非负测度。它们分别集中在不交的集合上，因此没有多余的抵消。

## 3. 例题

> [!example] 在实直线的 Borel 空间上，$\nu=3\delta_a-2\delta_b$，$a\ne b$ 时两部为何？

**解：** $3\delta_a$ 与 $2\delta_b$ 分别集中在不交的可测集 $\{a\}$ 与 $\{b\}$ 上，故 $\nu^+=3\delta_a$，$\nu^-=2\delta_b$。

## 4. 反例与边界

若去掉奇异性，可同时加同一非零有限正测度。

---

[[符号测度与Radon-Nikodym定理#^section-8-1|§8.1 符号测度与 Hahn-Jordan 分解]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 195–203。

> [!info]- 在哪些地方用到 · 6
> [[符号测度的单调连续性#^proof|符号测度的单调连续性]] · [[Radon–Nikodym 定理#^use-rn-pieces|Radon–Nikodym 定理]] · [[符号测度的换底公式#^proof|符号测度的换底公式]] · [[全变差#^tv|全变差]] · [[对符号测度的积分#^example|对符号测度的积分]]
>
> 泛函分析：[[泛函分析/结构化笔记/08_Riesz表示与变分问题/用Hilbert空间证明Radon–Nikodym定理#^use-rn-signed|密度构造：对实部与虚部分别分解]]
