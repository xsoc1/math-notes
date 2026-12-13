---
title: "Hewitt–Savage 零一律"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch13]
note_type: 定理
source_volume: 下册
source_chapter: "第 13 章"
section: "13.3"
source_pages: "PDF 24–29"
reference: "§13.3.4 Hewitt-Savage0-1律"
sequence: 1300307
focus: "用两组互不相交的坐标分别近似同一置换不变事件。"
aliases: ["袁书下册 · Hewitt–Savage 零一律"]
---

# Hewitt–Savage 零一律

> [!note] 定理 · 13.03.07
> 独立同分布序列的[[可交换事件与有限置换#^exchangeable|可交换事件]]概率为零或一。

^permutation-law

## 1. 证明

**证明：** 在序列空间上用 $P$ 表示序列的分布，令 $E$ 为代表可交换事件的可测集。给定 $\epsilon>0$，选取只依赖前 $m$ 项的事件 $B$ 使 $P(E\triangle B)<\epsilon$；可这样逼近的事件含柱集且对补、可列并封闭（先截成有限并再分配误差）。

令 $\pi$ 交换前 $m$ 项和紧接着的 $m$ 项，记 $B'=\pi^{-1}B$。可交换性给出 $P(E\triangle\pi^{-1}E)=0$，独立同分布保证 $\pi$ 保测，因而

$$
P(E\triangle B')
\le P(E\triangle\pi^{-1}E)+P(\pi^{-1}(E\triangle B))
<\epsilon.
$$

由[[不交分组后的独立性#^groups|分组独立]]有 $P(B\cap B')=P(B)^2$，与 $P(E)$ 之差至多 $2\epsilon$。又 $|P(B)-P(E)|<\epsilon$，令 $\epsilon\downarrow0$ 得 $P(E)=P(E)^2$。 $\square$ ^use-permutation-law-proof0-2

## 2. 几何与概率意义

用前一组坐标近似事件，再把这组坐标换到与它不相交的位置。两次近似相互独立，却近似同一事件，因而该事件的概率等于自身的平方。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 独立同分布非负变量的总和不超过一的概率可能为一半吗？

**解：** 总和在有限置换下不变，故不能。

## 4. 反例与边界

第一项为公平位、其余项恒零时仍独立；总和为零的概率是一半。

---

[[第 13 章 独立性与卷积#^entry-permutation-law|返回 §13.3.4 Hewitt-Savage0-1律]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 24–29。
