---
title: "§43 完备度量空间"
date: 2026-07-28
tags: ["topology/munkres/chapter7", "topology/complete-metric"]
aliases: ["Complete Metric Spaces"]
---

# §43 Complete Metric Spaces

> [!abstract] 核心问题 · 原书第 204–210 页
> 已知近似函数之间的距离越来越小，能否先得到一个极限，再保证极限仍连续？先在所有映射中证明完备性，再看哪些条件会被一致极限保留。

## 43.1 定义与例子

> [!note] 基本列与完备性
> 度量空间 $(X,d)$ 中的序列 $(x_n)$ 称为 Cauchy 列或基本列，若对每个 $\varepsilon>0$ 都有 $N$，使 $m,n\ge N$ 时 $d(x_n,x_m)<\varepsilon$。若每条基本列都在 $X$ 中收敛，就称 $(X,d)$ 完备。

[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/基本列与完备度量空间#^top-complete|基本性]]只比较序列内部的距离。收敛列当然是基本列，反向只差一个候选极限。若基本列的某个子列趋于 $x$，就在尾部选一个距 $x$ 小于 $\varepsilon/2$ 的子列项，再用三角不等式控制其他尾项，这就是[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/基本列的收敛子列判据#^top-cauchysub|引理 43.1]]。因此紧度量空间完备。完备度量空间的闭子空间也完备，因为先在母空间中得到极限，再用闭性把它留在子空间中。 ^use-top-lecture43-complete

### 43.1.1 从欧氏空间到实数列空间

实数轴上的有理数列 $1.4,1.41,1.414,\ldots$ 在实轴中趋于 $\sqrt2$，在有理数中却只有基本性。开区间 $(-1,1)$ 上的 $1-1/n$ 也如此，尽管该开区间同胚于实轴。若只把距离截断为 $\bar d=\min\{d,1\}$，结论却不会改变，因为小于 $1$ 的误差条件对两个距离相同。

在 $\mathbb R^k$ 上，基本列有界，故包含在某个紧立方体中。由此取得收敛子列，就得到[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/欧氏空间的两种完备度量#^top-eucomplete|欧氏度量和平方度量下的完备性（定理 43.2）]]。平方度量在原书中指最大坐标距离。 ^use-top-lecture43-eucomplete

坐标无限多个时，[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/积拓扑中的序列逐坐标收敛#^top-prodseq|引理 43.3]]说明积拓扑下的序列收敛只要求逐坐标收敛。要让 $\mathbb R^\omega$ 上的一个完备度量给出积拓扑，取 ^use-top-lecture43-prodseq

$$
D(x,y)=\sup_{i\ge1}\frac{\min\{1,|x_i-y_i|\}}{i}.
$$

固定 $i$ 后，第 $i$ 个截断距离至多是 $iD(x,y)$，所以 $D$ 下的基本列逐坐标有极限。由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/实数列空间的完备积度量#^top-omegacomplete|定理 43.4]]，把极限坐标放在一起就得到所求的极限。对标准单位向量 $e_n$，有 $D(e_n,0)=1/n$；下面去掉分母后则恒为 $1$。 ^use-top-lecture43-omegacomplete

### 43.1.2 一致度量下的完备性与闭性

> [!note] 一致度量与上确界度量
> 对任意集合 $J$ 及度量空间 $(Y,d)$，在全体映射 $Y^J$ 上令
> $$
> \bar\rho(f,g)=\sup_{\alpha\in J}\min\{1,d(f(\alpha),g(\alpha))\}.
> $$
> 若只看像有界的函数，可直接用 $\rho(f,g)=\sup_{\alpha\in J}d(f(\alpha),g(\alpha))$。空指标时两者都取零。

[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/一致度量与一致拓扑#^top-uniform|一致度量]]适用于所有函数。限制在有界函数集上，[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/有界函数空间的上确界度量#^top-supmetric|上确界度量]]处处有限，且 $\bar\rho=\min\{1,\rho\}$。在紧定义域上，连续函数的像紧，因而也能用 $\rho$。 ^use-top-lecture43-uniform

> [!note] 定理 43.5–43.6
> 若 $Y$ 完备，则 $(Y^J,\bar\rho)$ 完备。若 $X$ 为拓扑空间，则 $C(X,Y)$ 与有界函数集 $\mathcal B(X,Y)$ 分别在 $(Y^X,\bar\rho)$ 中闭，闭性不需要 $Y$ 完备。若 $Y$ 完备，两者也都完备。

**证明：** 设 $f_n$ 一致基本。每个 $\alpha$ 处的值构成基本列，故有 $f(\alpha)=\lim_m f_m(\alpha)$。先取 $N$ 使 $n,m\ge N$ 时 $\bar\rho(f_n,f_m)<\varepsilon/2$，再固定 $n\ge N$ 和任意 $\alpha$ 令 $m\to\infty$，得 $\bar d(f_n(\alpha),f(\alpha))\le\varepsilon/2$。取上确界仍小于 $\varepsilon$。这一步中 $N$ 不依赖坐标，详见[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/任意映射空间的一致度量完备性#^top-unifcomplete|定理 43.5]]。 ^use-top-lecture43-unifcomplete

连续函数集的闭包点可用一致误差小于 $1/(n+1)$ 的连续函数逼近，由一致极限定理仍连续。有界函数集的闭包点 $f$ 只需取一个满足 $\bar\rho(f,g)<1/2$ 的有界函数 $g$，就有 $\operatorname{diam} f(X)\le1+\operatorname{diam}g(X)$。因此两者闭，再用完备空间的闭子空间完备，得到[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/连续函数集与有界函数集的一致闭性#^top-unifclosed|定理 43.6]]。 $\square$ ^use-top-lecture43-unifclosed

## 43.2 完备化的存在性

> [!note] 定理 43.7 与完备化
> 任意度量空间 $(X,d)$ 都能等距嵌入某个完备度量空间中。取像的闭包，就得到一个完备化。

^theorem-43-1

**证明：** 空空间取自身。否则固定 $o\in X$，把 $a\in X$ 送到 $\phi_a(x)=d(x,a)-d(x,o)$。即使 $X$ 无界，也有 $|\phi_a(x)|\le d(a,o)$。由定理 43.6，$\mathcal B(X,\mathbb R)$ 在上确界度量下完备。而 $|\phi_a(x)-\phi_b(x)|\le d(a,b)$，代 $x=a$ 取等，故嵌入等距。取闭包便得[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/度量空间的完备化#^top-completiondef|完备化]]。两个模型中逼近同一点的原空间基本列在另一边也给出同一极限，因而得到固定原空间的唯一等距双射。见[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/度量空间的距离函数完备化#^top-completion|距离函数构造与唯一性]]。 $\square$ ^use-top-lecture43-completiondef

另一种构造把满足 $d(x_n,y_n)\to0$ 的两条基本列视为同一点，类间距离定义为 $\lim_n d(x_n,y_n)$。这是原书习题 9 的思路，良定义与完备性的证明见[[泛函分析/结构化笔记/01_度量空间及其完备化/完备化存在定理#^fa-01-13|基本列等价类构造]]。 ^use-top-lecture43-fa-01-13

## 43.3 习题解析

> [!info] 旧讲义题号
> 下列题号、题面和解答沿用旧稿，题号不作原书定位。原书习题 6(d) 说的是 $G_\delta$ 子集可另选相容的完备度量，并非原限制度量必完备。开区间就是两者的区别。

> [!question] **习题 43.1**
> 证明完备度量空间的闭子空间完备。不完备的例子：$(0,1)$ 是 $\mathbb{R}$ 的非闭子空间。
**证明**：闭子空间中 Cauchy 序列在母空间中收敛，极限点由闭性属于子空间。$\square$

> [!question] **习题 43.2**
> 证明紧度量空间完备。
**证明**：紧度量空间中序列有收敛子列（列紧性），Cauchy 序列若子列收敛则整体收敛。$\square$

> [!question] **习题 43.3-43.5**
> 关于完备性的遗传性（完备空间的 $G_\delta$ 子集完备）、一致连续函数在完备化上的延拓等。$\square$

## 相关链接

- 下一节：[[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/A_Space_Filling_Curve|§44 充满空间的曲线]]
- 分篇：[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/拓扑学第7章 · 完备性与函数空间导读#§43　完备度量空间|§43 分篇目录]]
- 返回总览：[[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Chapter_07_Overview|Chapter 7 Overview]]

## 跨主题参照

- [[泛函分析/讲义/01_度量空间及其完备化/完备化的构造#5.2 Cauchy 序列的等价类|完备化的构造]]。查看 Cauchy 列的等价类构造，补足从完备性定义到完备化的步骤。
