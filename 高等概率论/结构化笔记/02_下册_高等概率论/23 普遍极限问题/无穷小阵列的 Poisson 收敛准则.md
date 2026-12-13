---
title: "无穷小阵列的 Poisson 收敛准则"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch23]
note_type: 定理
source_volume: 下册
source_chapter: "第 23 章"
section: "23.4"
source_pages: "PDF 302–307"
reference: "§23.4.4 Poisson 收敛准则"
sequence: 2300404
focus: "除了跳的位置和频率，还要核对中心，防止多出常数。"
aliases: ["袁书下册 · 无穷小阵列的 Poisson 收敛准则"]
---

# 无穷小阵列的 Poisson 收敛准则

> [!note] 定理 · 23.04.04
> 设阵列 $(X_{nk})$ 行内相互独立且满足无穷小条件，$S_n=\sum_k X_{nk}$，$c_n$ 为实常数，$\lambda\ge0$。取 $a_{nk}=E[X_{nk};|X_{nk}|\le1]$、$Y_{nk}=X_{nk}-a_{nk}$，按[[无穷小阵列的中心收敛准则#^central-test|中心收敛准则]]记 $G_n,\gamma_n$，其中 $h(y)=y/(1+y^2)$。则 $S_n-c_n\Rightarrow\operatorname{Pois}(\lambda)$ 当且仅当 $G_n\Rightarrow(\lambda/2)\delta_1$ 且 $\gamma_n\to\lambda/2$。

^poisson-test

## 1. 证明

**证明：** 由 [[复合 Poisson 分布#^compound|Poisson 指数]]写 ^use-poisson-test-proof0-1

$$
\lambda(e^{it}-1)=it\lambda/2+(\lambda/2)g_t(1),
$$

故由中心收敛准则与典范参数唯一性即得充要性。

其中测度条件等价于总权趋于 $\lambda/2$ 且对点 $1$ 的任意邻域，邻域外总权趋零。漂移条件还须单独核对。 $\square$

## 2. 几何与概率意义

记录每一项在原点之外的分布，就能描述不同大小的跳跃。另行记录中心，才能保留求和后累积的位置偏移。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 独立指标成功率 $p_{nk}$，最大值趋零、和趋 $\lambda$，不平移时呢？

**解：** $a=p$；失败项的权为 $O(p^2)$，成功项的权为 $p/2+O(p^2)$，漂移 $p+(1-p)h(-p)+ph(1-p)=p/2+O(p^2)$，其中 $p=p_{nk}$。因 $\sum_k p_{nk}^2\le(\max_k p_{nk})\sum_k p_{nk}\to0$ 且成功时 $Y_{nk}=1-p_{nk}$ 一致趋于 $1$，两条件均成立，故 $S_n\Rightarrow\operatorname{Pois}(\lambda)$。

## 4. 反例与边界

把指标各减去其均值时，方差结构不变，极限却平移了 $-\lambda$。原书定理 23.33（PDF 303）对未平移的行和直接检验原变量的两侧尾概率、截断方差与截断均值；这里检验的是中心化后形成的典范参数。

---

[[第 23 章 普遍极限问题#^entry-poisson-test|返回 §23.4.4 Poisson 收敛准则]] · [[下册问题索引#8. 为什么每项都很小，和却可能服从 Poisson 律？|问题 8]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 302–307。
