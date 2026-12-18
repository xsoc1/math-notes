---
title: "MATLAB 考前速查｜看到题意，先认输出"
tags:
  - matlab/lecture
matlab_mirror: true
matlab_source: "F:/MATLAB course/期末备考/考前速查/MATLAB常用命令.md"
matlab_source_sha256: ba6a3716d87a00a8cbec7fff909dbb71a7fb40014ba960c54463258a4cd1b260
---

# MATLAB 考前速查｜看到题意，先认输出

[[MATLAB/课程讲义/17_期末复习与样题|期末样题与考试范围]] · [[MATLAB/期末备考/专项讲义/F01_矩阵的两条轴|矩阵的两条轴]] · [[MATLAB/期末备考/考前速查/核心算法与自检|算法与自检]]

下表按[[MATLAB/课程讲义/17_期末复习与样题|第十七课]]第 4–24 页归类。先遮住中间一列，按左栏的任务回忆命令，再查最后一栏。这里列的是命令含义，不是逐题答案。

| 要做什么 | 命令 | 先防什么错 |
|---|---|---|
| 工作区与数值 | `whos`、`clc`、`clear`、`format`、`isvarname` | 清屏不清变量；显示精度不等于计算精度；虚数单位可写 `1i` |
| 类型、尺寸 | `class`、`size`、`numel`、`length` | 胞元用 `()` 取容器、`{}` 取内容；最长维不等于总元素数 |
| 重排与取值 | `reshape`、`rot90`、`tril`、`triu`、`find` | 单下标按列走，维度从 1 开始，逻辑数组与位置向量不同 |
| 聚合与算术 | `sum`、`mean`、`min`、`max`、`sort` | 维度参数指明压缩方向；点运算与矩阵运算分开判断 |
| 函数与控制流 | `nargin`、`nargout`、`break`、`continue`、`return` | 检查的是本次调用实际给了什么、要了什么；每个请求的输出都需赋值 |
| 符号运算 | `symvar`、`subs`、`simplify`、`vpa`、`digits` | 默认变量不必是字典序最前者；提高精度前保留精确输入 |
| 微积分与变换 | `limit`、`diff`、`int`、`jacobian`、`taylor`、`symsum`、`solve`、`dsolve` | 指定变量和展开点；`fourier`、`laplace`、`ztrans` 的逆变换要交换变量角色 |
| 数值线代 | `rank`、`rref`、`null`、`svd`、`cond`、`norm`、`eig` | 无关组按主元列号回原矩阵取列；稀疏存储 `sparse` 与取非零三元组 `find` 分开 |
| 方程与优化 | `fzero`、`fsolve`、`fminbnd`、`fminunc`、`ode45` | 零点、极小点、极小值不可混淆，退出成功不等于全局最优 |
| 数据与信号 | `rng`、`rand`、`randn`、`polyfit`、`polyval`、`conv`、`smooth`、`fft` | 方差和标准差分清；`fft` 是快速计算离散傅里叶变换 |
| 画图与动画 | `fplot`、`plot`、`hold on`、`meshgrid`、`surf`、`contourf`、`getframe`、`movie` | 函数规则与采样点分开；颜色数据不是高度；插值着色不填补未定义值 |

**第十六课的三个短答**：GUI 由事件触发回调；`parfor` 用于可独立分配的迭代；`mex` 把外部源码构建成 MATLAB 可调用的函数。三种能力并不相互替代。

Obsidian 导航：[[MATLAB/README|MATLAB 课程总览]]。
