---
title: "Portmanteau 定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch12]
note_type: "定理"
source_volume: 上册
source_chapter: "第 12 章"
section: "12.2"
source_pages: "PDF 299–302"
aliases: ["袁书上册 · Portmanteau 定理"]
---

# Portmanteau 定理

> [!note] 定理 · 12.02.03
> 设 $\mu_n,\mu$ 为同一度量空间上的有限 Borel 测度，且 $\mu_n(X)\to\mu(X)$，下列条件等价：[[有限测度的弱收敛#^weak|有限测度的弱收敛]]；对有界 [[Lipschitz 函数#^lip|Lipschitz 函数]]的积分收敛；闭集 $F$ 上 $\limsup \mu_n(F)\le\mu(F)$；开集 $G$ 上 $\liminf \mu_n(G)\ge\mu(G)$；所有 $\mu$ [[连续集与连续点#^cset|连续集]]上质量收敛。

^port

## 1. 证明与推导

**证明：** 有界 Lipschitz 函数连续，故第一条推出第二条。对非空闭集 $F$ 用[[有界连续函数决定测度#^det|有界连续函数决定测度]]的斜坡 $h_k=(1-kd(\cdot,F))^+$。固定 $k$，有 ^proof

$$
\limsup_n \mu_n(F)\le\lim_n\int h_k\,d\mu_n=\int h_k\,d\mu.
$$

再让 $k\to\infty$，由[[控制收敛定理#^dct|控制收敛定理]]得闭集界；取补得开集界，反之亦然。内点与闭包夹住连续集，故得收敛。 ^proof-via-dct

反向对连续 $0\le g\le M$，$\{g>t\}$ 的边界落在 $\{g=t\}$，只有可数个水平质量正（每个固定正下界以上仅有限个）。故几乎每层质量收敛，由 [[Tonelli 定理#^tonelli|Tonelli 定理]]的层积分和总质量一致有界，用[[控制收敛定理#^dct|控制收敛定理]]积回；一般有界连续函数平移即可。 $\square$ ^proof-via-tonelli

## 2. 几何直观

弱收敛分别给出闭集概率的上极限估计和开集概率的下极限估计。若集合的边界在极限测度下为零，两侧估计就合为同一个极限。

## 3. 例题

> [!example] $\delta_{1/n}$ 对 $(-1,1)$ 怎样？

**解：** 边界不带极限质量，最终为一。

## 4. 反例与边界

若不验总量，零测度列对 $\delta_0$ 满足全部闭集上界，却不弱收敛到它。

---

[[高等概率论/结构化笔记/01_上册_测度论基础/弱收敛#^section-12-2|§12.2 度量空间上有限测度的弱收敛]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 299–302。

> [!info]- 在哪些地方用到 · 8
> [[弱收敛的连续映射定理#^proof|弱收敛的连续映射定理]] · [[整线 Helly–Bray 定理#^proof-via-port|整线 Helly–Bray 定理]] · [[弱收敛的 π 类判据#^proof|弱收敛的 π 类判据]] · [[多维分布函数的弱收敛判据#^proof|多维分布函数的弱收敛判据]] · [[依概率与依分布的关系#^proof|依概率与依分布的关系]] · [[Slutsky 定理#^proof|Slutsky 定理]] · [[胎紧推出相对紧#^proof|胎紧推出相对紧]] · [[Prokhorov 定理的逆向#^proof|Prokhorov 定理的逆向]]

[[测度论 · 四条问题路线#四条学习路线|返回问题路线]]

> [!info]- 使用处 · 高等概率论下册
> - [[胎紧性与特征函数等度连续#^use-tight-cf-solution1|胎紧性与特征函数等度连续：例解用到开集下界]]
> - [[Khinchin 弱大数定律#^use-khinchin-law-proof0-2|Khinchin 弱大数定律：证明用到闭集判据]]
> - [[中心极限定理的标准化#^use-clt-proof0-1|中心极限定理的标准化：推导用到连续集判据]]
> - [[Lévy 三元组的收敛判据#^use-levy-limit-proof0-1|Lévy 三元组的收敛判据：证明用到连续集判据]]
> - [[无穷小阵列的退化收敛准则#^use-point-test-proof0-1|无穷小阵列的退化收敛准则：证明用到闭集上界]]
