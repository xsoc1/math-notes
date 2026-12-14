---
title: "§38 Stone–Čech 紧化"
date: 2026-12-14
tags: ["topology/munkres/chapter5", "topology/stone-cech"]
aliases: ["The Stone–Čech Compactification", "The_Stone_Cech_Compactification"]
---

# §38 The Stone–Čech Compactification

> [!abstract] 核心问题
> 把开区间的两端合成一点、分成两点，或在一端添一条线段，哪些有界连续函数分别能够延拓？若希望每个这样的函数都能延拓，应当添哪些点？

## 38.1 嵌入决定怎样的紧化

> [!note] 定义（第 183 页）
> 若紧 Hausdorff 空间 $Y$ 含有 $X$ 作为稠密子空间，就称 $Y$ 是 $X$ 的一个紧化。两个紧化等价，指存在逐点固定 $X$ 的同胚。

这里按 §38 允许 $X=Y$。§29 第 141 页讨论单点紧化时要求原空间为真子空间，因此紧 Hausdorff 空间可作自身的紧化，却不能在添点后仍保持稠密，因为紧子集在 Hausdorff 空间中闭。

把 $X$ 嵌入紧 Hausdorff 空间 $Z$，再取像的闭包，就得到一个紧化。若要让紧化真的包含原来的 $X$，只须沿 $h:X\to h(X)$ 把旧点换回原名。[[拓扑学 Munkres/结构化笔记/05_乘积紧性/嵌入诱导的紧化#^top-inducedcompact|引理 38.1]]还给出唯一性：任何延拓 $h$ 的嵌入 $H:Y\to Z$ 都把 $Y$ 映到恰好 $\overline{h(X)}$，因为像既闭，又由 $h(X)$ 稠密生成。比较时须留意[[拓扑学 Munkres/结构化笔记/05_乘积紧性/紧化与紧化的等价#^top-compactif|紧化的等价]]要求原空间的标记一致。 ^use-top-lecture38-induced

哪些空间可以这样嵌入？紧 Hausdorff 空间正规，因而完全正则；完全正则性又遗传给子空间。反之，完全正则空间能以连续函数为坐标嵌入立方体 $[0,1]^J$，而 [[拓扑学 Munkres/结构化笔记/05_乘积紧性/Tychonoff 任意乘积紧性定理#^top-tych|Tychonoff 定理]]保证立方体紧。这就证明[[拓扑学 Munkres/结构化笔记/05_乘积紧性/紧化的存在与完全正则性#^top-compactifiable|有紧化当且仅当完全正则]]。 ^use-top-lecture38-exist

## 38.2 同一个开区间的三种边界

以下取 $X=(0,1)$。若 $f:X\to\mathbb R$ 能连续延拓到某个紧化，它必有界。原书第 184 页的例 1–4 说明，对于一个给定的紧化，有界还不够。

> [!example] 例 1 与例 4：把两端接在一起
> 令 $h(t)=(\cos 2\pi t,\sin 2\pi t)$。它把 $X$ 同胚映到单位圆去掉 $(1,0)$ 后的弧上，逆映射取介于 $0$ 与 $2\pi$ 之间的辐角再除以 $2\pi$。

闭包是整个圆，新增点的开邻域的补正是留在弧内的紧集，所以这是[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/单点紧化与无穷远邻域#^top-one|单点紧化]]。在圆上连续要求 $\lim_{t\to0^+}f(t)$ 与 $\lim_{t\to1^-}f(t)$ 都存在且相等。反之，若二者有同一有限值 $L$，在新增点赋值 $L$ 即连续，因为删去靠近两端的短区间后，剩余闭区间的像紧，避开它就得到了新增点的邻域。 ^use-top-lecture38-one

> [!example] 例 2 与例 4：两端分别补值
> 把 $X$ 按包含映射嵌入 $[0,1]$，新增点是 $0,1$。此时左右两端的有限极限分别存在就够了，直接按极限补值。例如 $f(t)=t$ 可以延拓到这里，不能延拓到例 1 的圆上。

> [!example] 例 3 与例 4：把振荡保留为一个坐标
> 取 $h(t)=(t,\sin(1/t))\in[-1,1]^2$。第一坐标投射在像上给出连续逆。除原曲线外，闭包在右端添 $(1,\sin 1)$，在左端添 $\{0\}\times[-1,1]$。

确实，给定 $s\in[-1,1]$，取 $\sin\theta=s$，令 $t_n=(2n\pi+\theta)^{-1}$，对充分大的 $n$ 有 $t_n\in X$ 且 $h(t_n)\to(0,s)$。在第一坐标大于零处，连续性迫使第二坐标等于第一坐标倒数的正弦，故没有别的新增点。若 $f$ 的两个端点极限都存在，先延拓到 $[0,1]$ 再复合第一投射即可。而 $\sin(1/t)$ 虽没有左端极限，第二投射本身就是它的延拓。

## 38.3 让所有有界连续实函数同时延拓

> [!note] 定理 38.2（第 185 页）
> 每个完全正则空间 $X$ 都有一个紧化 $Y$，使 $X$ 上的每个有界连续实函数都能唯一地连续延拓到 $Y$。

**证明：** 仿照例 3，给每个 $f\in C_b(X)$ 单独留一个坐标。非空时令

$$
h:X\longrightarrow\prod_{f\in C_b(X)}[\inf_X f,\sup_X f],\qquad x\longmapsto(f(x))_f.
$$

由 [[拓扑学 Munkres/结构化笔记/05_乘积紧性/Tychonoff 任意乘积紧性定理#^top-tych|Tychonoff 定理]]，右侧紧。完全正则性给出区分点与闭集的连续坐标，故 $h$ 不仅单射，还在像上有连续逆。取像的闭包，每个 $f$ 就延拓为第 $f$ 个坐标投射。空空间取自身即可。唯一性由下面的引理得到。$\square$ 详见[[拓扑学 Munkres/结构化笔记/05_乘积紧性/有界连续实函数的共同延拓#^top-boundedextend|定理 38.2 的构造与嵌入检验]]。 ^use-top-lecture38-eval

> [!note] 引理 38.3（第 185 页）
> 设 $A\subseteq X$，$Z$ 为 Hausdorff 空间。每个连续映射 $f:A\to Z$ 至多有一个连续延拓 $g:\overline A\to Z$。

**证明：** 若两个候选延拓在某点取不同值，取两值的不交开邻域，则相应原像之交是含该点的相对开集，必遇到稠密子集 $A$。这与两个延拓在 $A$ 上一致矛盾。$\square$ 见[[拓扑学 Munkres/结构化笔记/05_乘积紧性/稠密子空间上连续延拓的唯一性#^top-denseext|引理 38.3 的证明与非 Hausdorff 反例]]。 ^use-top-lecture38-unique

## 38.4 从实值函数到紧 Hausdorff 值映射

> [!note] 定理 38.4（第 185 页）
> 设 $X$ 完全正则，紧化 $Y$ 具有定理 38.2 的延拓性质。对任意紧 Hausdorff 空间 $C$，每个连续 $f:X\to C$ 都有唯一连续延拓 $g:Y\to C$。

**证明：** $C$ 紧且 Hausdorff，因而完全正则。由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/完全正则空间的立方体刻画#^top-comregcube|立方体嵌入判据]]将 $C$ 嵌入立方体后逐坐标延拓。所得向量映射 $G$ 连续；要使它真能取值于 $C$，关键是 $C$ 的像紧而闭。故这个像的原像闭且含稠密的 $X$，只能是整个 $Y$。再复合嵌入的逆，唯一性仍用引理 38.3。$\square$ 见[[拓扑学 Munkres/结构化笔记/05_乘积紧性/紧 Hausdorff 值映射的延拓#^top-compacttarget|逐坐标延拓与值域检验]]。 ^use-top-lecture38-target

## 38.5 唯一性与 Stone–Čech 紧化

> [!note] 定理 38.5 与定义（第 185–186 页）
> 满足定理 38.2 延拓性质的两个紧化等价。对完全正则的 $X$，这样的紧化称为 $X$ 的 Stone–Čech 紧化，记为 $\beta X$。

**证明：** 对 $X\hookrightarrow Y_2$ 用定理 38.4 得 $Y_1\to Y_2$，交换下标得到反向映射。两种复合在 $X$ 上都是恒等，故由引理 38.3 在各自的整个空间上是恒等。$\square$ 参见[[拓扑学 Munkres/结构化笔记/05_乘积紧性/有界连续实函数的延拓性质确定紧化#^top-compactunique|定理 38.5 的双向延拓]]。 ^use-top-lecture38-equiv

对任一紧化 $Y$，包含 $X\hookrightarrow Y$ 也能沿 $X\hookrightarrow\beta X$ 延拓。这说明为什么说 [[拓扑学 Munkres/结构化笔记/05_乘积紧性/Stone–Čech 紧化#^top-stonecech|Stone–Čech 紧化]]保留了最多的连续函数信息。开区间的三个例子中，不同的边界只保留了其中一部分。 ^use-top-lecture38-end

## 相关链接

- 上一节：[[拓扑学 Munkres/讲义/Chapter 05 - The Tychonoff Theorem/The_Tychonoff_Theorem|§37 Tychonoff 定理]]
- 下一节：[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Local_Finiteness|§39 局部有限性]]
- 返回总览：[[拓扑学 Munkres/讲义/Chapter 05 - The Tychonoff Theorem/Chapter_05_Overview|Chapter 5 Overview]]
