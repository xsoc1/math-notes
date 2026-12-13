---
title: "Urysohn 引理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch02]
note_type: "定理"
source_volume: 上册
source_chapter: "第 2 章"
section: "2.5"
source_pages: "PDF 59–61"
aliases: ["袁书上册 · Urysohn 引理"]
---

# Urysohn 引理

> [!note] 定理 · 02.05.04
> [[正规空间#^normal|正规空间]]中不交闭集 $A,B$ 可由连续 $f:X\to[0,1]$ 分开，分别取零和一。

^ury

## 1. 证明与推导

**证明：** 令 $U_1=X\setminus B$，用正规性选开 $U_0$ 包含 $A$ 且闭包落在 $U_1$。逐层在相邻二进有理数间插入开集，使 $r<s\Rightarrow\overline U_r\subseteq U_s$。置 $f(x)=\inf(\{r:x\in U_r\}\cup\{1\})$。在值域内，$\{f<t\}=\bigcup_{r<t}U_r$，$\{f>t\}=\bigcup_{r>t}(X\setminus\overline U_r)$，故连续且端值正确。 $\square$

## 2. 几何直观

把两个互不相交的闭集分别指定为函数取值 $0$ 和 $1$ 的区域，再用一族嵌套的开集在两者之间安排连续过渡。

## 3. 例题

> [!example] 实线上隔开 $(-\infty,0]$ 与 $[1,\infty)$？

**解：** 取 $\max(0,\min(x,1))$。

## 4. 反例与边界

若一侧改为 $(0,1)$，无法把它和零点连续地分成一和零。

---

[[点集拓扑学初步#^section-2-5|§2.5 分离性]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 59–61。

> [!info] 在哪些地方用到 · 2
> [[Tietze 扩张定理#^proof|Tietze 扩张定理]] · [[连续截断函数引理#^use-top-paste|连续截断函数引理]]
