---
title: "Lévy–Khinchin 典范参数"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch22]
note_type: 定义
source_volume: 下册
source_chapter: "第 22 章"
section: "22.2"
source_pages: "PDF 252–258"
reference: "§22.2.1 Lévy-Khinchin 表示"
sequence: 2200201
focus: "把小跳的二阶贡献计入有限测度，原点的质量对应高斯部分。"
aliases: ["袁书下册 · Lévy–Khinchin 典范参数"]
---

# Lévy–Khinchin 典范参数

> [!note] 定义 · 22.02.01
> 取两个权函数
>
> $$
> w(x)=x^2/(1+x^2),\ h(x)=x/(1+x^2).
> $$
>
> 用前者控制二阶贡献，后者补偿一阶项。定义
>
> $$
> g_t(x)=\frac{e^{itx}-1-ith(x)}{w(x)}\quad(x\ne0),
> $$
>
> 并补 $g_t(0)=-t^2/2$。典范参数是实数 $\gamma$ 与有限正测度 $G$，对应指数 $q(t)=it\gamma+\int g_t\,dG$。

^canonical

## 1. 判定与推导

原点用%%依据%%[[指数余项与特征函数的局部展开#^remainder|指数余项]]及 $x-h(x)=O(x^3)$，得所补连续值。无穷远处分母趋一，故每个有界频带上核一致有界，积分随 $t$ 连续。 ^use-canonical-proof0-1

## 2. 几何与概率意义

在原点附近减去一次项后，被积函数的量级降到跳跃幅度的平方。这使得小跳的总强度即使无穷，积分也仍可能收敛。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 强度 $\lambda$、跳量恒为 $a$ 怎样填参数？

**解：** 取

$$
G=\lambda w(a)\delta_a,\gamma=\lambda h(a),
$$

线性补偿刚好消掉。

## 4. 反例与边界

把 $g_t(0)$ 设为零会抹掉全部高斯方差。

---

[[第 22 章 无穷可分分布#^entry-canonical|返回 §22.2.1 Lévy-Khinchin 表示]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 252–258。

> [!info]- 使用处 · 高等概率论下册
> - [[典范参数的紧性与唯一性#^canonical-tight|典范参数的紧性与唯一性：陈述用到典范指数]]
> - [[Lévy–Khinchin 表示定理#^lk-representation|Lévy–Khinchin 表示定理：陈述用到典范参数]]
> - [[典范参数的收敛定理#^canonical-limit|典范参数的收敛定理：陈述用到典范参数]]
> - [[截断中心与对称差的控制#^truncated-center|截断中心与对称差的控制：陈述用到权函数]]
