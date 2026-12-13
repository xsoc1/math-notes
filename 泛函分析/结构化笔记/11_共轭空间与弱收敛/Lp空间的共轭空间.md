---
title: "Lp空间的共轭空间"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-11
note_type: theorem
source_section: "§2.5"
reference: "对照原书 §2.5"
book_page: 127
exercise_range: "2.5.16"
focus: "如何从示性函数的取值构造表示密度"
---

# 11.02　Lp空间的共轭空间

> [!important] 定理 · 对照原书 §2.5 · 第 127 页
> 在 $[0,1]$ 的 Lebesgue 测度下，$1\le p<\infty$，$1/p+1/q=1$。每个 $F\in(L^p)^*$ 唯一写成 $F(u)=\int ug$，其中 $g\in L^q$，$\|F\|=\|g\|_q$。这里取双线性配对。

^fa-11-02

## 1. 如何从示性函数的取值构造表示密度

**证明：** 设 $F\in(L^p[0,1])^*$，记 Lebesgue 测度为 $\mu$。

### 1.1　先得到可积的密度

定义 $\nu(E)=F(1_E)$。对两两不交的可测集 $E_j$，有

$$
\left\|1_{\cup_jE_j}-\sum_{j=1}^N1_{E_j}\right\|_p^p=\mu\left(\bigcup_{j>N}E_j\right)\to0.
$$

由线性和连续性，$\nu$ 可列可加。对有限分拆取 $|\alpha_j|=1$ 使 $\alpha_j\nu(E_j)=|\nu(E_j)|$。由于 $\|\sum_j\alpha_j1_{E_j}\|_p\le1$，得 $\sum_j|\nu(E_j)|\le\|F\|$。另有 $\nu\ll\mu$，由 [[用Hilbert空间证明Radon–Nikodym定理#^fa-08-06|Radon–Nikodym 定理]]得密度 $g\in L^1$。 ^proof

由线性，表示式在简单函数上成立。任一有界可测函数都能以简单函数一致逼近，这既给出 $L^p$ 收敛，又使对 $g$ 的积分误差不超过一致误差乘以 $\|g\|_1$，故表示式推广到有界可测函数。

### 1.2　再证明密度属于所需的对偶空间

令 $\theta=\bar g/|g|$，零处取零。若 $p>1$，取有界测试函数 $u_N=\theta |g|^{q-1}1_{\{|g|\le N\}}$。记 $I_N=\int_{|g|\le N}|g|^q$，由 $(q-1)p=q$ 得

$$
I_N=F(u_N)\le\|F\|\|u_N\|_p=\|F\|I_N^{1/p}.
$$

若 $I_N>0$，约去得 $I_N^{1/q}\le\|F\|$；为零时也成立。由单调收敛得 $\|g\|_q\le\|F\|$。此处若不截断，就无法预先保证测试函数在定义域内。

若 $p=1$，取 $a>\|F\|$ 及 $E=\{|g|>a\}$，则 $a\mu(E)\le F(\theta1_E)\le\|F\|\mu(E)$，故 $\mu(E)=0$。令 $a\downarrow\|F\|$ 即得本性上界。

最后由 [[高等概率论/结构化笔记/01_上册_测度论基础/09 Lebesgue空间与一致可积性/Hölder 不等式#^holder|Hölder 不等式]]，$u\mapsto\int ug$ 在全空间连续且范数至多为 $\|g\|_q$。用有界截断逼近任意 $u\in L^p$，得全空间表示与等范性。对所有示性函数测试得表示密度几乎处处唯一。 $\square$ ^use-dual-holder

## 2. 几何意义

先由泛函在示性函数上的取值确定测度，再利用泛函在单位球上的有界性检验密度的可积阶数。

## 3. 例题与解答

求 $F(u)=\int_0^1tu(t)\,dt$ 在 $L^3$ 上的范数。取 $q=3/2$ 得 $(2/5)^{2/3}$；让 $u$ 与 $t^{1/2}$ 成正比即取等。

> [!warning] 反例与条件辨析
> 不能把 $p$ 推到无穷。在连续函数子空间上取零点值，由[[保范延拓定理#^fa-10-04|保范延拓定理]]延至 $L^\infty$。若有 $L^1$ 密度，代 $u_n=(1-nt)_+$，[[高等概率论/结构化笔记/01_上册_测度论基础/07 Lebesgue积分与数学期望/控制收敛定理#^dct|支配收敛]]给零，而点值恒为一。

^use-dual-point-eval

**对应习题**　[[泛函分析讲义上册习题册#2.5.16|2.5.16]]

> [!abstract] 哪些笔记用到了本条
> [[序列空间的对偶#^proof|序列空间的对偶]] · [[自反空间#^example|自反空间]] · [[Fourier系数的Cesàro判据#^proof|Fourier系数的Cesàro判据]] · [[卷积算子的共轭#^proof-uniqueness|卷积算子的共轭]]

---

[[共轭空间与弱收敛导读#^fa-idx-11-02|11 · 共轭空间与弱收敛 · 返回本条]]
