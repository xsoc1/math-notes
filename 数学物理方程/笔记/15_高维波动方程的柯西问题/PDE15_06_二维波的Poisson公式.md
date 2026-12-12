---
title: "二维波的 Poisson 公式"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-15]
note_type: "定理"
source_chapter: "15　高维波动方程的柯西问题"
focus: "投影为何产生根号分母"
---

# 15.06　二维波的 Poisson 公式

> [!important] 定理 15.06
> 设二维自由波初值 $f\in C^3,g\in C^2$。令 $W_h=(2\pi a)^{-1}\int_{|y-x|<at}h(y)(a^2t^2-|y-x|^2)^{-1/2}dy$，$t>0$。则解为 $\partial_tW_f+W_g$。

^pde-diskwave

## 1. 投影为何产生根号分母

**证明：** 将初值沿第三坐标常值延拓。由[[PDE15_05_Kirchhoff球面公式#^pde-kir|Kirchhoff 球面公式]]三维解仍与第三坐标无关，故为二维解；任一二维解同样可延拓，故唯一。 ^use-diskwave-step1

令 $R=at$。上半球是图像 $z=\sqrt{R^2-|y-x|^2}$，面积因子 $\sqrt{1+|\nabla z|^2}=R/z$。上下两面相加再乘 $t/(4\pi R^2)$，得所给系数。靠边缘的奇性像 $(R-r)^{-1/2}$，可积。

求导前令 $y=x+at\,q$，得 $W_h=t(2\pi)^{-1}\int_{|q|<1} h(x+atq)(1-|q|^2)^{-1/2}dq$。权重固定可积，故初值和导数均可在固定圆盘上核对。 $\square$

## 2. 几何意义

球面投影把中心和边缘都纳入平均，边缘映射较陡，权重更大。

## 3. 例题与解答

> [!example] 自拟例题
> 初速度恒一、位移零，结果多少？

**解：** 径向积分 $\int_0^Rr/\sqrt{R^2-r^2}\,dr=R$，故 $W_1=R/a=t$。

## 4. 反例与条件辨析

若只用圆周数据，取支在盘内部的非负非零光滑速度，圆周读数全零但积分严格正，故二维有波尾。

> [!abstract] 在哪里用到 · 1
> [[PDE15_08_三维惠更斯原理与二维波尾#^use-huygens-step2|三维惠更斯原理与二维波尾 · 证明]]

---

[[00_PDE定义与定理#15　高维波动方程的柯西问题|分篇目录 · 15]] · [[15_高维波动方程的柯西问题#^entries-diskwave|单元连读 · 4.1 二维波动方程：从三维投影降维与波尾现象]]
