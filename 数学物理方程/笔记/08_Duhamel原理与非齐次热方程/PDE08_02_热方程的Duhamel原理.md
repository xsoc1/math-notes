---
title: "热方程的 Duhamel 原理"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-08]
note_type: "定理"
source_chapter: "08　Duhamel原理与非齐次热方程"
focus: "源项从积分上限的哪一步出现"
---

# 08.02　热方程的 Duhamel 原理

> [!important] 定理 08.02
> 设 $v(x,\tau;s)$ 对每个 $s$ 满足 $v_\tau=\kappa\Delta v$，初值 $v(x,0;s)=f(x,s)$，侧边齐次。若在闭时间三角上 $v,v_\tau$ 及所需空间导数联合连续至 $\tau=0$，则 $u=\int_0^t v(x,t-s;s)ds$ 解零初值、同侧边的 $u_t-\kappa\Delta u=f$。

^pde-duh

## 1. 源项从积分上限的哪一步出现

**证明：** 先固定 $s$，把物理时间 $t$ 换成已经演化的时间 $\tau=t-s$。对变上限积分求导有两部分：

$$
u_t=v(x,0;t)+\int_0^t v_\tau(x,t-s;s)\,ds.
$$

第一项是新加入的 $f(x,t)$。第二项用[[PDE06_01_热传导方程#^pde-heat|热传导方程]]替换，再借局部一致连续性把 $\Delta$ 移出得 $\kappa\Delta u$。$t=0$ 积分为零，侧面也逐项为零。非零初值可再加上对应齐次解。 $\square$ ^use-duh-step3

## 2. 几何意义

每一层源项都充当一次新的初温，越早加入就扩散得越久。

## 3. 例题与解答

> [!example] 自拟例题
> $(0,\pi)$ 上恒定源 $\sin x$ 的零端点响应是什么？

**解：** 由[[PDE07_08_固定端热方程的正弦级数解#^pde-series|固定端热方程的正弦级数解]]，$v=e^{-\kappa\tau}\sin x$。积分得 $(1-e^{-\kappa t})\sin x/\kappa$。 ^use-duh-example

## 4. 反例与条件辨析

若把 $t-s$ 写成 $t$，上例得到 $te^{-\kappa t}\sin x$，代回源项反而多出衰减因子。

> [!abstract] 在哪里用到 · 3
> [[PDE08_05_提升后仿射源项的经典解#^pde-affine|提升后仿射源项的经典解 · 陈述]] · [[PDE13_07_波动方程的Duhamel原理#^use-wduh-step3|波动方程的 Duhamel 原理 · 证明]] · [[PDE17_28_热方程的因果基本解#^use-causal-example|热方程的因果基本解 · 例题]]

**对应题目**　[[数学物理方程/作业/作业七#题 3：非齐次热方程的热核公式|作业七 · 第 3 题]]

---

[[00_PDE定义与定理#08　Duhamel原理与非齐次热方程|分篇目录 · 08]] · [[08_Duhamel原理与非齐次热方程#^entries-duh|单元连读 · 3. 算子视角：Duhamel 冲量叠加原理的一般机制]]
