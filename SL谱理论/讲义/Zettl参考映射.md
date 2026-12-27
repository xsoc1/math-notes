# 文献与来源说明

## 与 Zettl《Sturm--Liouville Theory》的章节对照

第 1–9 章对照 A. Zettl 的 2005 年版. “主要用途”指可对照的主题, 不表示本书照录了该处的证明.

| 讲义章节 | 主题 | Zettl 章节 | 主要用途 |
|---|---|---|---|
| [[正则Sturm-Liouville问题\|第 1 章]] | 从物理问题到正则 SL 问题 | Ch. 1–2; Ch. 3 §3.1; Ch. 4 §4.1 | 存在唯一性, 对数据的连续与可微依赖, 标准问题定义 |
| [[Liouville标准形\|第 2 章]] | Liouville 标准形与 Prüfer 变换 | Ch. 4 §4.5–§4.6; Ch. 3 §3.2 | Prüfer 相位, 分离边界条件与零点计数 |
| [[Sturm比较定理与零点交错\|第 3 章]] | Sturm 比较定理与零点交错 | Ch. 2 §2.6; Ch. 6 §6.2–§6.4 | 分离定理, 比较定理与振荡性 |
| [[特征函数正交性与广义Fourier级数\|第 4 章]] | 正交补、对偶性与完备性 | Ch. 3 §3.2–§3.3; Ch. 4 §4.11–§4.12; Ch. 16 | Green 核算子, 正交展开与完备性 |
| [[自伴边界条件与Hilbert空间框架\|第 5 章]] | 一维 Sobolev 空间, 算子域与边界形式 | Ch. 4 §4.2, §4.10, §4.12; Ch. 10 §10.2–§10.4 | 边界条件标准形, 重数与奇异自伴扩张 |
| [[Green函数预解式与紧性\|第 6 章]] | Green 函数, 紧预解式与自伴性 | Ch. 3 §3.8; Ch. 4 §4.11–§4.12; Ch. 10 §10.9–§10.10 | Green 函数, 预解式与自伴实现 |
| [[完备性与Fourier收敛\|第 7 章]] | 紧自伴谱定理与特征函数完备性 | Ch. 4 §4.11–§4.12; Ch. 16 | 紧自伴谱定理与特征展开; 振荡定理另参阅[[#^src-teschl-ode\|Teschl]] 第 5.5 节 |
| [[特征值的变分刻画与单调性\|第 8 章]] | 变分原理, 系数单调性与方向导数 | Ch. 4 §4.9; Ch. 5 §5.5–§5.6; Ch. 3 §3.6 | 单调性定理, 特征值不等式与可微性 |
| [[特征值渐近与Weyl公式\|第 9 章]] | 特征值渐近与 Weyl 公式 | Ch. 4 §4.3, §4.5, §4.8; Ch. 3 §3.7 | Prüfer 相位比较, Weyl 计数与特征值渐近, 比值下确界 |
| [[S1 奇异端点的选解\|专题一]] | 奇异端点的选解 | 由第 2, 5, 9 章的例子继续 | 局部解、端点通量与自伴实现 |
| 第 10–17 章及专题二 | 左定空间与指定族的完备性 | 另见[[#理论来源层次说明\|现代文献与未刊文稿]] | 区分变号权问题与正自伴算子的幂域 |
| 第 18–20 章 | 稳定基, 宽度与高阶删项 | 书内推导, 非逐节对照 | 用第 12–17 章的谱表, 消元与投影构造近似 |

## 物理模型与数学概念对照表

同一个特征值在不同模型中有不同的量纲. 表中 $v$ 是波速, $\omega$ 是角频率. 另见[[物理模型索引]].

| 物理系统 | 方程或条件 | 对应的谱问题 | 相关章节 |
|---|---|---|---|
| 简支压杆 | $EIy''''+Py''=0$ | $-EIy''=Py$ | 第 1 章: 临界载荷 |
| 弦的端点 | 固定, 自由, 弹性支撑 | 分离型边界条件 | 第 1, 5 章: 边界能量 |
| 变密度弦 | $\rho u_{tt}=(Tu_x)_x$ | $-(Ty')'=\omega^2\rho y$ | 第 1, 2, 8 章: Rayleigh 商 |
| 圆膜 | $u_{tt}=v^2\Delta u$ | Bessel 方程 | 第 2 章, [[S1 奇异端点的选解#^eq-radial-bessel-model\|专题一]]: 径向模态 |
| 均匀悬挂链 | $u_{tt}=g(xu_x)_x$ | $-(xy')'=(\omega^2/g)y$ | 第 2 章: 自由端的有界解 |
| 球面角向问题 | 球坐标下的 Laplace 方程 | Legendre 方程 | 第 2 章, [[S1 奇异端点的选解#^legendre-zero-flux\|专题一]]: 端点选解 |
| 无限深势阱 | $-\psi''=E\psi$, 两端为零 | $p=r=1$, $q=0$ | 第 2, 3, 7 章: 能级与零点 |
| 弦与管乐器 | $u_{tt}=v^2u_{xx}$ | $-y''=(\omega/v)^2y$ | 第 2, 3 章: 谐波与零点 |
| 热传导 | $c\rho u_t=(ku_x)_x$ | $-(ky')'=\lambda c\rho y$ | 第 4, 7 章: 衰减与展开 |
| 点源与波导 | $-\Delta G=\delta$, $-\Delta u=\lambda u$ | Green 核与横向模态 | 第 6, 9 章: 响应与计数 |
| 谱几何 | 能否听出鼓的形状? | 由谱反推几何 | 第 7, 9 章: 逆谱的动机 |

## 常见物理术语的数学直观解释

| 术语 | 在本讲义模型中的含义 |
|---|---|
| 互易性 | 互换施力点和测量点, 响应相同. 对实系数自伴问题的实预解参数, 这表现为 $G(x,\xi)=G(\xi,x)$. |
| 屈曲与临界载荷 | 压杆出现非零挠曲平衡形态. 在第 1 章的简支模型中, 临界载荷为 $P_1=EI\lambda_1$, 其中 $\lambda=P/(EI)$. |
| 弹性支撑 | 恢复力与位移成正比. 用弦的通量写 Robin 条件时, 左右端的符号由外法向决定. |
| 节线与波腹 | 一个振动模态中, 位移始终为零的曲线称为节线, 振幅达到局部极大值的位置称为波腹. |
| 谱隙 | 相邻特征值之差. 在热传导中, 最低模态按 $e^{-\lambda_1 t}$ 演化, 第二模态相对于它多出因子 $e^{-(\lambda_2-\lambda_1)t}$. |
| 截止与共振 | 截止频率给出某个波导模态的传播门槛. 共振与系统的固有频率有关. 从特征值换算到频率需看方程中波速的系数. |
| 多极展开 | 按球谐函数展开远处的场, 分别考察单极, 偶极, 四极等分量. |
| 听音辨鼓 | 已知鼓的全部固有频率, 能否唯一确定鼓面的形状? 这是逆谱问题的一个例子. |
| 无阻尼 | 在理想振动模型中略去摩擦等耗散项. 配合边界条件, 可用分部积分验证能量守恒. |

## 主要参考文献与经典著作

**[1]** A. Zettl, *Sturm–Liouville Theory*, Mathematical Surveys and Monographs, Vol. 121, American Mathematical Society, Providence, RI, 2005.

^src-zettl

**[2]** G. Teschl, *Ordinary Differential Equations and Dynamical Systems*, Graduate Studies in Mathematics, Vol. 140, American Mathematical Society, Providence, RI, 2012. 作者公开初版稿: [电子稿](https://www.mat.univie.ac.at/~gerald/ftp/book-ode/ode.pdf).

^src-teschl-ode

**[3]** G. Teschl, *Mathematical Methods in Quantum Mechanics: With Applications to Schrödinger Operators*, Graduate Studies in Mathematics, Vol. 99, American Mathematical Society, 2009. 本讲义第 4–8 章对应作者公开的 2009 在线版, [电子稿](https://www.mat.univie.ac.at/~gerald/ftp/book-schroe/schroe.pdf). 2014 第二版为 Vol. 157, 阅读时应另核对节号.

^src-teschl-quantum

**[4]** M. Reed and B. Simon, *Methods of Modern Mathematical Physics I: Functional Analysis*, revised and enlarged ed., Academic Press, New York, 1980.

**[5]** E. C. Titchmarsh, *Eigenfunction Expansions Associated with Second-Order Differential Equations, Part I*, 2nd ed., Oxford University Press, Oxford, 1962.

**[6]** A. Zygmund, *Trigonometric Series*, 3rd ed., Cambridge University Press, Cambridge, 2002.

**[7]** J. Weidmann, *Spectral Theory of Ordinary Differential Operators*, Lecture Notes in Mathematics, Vol. 1258, Springer, Berlin, 1987.

**[8]** M. A. Naimark, *Linear Differential Operators, Part II*, Frederick Ungar, New York, 1968.

**[9]** F. V. Atkinson, *Discrete and Continuous Boundary Problems*, Mathematics in Science and Engineering, Vol. 8, Academic Press, New York, 1964.

**[10]** W. T. Reid, *Ordinary Differential Equations*, Applied Mathematics Series, Wiley, New York, 1971.

**[11]** N. Dunford and J. T. Schwartz, *Linear Operators, Part II: Spectral Theory*, Interscience, New York, 1963.

## 左定理论与插值文献

**[12]** L. L. Littlejohn and R. Wellman, *A General Left-Definite Theory for Certain Self-Adjoint Operators with Applications to Differential Equations*, Journal of Differential Equations 181 (2002), 280–339. [DOI](https://doi.org/10.1006/jdeq.2001.4078).

^src-littlejohn-wellman

**[13]** C. Fischbacher, F. Gesztesy, P. Hagelstein and L. L. Littlejohn, *Abstract Left-Definite Theory: A Model Operator Approach, Examples, Fractional Sobolev Spaces, and Interpolation Theory*, [Journal of Differential Equations 428 (2025), 422–482](https://doi.org/10.1016/j.jde.2025.02.013). 以下编号按 arXiv:2408.01514v1. 参阅定理 1.1, 1.3, 注 1.2, 第 2, 4 节及附录 A, B. [arXiv](https://arxiv.org/html/2408.01514v1).

^src-fg-hl

**[14]** A. Jones, L. L. Littlejohn and A. Quintero Roba, *Krein–Sobolev Orthogonal Polynomials II*, Axioms 14 (2025), article 115. [DOI](https://doi.org/10.3390/axioms14020115).

^src-jones-ii

**[15]** D. Frymark and C. Liaw, *Perspectives on General Left-Definite Theory*, arXiv:2012.01014v1; 收于 *From Operator Theory to Orthogonal Polynomials, Combinatorics, and Number Theory*, 2021. [arXiv](https://arxiv.org/abs/2012.01014).

^src-frymark-liaw

**[16]** S. N. Chandler-Wilde, D. P. Hewett and A. Moiola, *Interpolation of Hilbert and Sobolev Spaces: Quantitative Estimates and Counterexamples*, arXiv:1404.3599v3, 第 2.1 节, 定理 3.1. [arXiv](https://arxiv.org/pdf/1404.3599v3).

^src-chm

## 从算例读到一般定理

**可积系数与奇异端点.** J. Eckhardt, F. Gesztesy, R. Nichols and G. Teschl, [Weyl–Titchmarsh Theory for Sturm–Liouville Operators with Distributional Potentials](https://arxiv.org/pdf/1208.4677v3), 定理 2.2、引理 4.1–4.2 和推论 4.3. 取该文的系数 $s=0$, 拟导数就是 $pu'$. 式 (10.1)–(10.3) 取初始角为零时, 右、左 Weyl 系数的符号与[[S1 奇异端点的选解#^weyl-data|§S1.4.1]] 相同.

^src-egnt-weyl

**Legendre 的整数层.** V. Domínguez, N. Heuer and F.-J. Sayas, [Hilbert Scales and Sobolev Spaces Defined by Associated Legendre Functions](https://arxiv.org/pdf/0909.4266v1#page=14), 第 2 节及第 5 节定理 5.1. 该文用 $m$ 表示连带 Legendre 函数的阶, $k$ 表示空间的阶. 取其 $m=0$, $k$ 为本书的正整数层数, 则 $X_0^k$ 的最高阶条件正是 $(1-x^2)^{k/2}u^{(k)}\in L^2$.

^src-dhs-legendre

$$
1+n(n+1)\le(2n+1)^2\le4(1+n(n+1)).
$$

因此固定层数时两组谱权给出同一集合, 范数等价. 本书[[右定算子与左定空间#^eq-legendre-integer-coefficients|式 (11.5)]]的系数对应移位 $+I$. 关于整数层内积与 Legendre–Stirling 数, 另见 W. N. Everitt, L. L. Littlejohn and R. Wellman, [Legendre Polynomials, Legendre–Stirling Numbers, and the Left-Definite Spectral Analysis of the Legendre Differential Expression](https://doi.org/10.1016/S0377-0427%2802%2900582-4), *J. Comput. Appl. Math.* 148 (2002), 213–238.

**非负扩张的次序.** M. S. Ashbaugh, F. Gesztesy, M. Mitrea, R. Shterenberg and G. Teschl, [The Krein–von Neumann Extension and Its Connection to an Abstract Buckling Problem](https://arxiv.org/pdf/0907.1439v2#page=4), 定理 2.1. 该文式 (2.6) 比较扩张本身, 式 (2.13) 比较正移位后的逆, 两者的方向相反. 本书[[边界条件与Krein模型#^krein-inverse-order|命题 12.2]]对区间上的最小算子直接证明后一种次序.

^src-ash-krein

## 理论来源层次说明

[[#^src-littlejohn-wellman|Littlejohn–Wellman]] [12]研究有正下界的自伴算子生成的左定空间. [[#^src-fg-hl|Fischbacher 等]] [13]第 1 节注 1.2 区分这一定义与允许变号权的左定边值问题, 两种用法见[[右定算子与左定空间#^left-definite-terminology|§11.1]] 和[[S2 一般左定理论与插值空间#^sign-weight|§S2.4.1]]. Legendre 零通量域见 [13] 式 (1.12)–(1.13). 本书在定理 [[右定算子与左定空间#^legendre-weighted-scale|11.3]] 中直接计算前两层, 命题 [[右定算子与左定空间#^legendre-integer-energy|11.3]] 则给出所有整数层的域和内积.

Hilbert 空间的正交投影, 基与稳定性属于经典理论. 第 17 章的基概念与刻画可对照 C. Heil, *A Basis Theory Primer*, 1998 年电子稿, Definition 4.2(a), Definition 4.5, Theorem 4.11 与 Theorem 11.9(a), (d), [电子稿](https://heil.math.gatech.edu/papers/bases.pdf). 这里的编号按该电子稿, 与 2011 年扩充版有别.

^src-heil

[[#^src-jones-ii|Jones 等人]]在第 6 节提出第二左定空间的多项式稠密性问题. 第 14–16 章的稠密性、门槛和删项分类等证明来自下列手稿 [17]–[22]. [[约束与删项后的完备性#^formal-transport|两种形式矩的关系]]由书中的边界残差和多项式逆直接导出. 谱表示、插值与扩张理论的引文见[[S2 一般左定理论与插值空间#^modern-entry|专题二]].

由对偶与正交分解可得单泛函闭包判据 (定理 [[特征函数正交性与广义Fourier级数#^kernel-dichotomy|4.1]]), 多重约束判据 (引理 [[特征函数正交性与广义Fourier级数#^constraint-combinations|4.1]])、第二层原点迹的分类 (引理 [[约束与删项后的完备性#^finite-dual|16.4]]) 和有限矩阵判据 (引理 [[约束与删项后的完备性#^finite-moment-gram|16.5]]). 第 8–10 章的核展开、移动零点与 Fourier 误差, 专题一的端点算例及第 18–20 章的逼近结果均在书内证明. 例如, 定理 [[谱逼近与最优子空间#^nodal-sampling|19.3]] 由点值表示与振荡定理确定测点, 引理 [[谱逼近与最优子空间#^disk-zeros|19.3]] 则以圆盘估计处理左半区间采样. 在第 20 章, 引理 [[高阶左定空间中的构造与删项#^muntz-transfer|20.4]] 的积分映射传递稠密性, 引理 [[高阶左定空间中的构造与删项#^strip-estimates|20.5]] 的微分变换配合 Müntz 型距离公式估计整球误差.

积分截断的相对损失与固定缺项的距离见推论 [[边界相容多项式与稳定基#^integrated-sharp-projections|18.2]], [[边界相容多项式与稳定基#^fixed-deletion-limit|18.3]]. [[高阶左定空间中的构造与删项#^sharp-width-ratio|§20.3.1]] 比较相容空间与同维最优空间, 推论 [[高阶左定空间中的构造与删项#^critical-p-four|20.1]] 用插值求临界删项速度. 书末[[项目文档映射表#三个定量结论及其边界|三个定量问题的后续结论]]引自 [24]–[27]. 其中 [27] 固定隔项空间再增添同数目的方向, 第 19 章则从头选择整个试探空间.

## 未刊研究手稿

下列文稿均来自 BVE research 项目, 未署个人作者. [17]–[23] 的未刊研究手稿链接到 LaTeX 源稿; [24]–[27] 的题名链接到所引版本. 手稿标题中的 $H^2,H^3$ 沿用原记号, 分别指本书的 $\mathcal H_c^2,\mathcal H_c^3$.

**[17]** BVE research. *第二左定空间 $H^2[-1,1]$ 中多项式基的解析完备性: 证明文档*. 2026-08-04. [未刊研究手稿](https://github.com/Zhongshan-Big-Jun/Sturm-Liouville-theory-research/blob/2a81b608d53e3decee04c46716a8d8f8c2d9b1b4/docs/SL_h2_completeness_proof.tex). 第 14 章的等距传输与矩递推见第 2–4 节.

^ms-second

**[18]** BVE research. *第三左定空间 $H^3[-1,1]$ 中多项式基的解析完备性: 证明文档*. 2026-08-04 初稿, 2026-09-20 修订. [未刊研究手稿](https://github.com/Zhongshan-Big-Jun/Sturm-Liouville-theory-research/blob/2a81b608d53e3decee04c46716a8d8f8c2d9b1b4/docs/SL_h3_completeness_proof.tex). 第 14 章的第三阶证明见第 2–5 节.

^ms-third

**[19]** BVE research. *稀疏多项式族的完整非负阶稠密窗口与成员阈值*. 2026-08-05 初稿, 2026-09-20 勘误, 2026-09-21 补证. [未刊研究手稿](https://github.com/Zhongshan-Big-Jun/Sturm-Liouville-theory-research/blob/2a81b608d53e3decee04c46716a8d8f8c2d9b1b4/docs/SL_fractional_left_definite.tex). 第 15 章的成员阈值、图核心及稠密区间见第 3–5 节.

^ms-fractional

**[20]** BVE research. *第二左定空间中余有限稀疏子族的精确闭包*. 2026-09-21. [未刊研究手稿](https://github.com/Zhongshan-Big-Jun/Sturm-Liouville-theory-research/blob/2a81b608d53e3decee04c46716a8d8f8c2d9b1b4/docs/SL_cofinite_left_definite.tex). 第 16 章的两迹分类与 Green 表示见第 3–6 节.

^ms-cofinite

**[21]** BVE research. *投影稠密性与有限矩检验的修复证明*. 2026-09-21. [未刊研究手稿](https://github.com/Zhongshan-Big-Jun/Sturm-Liouville-theory-research/blob/2a81b608d53e3decee04c46716a8d8f8c2d9b1b4/docs/SL_projection_moment_repairs.tex). 第 16 章的投影、三角尾部与有限表示元条件见第 2–3, 6–7 节.

^ms-projection

**[22]** BVE research. *边界约束 Hilbert 空间中多项式稠密的一般准则: 充分条件, 矩刻画与临界指数*. 2026-08-05 初稿, 2026-09-20 修订, 所引版本含 2026-09-21 补充. [未刊研究手稿](https://github.com/Zhongshan-Big-Jun/Sturm-Liouville-theory-research/blob/2a81b608d53e3decee04c46716a8d8f8c2d9b1b4/docs/SL_denseness_criteria.tex). 第 16 章的形式矩与对角临界指数见第 2, 6 节.

^ms-moments

**[23]** BVE research. *全序列相邻特征值比值的下确界: $\inf_{n,\rho}\lambda_{n+1}/\lambda_n=1$*. 2026-08-05. [未刊研究手稿](https://github.com/Zhongshan-Big-Jun/Sturm-Liouville-theory-research/blob/2a81b608d53e3decee04c46716a8d8f8c2d9b1b4/docs/SL_inf_ratio_proof.tex). 第 9 章关于谱序号与密度的联合下确界问题见第 1–2 节.

^ms-ratio

**[24]** BVE research. [A13. 隔项保留的精确误差阶与首项常数](https://github.com/Zhongshan-Big-Jun/Sturm-Liouville-theory-research/blob/9428e8833ce527335deee3a5012745804dabc0f6/results/krein-approximation/A13.md). 2026-12-23, 未刊研究手稿. 定理 2 及第 4–5 节: 第一缺项与整球误差的首项.

^a13-limit

**[25]** BVE research. [A14. 保持每个初段的稳定换基能省多少项](https://github.com/Zhongshan-Big-Jun/Sturm-Liouville-theory-research/blob/9428e8833ce527335deee3a5012745804dabc0f6/results/krein-approximation/A14.md). 2026-12-23, 未刊研究手稿. 定理 2 及第 5 节: 每个长初段末尾的项数估计.

^a14-window

**[26]** BVE research. [A15. 左半区间等距零点的精确密度分界](https://github.com/Zhongshan-Big-Jun/Sturm-Liouville-theory-research/blob/9428e8833ce527335deee3a5012745804dabc0f6/results/krein-approximation/A15.md). 2026-12-23, 未刊研究手稿. 定理 2 及第 4–5 节: 临界及次临界密度下的收敛性.

^a15-threshold

**[27]** BVE research. [Optimal finite-dimensional enrichment of sparse polynomial spaces for the shifted Krein Laplacian](https://github.com/Zhongshan-Big-Jun/Sturm-Liouville-theory-research/blob/9428e8833ce527335deee3a5012745804dabc0f6/docs/A13-JAT/v2/krein-enrichment.tex). 2026-12-26, 未刊研究稿第 2 稿. 定理 1.1: 固定维数的增补与首项最优性. [英文稿、中文译稿与对照版](https://github.com/Zhongshan-Big-Jun/Sturm-Liouville-theory-research/releases/tag/a13-draft-2).

^a13-draft

回到[[项目文档映射表#三个定量结论及其边界|三个定量问题]] · 返回 [[SL谱理论讲义总览]].
