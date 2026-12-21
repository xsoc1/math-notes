---
title: "Minkowski泛函"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-05
note_type: definition
source_section: "§1.5"
reference: "对照原书 §1.5"
book_page: 44
exercise_range: "1.5.1"
focus: "下确界未必取到时如何证明次可加性"
---

# 05.05　Minkowski泛函

> [!note] 定义 · 对照原书 §1.5 · 第 44 页
> 对含零凸集 $C$，定义 $p_C(x)=\inf\{t>0:x/t\in C\}$，空集下确界为 $+\infty$。它处处有限当且仅当 $C$ [[吸收集#^fa-05-03|吸收]]。

^fa-05-05

## 1. 下确界未必取到时如何证明次可加性

对 $\lambda>0$，条件 $\lambda x/t\in C$ 等价于 $x/(t/\lambda)\in C$，故 $p_C(\lambda x)=\lambda p_C(x)$。若 $p_C(x)$ 有限且 $s>p_C(x)$，先取可行的 $s'<s$，再由%%依据%%[[吸收集#^fa-05-03|吸收集]]中的线段论证得 $x/s\in C$。这里不能直接断言临界值可取。

若两项均有限，任选 $s>p_C(x),t>p_C(y)$，则

$$
\frac{x+y}{s+t}=\frac{s}{s+t}\frac xs+\frac{t}{s+t}\frac yt\in C.
$$

因而 $p_C(x+y)\le s+t$，令二者分别降到下确界。若有一项无限，次可加估计自动成立。若 $C$ 还%%依据%%[[平衡集与对称集#^fa-05-04|平衡]]，则单位相位不改变可行倍数。对非零标量 $\lambda$，先乘 $\lambda/|\lambda|$ 再乘 $|\lambda|$，得 $p_C(\lambda x)=|\lambda|p_C(x)$。零标量另由 $0\in C$ 得 $p_C(0)=0$；若 $p_C(x)=+\infty$，这里无须计算 $0\cdot\infty$。若 $C$ 还吸收，则 $p_C$ 处处有限，对所有标量都绝对齐次，故为半范数。 ^argument

## 2. 几何意义

对给定的点，考察集合按哪些正比例伸缩后能包含它。所有可行比例的下确界就是该点的 Minkowski 泛函值。

## 3. 例题与解答

$C=[-1,2]$ 给 $p_C(x)=\max(-x,x/2)$，正负方向的单位长度不同。

> [!warning] 反例与条件辨析
> 对无限长条 $|x|\le1$，泛函为 $|x|$，整个纵轴都长为零。吸收且平衡也不足以得到范数。

**对应习题**　[[泛函分析讲义上册习题册#1.5.1|1.5.1]]

> [!abstract] 哪些笔记用到了本条
> [[平衡集与对称集#^example|平衡集与对称集]] · [[闭凸集的径向刻画#^fa-05-06|闭凸集的径向刻画]] · [[非零线性泛函的几何判据#^proof|非零线性泛函的几何判据]] · [[内点凸集与外点分离#^proof-functional|内点凸集与外点分离]]

---

[[凸集与不动点导读#^fa-idx-05-05|05 · 凸集与不动点 · 返回本条]]
