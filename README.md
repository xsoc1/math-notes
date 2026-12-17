# 数学笔记

**[在线阅读](https://xsoc1.github.io/math-notes/)** · [关系图谱](https://xsoc1.github.io/math-notes/#graph) · [跨主题阅读索引](跨主题阅读索引.md)

按章节学习，可以顺读**讲义**。想查定义、核对定理条件或追溯证明中的引用，打开**结构化笔记**。

## 课程目录

点课程名查看仓库里的笔记和配套资料，点篇数打开在线目录。篇数只统计阅读站收录的正文。

| 课程与主题 | 结构化笔记 | 讲义 |
| --- | ---: | ---: |
| [泛函分析](泛函分析/泛函分析学习总览.md)　度量空间与线性算子 | [206 篇](https://xsoc1.github.io/math-notes/#course/泛函分析/0) | [36 篇](https://xsoc1.github.io/math-notes/#course/泛函分析/1) |
| [拓扑学 · Munkres](拓扑学%20Munkres/拓扑学总览.md)　连通性、紧致性与度量化 | [306 篇](https://xsoc1.github.io/math-notes/#course/拓扑学%20Munkres/0) | [41 篇](https://xsoc1.github.io/math-notes/#course/拓扑学%20Munkres/1) |
| [高等概率论](高等概率论/高等概率论总览.md)　[上册：测度与积分](高等概率论/结构化笔记/01_上册_测度论基础/上册总览.md) · [下册：条件期望与极限定理](高等概率论/结构化笔记/02_下册_高等概率论/下册总览.md) | [471 篇](https://xsoc1.github.io/math-notes/#course/高等概率论/0) | [3 篇](https://xsoc1.github.io/math-notes/#course/高等概率论/1) |
| [数学物理方程](数学物理方程/课程笔记总览.md)　调和方程、热方程与波动方程 | [174 篇](https://xsoc1.github.io/math-notes/#course/数学物理方程/0) | [18 篇](https://xsoc1.github.io/math-notes/#course/数学物理方程/1) |
| [李代数](李代数/李代数课程总览.md)　根系、Dynkin 图与 Kac–Moody 代数 | [162 篇](https://xsoc1.github.io/math-notes/#course/李代数/0) | [15 篇](https://xsoc1.github.io/math-notes/#course/李代数/1) |

### 其他课程讲义

| 课程与主题 | 讲义 |
| --- | ---: |
| [SL 谱理论](SL谱理论/讲义/SL谱理论讲义总览.md)　Sturm–Liouville 边值问题、特征函数展开与逼近 | [20 篇](https://xsoc1.github.io/math-notes/#course/SL谱理论/1) |
| [变分法](变分法/讲义/变分法基本引理.md)　测试函数与变分法基本引理 | [全文](https://xsoc1.github.io/math-notes/#note/变分法/讲义/变分法基本引理) |
| [代数几何初步](代数几何初步/讲义/Undergraduate%20Algebraic%20Geometry.md)　Reid 代数几何双语讲义 | [全文](https://xsoc1.github.io/math-notes/#note/代数几何初步/讲义/Undergraduate%20Algebraic%20Geometry) |
| [代数几何 · 浙大暑校](2026浙大暑期学校/课程总结.md)　平面曲线、仿射簇与专题习题解析 | [2 篇](https://xsoc1.github.io/math-notes/#course/代数几何课程记录/1) |
| [黎曼几何 · 浙大暑校](2026浙大暑期学校/黎曼几何课程记录/讲义/单值化定理.md)　曲率、曲面、单值化定理与刚性 | [9 篇](https://xsoc1.github.io/math-notes/#course/黎曼几何课程记录/1) |
| [MATLAB](MATLAB/README.md)　数值计算、程序设计、可视化与实验 | [26 篇](https://xsoc1.github.io/math-notes/#course/MATLAB/1) |

## 跨课阅读：从调和函数到连通性

一个调和函数在连通开集的某个内点取得全域最大值，为什么它必为常数？

打开[《调和函数的内部强极值原理》](https://xsoc1.github.io/math-notes/#note/数学物理方程/结构化笔记/03_格林公式及其应用/调和函数的内部强极值原理)。证明先用平均值公式说明最大值点集在区域内是开集，再用连续性说明它也是闭集。

点「连通性迫使其为全域」，就能读到拓扑学中的**开闭集判据**。展开「在哪些地方用到」，点「极值点集既开又闭」就能回到原证明的这一步。

## 在线阅读

- **查找与预览**：按 `Ctrl + K`（Mac 用 `⌘ + K`）搜索标题或正文。鼠标悬停或在触屏上长按链接，即可预览定义、定理和公式。顶栏的「浮窗预览」开关可关闭此功能。
- **收藏与续读**：在浮窗里直接收藏定义或定理，在正文页收藏整篇笔记。打开「最近阅读」可回到上次读到的位置。收藏和阅读记录只保存在当前浏览器。
- **看推演方向**：[关系图谱](https://xsoc1.github.io/math-notes/#graph)中，A → B 表示 B 的正文用到了 A。「向外推演」看哪些结论用到了当前笔记，「向内溯源」查当前笔记用到了哪些定义和结论。正文右侧的局部关系图也能切换方向。默认按「无向关联」显示结构化笔记，切到「全部笔记」可纳入讲义。
- **调节深度**：选中 A，把深度调到 2。向外看 A → B → C，向内看 A ← B ← C。每篇笔记只在首次到达的那一层出现。有向模式只画相邻两层间符合方向的箭头；想看同层联系或回链，切回「无向关联」。
- **悬停看通路**：深度为 2 或更大时，把鼠标停在节点或标题上，图中它与中心之间符合当前方向的所有通路会一起高亮，移开即恢复。关闭「浮窗预览」后仍可高亮。
- **对照课程**：选中泛函分析和李代数，打开「跨课对照 → 跨课引用」，以泛函分析为基准，选「向外推演」，就能看到「Cauchy–Schwarz 不等式 → 两个简单根的夹角与面积」。以李代数为基准，选「向内溯源」，可以从夹角与面积查回这条不等式。「同名笔记」按标题配对，例如泛函分析和高等概率论中的「连续映射」。
- **查通路**：点「查通路」，依次选 A、B 两篇笔记。向外查 A → … → B，向内查 A ← … ← B，无向时可沿任一方向走。切换方向会保留两端。通路不重复经过同一节点，按步数从少到多列出，不受「深度」限制。
- **在 iPad 上阅读**：用 Safari 打开[阅读站](https://xsoc1.github.io/math-notes/)，从「共享」中选择「添加到主屏幕」，开启「作为网页 App 打开」。

## 在 Obsidian 中阅读

下载压缩包并解压，或用 Git 克隆本仓库。在 Obsidian 中将根目录作为仓库打开。进入课程文件夹，打开 `.base` 文件即可按类型筛选笔记。

要在本地图谱中只看结构化笔记里的定义与结论，在「筛选条件 → 搜索文件」中输入：

```text
path:"/结构化笔记/" -tag:#navigation [note_type:/^(定义|definition|定理|引理|命题|推论|性质|原理|theorem|lemma|proposition|corollary|property|principle)$/]
```

相关资料：[Obsidian 技能与 Agent 调用指南](Obsidian技能与Agent调用指南.md) · [Codex 侧栏插件调研](AI教学工程/Obsidian_Codex侧栏插件开发调研.md) · [OpenMAIC 课程与教材规划](AI教学工程/OpenMAIC课程与教材规划调研.md)
