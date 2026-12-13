---
title: "Berry–Esseen 正态逼近界"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch21]
note_type: 定理
source_volume: 下册
source_chapter: "第 21 章"
section: "21.4"
source_pages: "PDF 242–246"
reference: "§21.4.2 Esseen 不等式和Berry-Esseen 不等式"
sequence: 2100402
focus: "误差由标准化后的三阶绝对矩总量控制。"
aliases: ["袁书下册 · Berry–Esseen 正态逼近界"]
---

# Berry–Esseen 正态逼近界

> [!note] 定理 · 21.04.02
> 设 $X_1,\ldots,X_n$ 相互独立，$EX_i=0$，$\sum_i EX_i^2=1$，$\beta=\sum_i E|X_i|^3<\infty$。记和的分布函数为 $F$，标准正态分布函数为 $\Phi$，则 $\sup_x|F(x)-\Phi(x)|\le36\beta$。

^berry-esseen

## 1. 证明

**证明：** 若 $\beta\ge1/8$，则 $36\beta>1$，已经超过两个分布函数之差的绝对值。以下设 $\beta<1/8$。记 $v_i=EX_i^2,r_i=E|X_i|^3$，则 $v_i\le\beta^{2/3}\le1/4$。

由[[指数余项与特征函数的局部展开#^remainder|三阶余项]]与同方差正态比较，常数项和一、二次项完全抵消，故单因子差至多 $r_i|t|^3/2$（正态三阶绝对矩不超过 $2v_i^{3/2}$）。 ^use-berry-esseen-proof0-2

记 $\phi_i=\phi_{X_i}(t)$，用独立副本差展开模平方，$E|X_i-X'_i|^3\le8r_i$ 给

$$
|\phi_i|\le\exp(-v_it^2/2+2r_i|t|^3/3).
$$

逐因子替换。当 $|t|\le1/(4\beta)$ 时，替换第 $i$ 个因子所余乘积的模至多为 $e^{-5t^2/24}$。事实上，已替换的正态因子模为 $e^{-v_jt^2/2}$，故乘积的指数上界为

$$
-\tfrac12(1-v_i)t^2+\tfrac23\beta|t|^3
\le-\tfrac38t^2+\tfrac16t^2=-\tfrac5{24}t^2.
$$

故总差至多 $\beta |t|^3 e^{-5t^2/24}/2$。

用[[Esseen 平滑不等式#^smoothing|平滑不等式]]取上述截点、$A=1/\sqrt{2\pi}$，系数至多 ^use-berry-esseen-proof0-6

$$
\pi^{-1}\int_0^\infty t^2e^{-5t^2/24}dt+96/(\pi\sqrt{2\pi})<36.\quad\square
$$

## 2. 几何与概率意义

三阶绝对矩衡量较大偏差对正态逼近的影响。对未标准化的独立和，令 $B^2=\sum_i\operatorname{Var}X_i>0$。把定理用于 $(X_i-EX_i)/B$，界中的 $\beta$ 就是 $\sum_i E|X_i-EX_i|^3/B^3$，不随测量单位改变。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 同律方差 $\sigma^2$ 时速率？

**解：** 归一后

$$
\beta=E|X-EX|^3/(\sigma^3\sqrt n).
$$

## 4. 反例与边界

不能把绝对三阶矩改成有符号矩；对称格点和的第三矩零而分布不连续。

---

[[第 21 章 中心极限定理#^entry-berry-esseen|返回 §21.4.2 Esseen 不等式和Berry-Esseen 不等式]] · [[下册问题索引#7. 什么时候正态逼近可靠？|问题 7]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 242–246。
