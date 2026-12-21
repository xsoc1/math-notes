# AGENTS.md - 数学笔记仓库（math-notes）

## 2026-12-21 · 三图共用选中范围，阅读预览回到链接旁

- 用户反馈知识星图停在高等概率论时理论脉络却在首页，要求去掉「继续查看」。本条取代下条中单独保留其他视图中心的做法。原先的独立目录开关会遮住已选课程，现由共同的笔记、章节或课程选择决定是否显示目录。切换视图保留选择，点「脉络目录」、再点当前「理论脉络」或从脉络图按 Escape 会清除三图的选中对象，目录展开项和滚动位置仍保留。
- 用户要求阅读浮窗就近弹出。正文与对读按链接所在行和各自阅读区的边界定位，空间有限时换边，取消原先的屏幕边缘选位。图谱仍用固定预览栏。README 同步这两种操作。
- Node 24，临时目录 math-map-sync-5c45477 的独立工作树，在 .github/pages 运行 npm ci --offline --ignore-scripts --no-audit --no-fund、node --test stars.test.mjs graph.test.mjs peek.test.mjs preview.test.mjs，41 项通过。旧版回归例能复现返回目录后星图仍选课及浮窗远离链接。发布从提交运行 npm run build，使用临时目录的 check-release.mjs、scope-check.mjs、live.mjs 核对构建、图谱范围和 Pages 线上资源。
- 本地浏览器核对高等概率论 471 篇、第 10 章 12 篇及 Fubini 定理在三图间切换。返回目录后星图和自由图谱均显示全库 1,319 篇。展开的 Fubini 定理行往返仍在同一位置。实查 Fourier 卷积定理正文、对读栏、答疑栏、收藏与取消，日夜布局覆盖 1280、834、390 像素宽度。短触和长按用 DOM 指针事件测试，未测 iPad 真机。Obsidian 未解析链接仍只有 README 的 LICENSE。

## 2026-12-21 · 理论脉络返回目录与侧栏切换

- 用户反馈理论脉络无法退回目录，截图显示顶栏的 AI 答疑、预览开关和栏内的预览、答疑重复。章间关系表会隐藏旧的底部目录按钮。现在课程、章间表、章节和单篇共用左上角「脉络目录」；再次点已选的「理论脉络」也返回目录。保留展开项、浏览位置及「继续查看」入口，不改变其他视图的中心。
- 顶栏只保留一组侧栏按钮。图谱为「预览｜AI 答疑」，阅读为「目录｜AI 答疑」。点另一项切换，再点当前项或 × 收起。阅读浮窗开关独立，普通会话切换后可恢复草稿、材料和当前详情；在同一对象上恢复上次预览的原段。更新 README 和答疑设计说明。
- Node 24，在临时目录 math-rail-nav-71c572d 的独立工作树内执行 .github/pages 下 npm ci --offline --ignore-scripts --no-audit --no-fund，node --test qa.test.mjs、node --test stars.test.mjs reader.test.mjs peek.test.mjs 共 47 项通过。发布从提交构建，核对 Pages 工作流、线上版本、六项资源与离线清单。
- 浏览器检查 320 至 1440 像素宽度及明暗模式。PDE 章间关系表往返仍在 506 像素，390 像素宽度下 Fourier 卷积定理目录项往返仍在同一行；实查快速切换、折叠、换序原段 5 处公式和答疑选材。为浏览器模拟，未测 iPad 真机。Obsidian unresolved 沿用原 README 的 LICENSE 一项。

## 2026-12-21 · 阅读侧栏、共享图谱对象和答疑选材

- 用户先要求方案，指出图谱选材会直接打开笔记，随后采纳统一侧栏、三图共享选中对象、在图谱中为答疑选材的方案。目录、图谱预览、答疑共用右栏，宽屏初始 380 像素，左侧课程目录 280 像素。左右均可调节、收起、复原；保留原答疑栏宽高偏好。较窄的阅读区自动改用课程抽屉。竖屏下栏记忆高度，矮横屏改用左右分栏，避免选材时看不到画布。
- 选课、选章不再自动把首篇笔记或首条引用的终点设为中心。三种图谱沿用当前对象，理论脉络从课程进章间关系表，点章号可核实各条引用，点章名下钻。按实际正文有向笔记对计数。PDE 的 174 篇有 334 条内部引用，其中跨章 145 条；本课引用外课 35 条、外课引用本课 6 条。第 9 章共 6 篇，内部 8 条，跨出章节范围的两个方向分别 8、9 条。
- 答疑栏「从图谱选取」独立于普通浏览。节点、引用原段及依据、通路和课程摘要均由用户选择，按材料编号标记，保留草稿。触控长按与悬停只预览，明确打开原文才离开图谱。选材不调用模型。README 和答疑设计稿已同步操作说明。本条取代原先只可调答疑栏、切到脉络总显示目录和答疑期间屏蔽图谱预览的做法。
- Node 24，临时目录 math-rails-graph-b135850 的独立工作树下 .github/pages 运行 npm ci --offline --ignore-scripts --no-fund --no-audit；node --test qa.test.mjs graph.test.mjs reader.test.mjs stars.test.mjs catalog.test.mjs peek.test.mjs 共 70 项通过。scope-check.mjs 对照 5 门课、69 章和 10 种双课组合的 168 个方向用例。发布从提交运行 npm run build、check-release.mjs，核对 Pages 工作流、线上版本、分包和离线清单。
- 本地 serve.cjs 复用已构建的正文与隔离的 workerd。实查两侧拖动、重开、横竖屏、明暗模式、自由图谱两层溯源、跨图切换和选材。选 Fubini → Fourier 卷积定理时，S1 是被引陈述，S2 是原证明的换序段；模拟发送仅含这两项及原始 TeX，点 S2 原位核对。检查了 1440、1194、1024、844、834 和 390 像素宽的浏览器视口；触屏手势由事件测试覆盖，未测 iPad 真机。Obsidian 全库 unresolved 仍仅原 README 的 LICENSE。

## 2026-12-21 · 个人网关按用量统计，答疑栏可调

- 用户要求自用网关取消月度金额上限、设备长期授权，答疑栏可调大小。原服务使用 xsoc1/math-notes-gateway 的 main 分支。新版用量只累计已返回的 token 费用估算，仍识别旧版限额和有效期。长期授权由保存在本机的设备签名确认；旧设备到期前在「连接与设置」查询用量即可更新。撤销立即失效，短会话仍为十分钟。README、答疑设计与风险说明同步更新。
- 宽屏从左边拖动调宽，窄屏从顶部调高，各自记住尺寸。分隔条支持方向键、双击和 Enter 复原。沿用正文与对读的段落定位；按实际可用宽度重排课程、对读和图谱工具栏。原先收窄到 492 像素时自由图谱控件占 579 像素，修订后全部在 492 像素内，可以切到向内溯源并增加深度。
- 在临时目录 math-qa-personal-83dddd7 的独立工作树以 Node 24 执行 .github/pages 下 npm ci --offline --ignore-scripts --no-audit --no-fund，node --test qa.test.mjs reader.test.mjs graph.test.mjs。分隔条测试纠正 440 像素取整预期后，答疑 13 项通过，阅读器与图谱 33 项通过。发布从提交执行 npm run build、check-release.mjs，再核对 Pages 版本与网关实际用量界面。
- serve.cjs 在本机隔离 workerd 和样例上游，实查设备配对、返回用量、持久化及断开。Chromium 在 1194×834 下拖宽至 522 像素、834×1194 下拖高至 690 像素，Fourier 卷积定理换序段落仍在第 137 像素；另查 390 和 1440 宽度、明暗模式、公式、对读切换和草稿。浏览器为指针和视口模拟，触摸取消由事件用例覆盖，未用 iPad 真机。Obsidian unresolved 仅原 README 的 LICENSE。

## 2026-12-21 · 上线按需答疑与理论脉络目录

- 首发 5944822 已通过 Pages 构建和部署。正式站核对 1,714 篇、答疑与图谱资源、默认目录切换、原文材料和本地核验。复查首次按「试 1/2」时发现示例按钮可能早于动态核验模块可用，改为记住点击、待载入即核对；输入变化则取消旧的核验。补充在模块返回前点击的回归测试。
- 联调复查：单纯打开侧栏不产生空会话；在第二轮回答完成时，前一条已排好公式的证明仍停在读者选择的第 2 步。点击回答公式可在选定材料中核对记号，原式及上下文均在本机排版。站点 81 项测试通过，整库构建的 15,046 处锚点引用均有目标。
- 用户要求把预留的答疑模块接入阅读站，明确同意新建公开仓库 xsoc1/math-notes-gateway 作为一键部署模板。网站和模板由本轮发布；读者本人部署到自己的 Cloudflare 账户、填 Secret 和配对。仅接 DeepSeek 官方、自付费，不使用站主公共额度。此项取代上一条的接口预留阶段。
- [个人网关模板](https://github.com/xsoc1/math-notes-gateway) 以 main 的 3f18898 发布，已设为模板。SQLite Durable Object 校验来源与设备签名，执行一次配对、短会话、撤销、请求去重、并发与月额度管理。网关根目录 npm test 通过 5 项，npm run check 完成 Wrangler 干构建；Cloudflare 部署链接指向正确的模板地址，真实部署与首次计费未代办。
- 阅读站复用当前阅读位置，按需加载答疑栏、受限回答排版与本地核验。选区、公式、两栏对读、图谱引用和路径均能作为待确认材料。按版本提供原始 TeX；会话与回答收藏保存在本机，单独开无痕会话可不写历史。主动从新选区发问不带入已关闭会话的材料，发送后冻结来源。README、设计稿、风险说明与接口文档按实际操作更新。
- 用户另要求理论脉络有默认目录，避免一打开就选中控制收敛定理并改变另两张图。取消两处自动取首项的逻辑，选项卡先显示按课程、章、篇的目录；星图「查看脉络」仍直达指定笔记。按真实数据检查 5 门课、69 个章节分组、1,319 篇；知识星图、理论脉络与自由图谱之间空选切换不产生中心。目录中选择第 10 章 Fubini 定理可回查 Fourier 卷积定理中的使用处。
- 在临时目录 math-qa-e056588 的隔离工作树以 Node 24 执行 .github/pages 下 npm ci --ignore-scripts、node --test *.test.mjs、npm run build；check-release.mjs 对照结构化笔记 1,313 份原式映射、23,859 个公式位置，检查从 Fourier 到 Fubini、Tonelli 的候选及离线清单。仓库下的 node_modules 安装后文件消失，隔离工作树可保留依赖。未触及学习进度与课程原文。
- 临时目录的 serve.cjs 使用本地 workerd 和隔离的协议样例，不转发到实际付费接口。浏览器核对首次绑定前的风险确认、临时签名、两个模型选项、分段响应、原式、材料修订前的快照、追问、停止、拒绝恢复、会话和设备清除。并查选区、对读、三步通路、明暗配色及 1194×834、834×1194 触屏模拟，未测 iPad 真机。正式站核对 Pages、线上目录、按需资源和公开入口。

## 2026-12-20 · 阅读站重构（三）：分片检索、独立缓存与只读接口

- 全文按课程和正文体积分组。输入搜索词后，先显示标题与别名，再按相邻汉字或连续拉丁字母筛出候选组；多个词可分别命中标题、别名、正文，取各词候选的并集。最后仍用原文逐条匹配和排序。高频词在初测中「空间」要取 66 个文件，反而略慢；改为相邻四组都缺时合取，降为 24 个索引请求。完整 search.json 与逐行索引继续服务旧页面、离线下载和增量更新；正文、预览、检索片段及五个脚本各自按内容复用。网络失败时复查完整索引，取消和换版不覆盖新结果。
- 当时预留 [reading_context 只读接口](https://github.com/xsoc1/math-notes/blob/main/.github/pages/reading-context.md)，由后续工具显式传入正文或对读选区，或提供图谱中的笔记链接。返回路径、内容版本、锚点与公式位置；没有原始 TeX 时不从显示字形反推。该轮重构没有接入模型、账户或网关。
- 在 .github/pages 使用 Node 24，npm ci --ignore-scripts --offline --no-audit --no-fund、node --test *.test.mjs（71 项通过）。临时目录 math-speed-6d54ae9 的 search-check.mjs 校验 1,714 篇、67 组索引的 382,750 项分组关系，54 组中英文、符号、别名与多词查询和全量检索的结果、排序、摘要一致，重复查询复用已读数据。另查预览中收藏 Baire 定理、按别名打开共鸣定理和按目录翻篇。触屏长按、两指与松手使用指针处理函数测试，浏览器检查为触屏尺寸模拟，非 iPad 真机。
- 对照方法：同一批笔记，旧版为 6d54ae9 的 dist，新版用 node "$T/shell.mjs" 从同批构建数据重建入口及索引。令 $T="$env:TEMP/math-speed-6d54ae9"，在 .github/pages 下用 node "$T/shared.cjs" 提供本机 HTTP、gzip、禁用缓存、每个请求固定等待 110 ms、总带宽共享 10 Mbit/s。内置 Chromium 1194×834、二倍像素比，触屏模拟。每种入口交替先开旧版和新版，五轮取中位数，meter.js 观察页面，node "$T/summary.cjs" 汇总。
- 毫秒：总览课程链接可见 965 → 354，星图画布和图例就绪 1477 → 709；目标段落首个可见公式与字体就绪：Fourier 卷积定理 1506 → 787，李代数第二讲 1600 → 658，整合讲义开头 2849 → 914，直达 §20.5 为 3747 → 1004。输入至完整检索结果：「开映射定理」18 篇 2640 → 999，索引压缩传输 2,647,722 → 433,513 字节；「空间」1,144 篇 2703 → 2671，须读几乎全部索引，提升不明显。以上不是公网耗时。发布前从最终提交 npm run build，核对离线升级、通路、课程目录和构建资源；发布按 Pages 工作流和正式站版本确认。

## 2026-12-20 · 阅读站重构（二）：先排读者所在小节

- 长讲义在浏览器内按标题和段落分组，保留所有文字、原始小节、定理框与原来的段落序号。离屏组复用已测高度，目录二分定位先比较外层，避免读取远处标题时把整篇重新排一遍。公式观察从每个占位改为观察各组，跳转、回退、展开折叠区优先处理所指组。主栏与对读栏分别保存阅读位置。
- Node 24 在 .github/pages 下运行 node --test --test-reporter=dot reader.test.mjs，临时目录 math-speed-6d54ae9 中的 sections-check.mjs 对照 184 篇含分批公式的笔记。55 篇分组，核对 16,102 个原始段落块、53,474 处公式、4,017 个标题与块定位、698 个收藏位置。内置 Chromium 模拟触屏，在李代数整合讲义第 20.5 节跳到相反根的括号公式再返回，链接纵坐标仍为 464 像素，切换横竖屏后也为 464 像素。核对末尾「相关课程记录」、对读 Fourier 卷积定理和第二讲 2.4 节的目录公式与矩阵。

## 2026-12-20 · 阅读站重构（一）：首页与按需加载

- 用户已采纳三轮重构，要求保留现有功能、兼顾 iPad，比较前后速度，验证后上线。AI 仅预留接口，暂不接入。以下取代上一条待决定的实施状态。以 6d54ae9 发布的 1,714 篇笔记为对照，原 dist 独立保留在临时目录 math-speed-6d54ae9/old。
- 首页和已打开页面更新课程共用 catalog-view.js。构建时预排课程入口与可见侧栏；深链接只查所在文件夹的正文版本和首批字体提示，目录与正文仍按版本核实。正文小图独立于全图。esbuild 在构建端按用途生成固定入口，首页一次只需阅读脚本，图谱、检索、离线管理分别在使用时取用。图谱索引和换版检查并行，使用前核对版本。
- .github/pages 下用 Node 24、node --test --test-reporter=dot reader.test.mjs 检查切版时图谱不会套用旧编号。临时目录的 shell.mjs 对原发布数据生成试验版页面、serve.cjs 提供新旧两站。内置浏览器以 1194×834、二倍像素比模拟触屏，确认首页的 11 门课、目录、短篇公式、图谱、搜索和离线选择。试验中直达 Fourier 卷积定理时正文请求在 352 ms 启动，早于目录的 480 ms。深链接仍受整篇讲义的布局与公式占位影响，留给第二轮。最终以完整构建和交替实测为准。

## 2026-12-20 · 阅读站 AI 答疑插件设计与加载评估

- 用户要求先保存小范围使用的答疑方案，强调「方案别忘了ai辅助插件设计本身」，并询问阅读站加载慢是否需要重构。已确定每位读者用自己的 DeepSeek Key、自行付费，模型仅接 DeepSeek 官方。[插件设计稿](AI教学工程/数学笔记阅读站%20AI%20答疑插件设计方案.md)从 Fourier 卷积定理的一步换序入手，参考 Obsidian Codex Sidebar 3.8.0，约定选区及公式追问、原段回查、条件核对、跨课通路、对读、草稿与本地核验。README「相关资料」提供入口。[首次启用风险说明](AI教学工程/数学笔记阅读站%20AI%20答疑风险说明.md)独立保存。每人一份 Cloudflare Worker、一次部署后按设备授权是建议，非已部署服务；本轮只交付方案与评估。
- 评估基线 c16dcfa。内置 Chromium 打开正式站与同一版本的本地 dist，使用 Network.setCacheDisabled、Page.lifecycleEvent、Network.loadingFinished 和 Performance.getMetrics。首页各刷新三次，正式站首次内容绘制 1431、1227、831 ms，本地 127、136、114 ms；DOMContentLoaded 中位数分别为 1551、157 ms。允许复用连接，非 iPad 真机。正式站首页会取 16 个脚本及约 183 KB 的压缩目录，不取全文和全图数据。app.js 为正文小图静态引入 graph.js，继而取 routes.js 等；start() 等目录与课程编排后才发正文请求。直达《Fourier 卷积定理》一次，约 3.4 KB 的正文到 1203 ms 才开始请求。
- 正式站第一次打开搜索，标题可先查，全文索引约 2.67 MB，含版本确认约 3.39 s 收齐。进入图谱另取 9 个脚本，分三批约 1.1 s。本地以 python -m http.server 53788 --bind 127.0.0.1 --directory dist 直开两篇：短文与李代数整合讲义的 LayoutDuration 分别约 0.032、1.123 s，后者正文初始约 1.21 万个后代元素，含 7048 处待排公式。上述单次计时用于区分网络等待与长文布局开销。
- 建议接入答疑前先重构加载路径：预生成首页内容，按路径尽早请求正文，独立加载图谱、离线管理和答疑，按模块内容更新缓存；长讲义优先挂载目标小节，全文检索分批取索引并保持全库检索语义。继续保留版本和锚点核对、返回位置、公式、对读与离线更新。是否实施由用户决定。
- Obsidian CLI 阅读视图点验 README、设计稿及风险说明间的 5 处新链接，换序示例 13 处公式（含 2 个独立公式）无渲染错误。obsidian vault=数学 unresolved verbose 仅原有 README → LICENSE。站点按 .github/pages 下 node --check app.js、node --check graph.js、npm run build 从提交构建，再查两篇的分类、例子的 5 处原文落点、公式、Pages 工作流与线上版本。

## 2026-12-20 · 固定图谱预览，沿引用显示星流

- 用户指出上一版预览随鼠标跳动、星团含义不明，多数点没有预览，动效卡顿。要求参照哥德巴赫研究地图固定侧栏，换点只换内容，保留公式和收藏。原全图 1,319 篇中，100% 缩放只有 163 个跨课端点注册了单篇命中，另外 1,156 篇要放大后才响应。现按每个可见点的坐标命中，星点中心优先于邻近标签扩大的触控区。
- 此条取代下文按章分圆团、图谱浮窗选边和星图只提示一次的做法。全图以课程为星臂，外侧按阅读顺序展开，以实际引用安排邻接和课程交界。悬停时另画当前笔记的依据和使用处，保留筛选范围。光点沿真实的被引笔记 → 引用处曲线运动，不代替连线计数。浏览器只移动独立的光点层；拖动、缩放、隐藏页面、减少动态效果及「暂停星流」均能停用流动。暂停选择在本机保存。
- 三种图谱与跨课、通路列表使用同一预览栏。宽屏固定在右侧，窄屏固定在下方。沿线移动或进入空白处仍能读上一项，等正文、公式和收藏目标齐备再一起替换。点「本篇引用」「引用本篇」查看关联笔记及引用原段。顶栏开关可收回栏位。阅读正文、搜索和收藏夹仍用浮窗。README 按这些操作更新。
- 在 `.github/pages` 用 Node 24 运行 `node --check`、`node --test *.test.mjs`（64 项通过）及 `npm run build`。临时目录 `math-river-2b7fa85` 中的 `sky-audit.cjs` 用实际索引和原生命中函数检查五种画幅、各 399 个视图；全图 1,319 个星点的全部入边、出边与 3,404 条正文引用相符。用 `check-site.cjs` 核对引用原段和离线模块；按 main 的 Pages 工作流及 `verify-live.cjs` 核对线上版本。
- 浏览器实测同一栏依次显示 Fubini 定理、Fourier 卷积定理及引用原段。Chrome 触控模拟检查收藏与取消、关闭保留高亮、空白轻点保留中心、平移及双指放大到 150%。本地 `serve.py` 的 /check/ 配合 `meter.js` 在 1194×834、2 倍像素比抽查星流，120 帧内主画布未重绘。后续计时中浏览器也曾出现约 1 秒的调度停顿，停用星流及不含图谱的首页同样出现；不据此推算设备帧率。未测 iPad 真机。

## 2026-12-20 · 李代数作业 1—10 续用分题标注

- 用户要求沿用作业 11—14 的问题与折叠答案样式，补齐空白，保留已有解法。十篇共 23 个问题标注、24 个默认折叠的答案标注。作业 1、2 和作业 3 课堂题保留 7 份原证明，只变更标注、内部小标题样式和长式断行。新增 17 份答案，包括作业 3 的 3 道非板书补充练习和作业 10 推理 2.2 的星号逆向。这一请求取代此前十份作业的留白安排。课记、附录 D.9 和三篇索引同步。课程 Base 按讲次列出 14 份作业，原四至十讲视图增状态栏。
- 作业 5 用理想内的逐项投影取权分量，作业 6 在八个基矩阵外验证与对角子代数交零的理想必为零，并保留负部括号的负号。作业 7 分开核验回路、中心、导子三项，作业 8 从循环差写中心。作业 9 构造严格正向量判型，作业 10 对照万哲先教材扫描第 37、39 页，逆向用最小坐标比和连通性证明完整分类条件。作业 2 第 3 题的实、复数域辨析仍按原稿，板书底域待确认。
- 库根令 $q="$env:TEMP/lie-hw-01-10-896668d"。py -3.10 "$q/check.py" 以 896668d 比对题面和原解，SymPy 核验三阶矩阵模型、回路基三元组与次数样例、链形与环形矩阵至 17 阶及对称化因子。math-writing 的 lint_math.py 检查十篇。Obsidian CLI 用 vault=数学 base:query 查询课程作业，eval 加载 verify.cjs、native.cjs 核对相关出入链 186 处、MathJax 4.1.3 公式 768 处，阅读视图点验 12 处新增答案互引，抽看八个基矩阵。全库 unresolved 沿用原 README 的 LICENSE 一项。站点另有并行修改，以本次提交的 .github/pages 独立执行 npm run build、node "$q/site.cjs" 检查标注与跳转，发布按 Pages 工作流、线上索引及 live 入口核对。

## 2026-12-20 · 李代数作业 11—14 的解答与标注

- 用户要求把四份作业的答案填回原处，并用 math-writing 与 obsidian-markdown 区分问题和答案。本次取代这四份作业原有的留白安排。原题与手写要求保留，6 道原题用 question 标注，21 份分型或分问解答用 success 标注，默认折叠。解答互引直接指向对应标注，相关课记和作业索引同步，课程 Base 第十一至十四讲视图显示状态。
- 对照万哲先《Kac-Moody 代数导引》扫描本 PDF 第 53–55 页的表 Fin、Aff 1、Aff 3。作业 11 重绘 Aff 1 十图，圆内编号、圆外标数；由两个标数同为 1 确定仿射 A₁ 的双向箭头。作业 12 区分左右核；作业 13 由左核写中心，仿射 C₂ 补入 d，使 α₀(d)=1、其余简单根在 d 上为零，所得四阶 Gram 行列式为 −1/4。作业 14 沿用第十二讲二阶编号，有限 G₂ 与表 Fin 交换编号。根平行四边形面积依次为 2、√3；一次配对按第十四讲的归一化。
- 在库根设 $q="$env:TEMP/lie-hw-11-14-2b7fa85"，运行 py -3.10 "$q/check.py" 对照 2b7fa85 的原题，用 SymPy 复算定阶矩阵与图中标数、四族共 53 个阶数实例、左右核、配对与面积。math-writing 的 lint_math.py 检查四篇无报告。Obsidian CLI 以 vault=数学 查询四个 Base 视图，eval 加载 verify.cjs 核对 74 处出入链和嵌入及 279 处公式，MathJax 4.1.3 无报错。全库 unresolved 仍只有原根 README 的 LICENSE。阅读站从提交在 .github/pages 运行 npm run build，发布按 main 的 Pages 工作流和线上版本核对。

## 2026-12-20 · MATLAB 专项：先讲参数规则，再设计函数

- 用户指出triu 和 tril 的第二个参数应在首次教学讲清。F02 先用列号减行号定义边界、默认值及保留方向，再比较三角区域；F03 从调用表讲实参、可选输出、函数句柄与程序分支。来源仓库独立记录学习反馈。
- 从课程根执行 py -3.10 -X utf8 工具/sync_obsidian.py --date 2026-12-20。Obsidian 课程表 47 篇（42 常规、5 专项及速查）；两篇 21 处公式经 MathJax 4.1.3 解析，MATLAB 库内链接无缺失。全库 unresolved 唯一项是既有根 README 指向 LICENSE。按 .github/pages 下 npm run build、Pages 与线上索引核对。

## 2026-12-20 · 图谱过渡、日览和预览避让

- 用户指出新图谱切换生硬、日览效果差，要求再参照[哥德巴赫研究地图](https://www.goldbach.tech/?lang=zh#roadmap)，解决浮窗挡住鼠标行进路线的问题。实看参考站日夜全图、选区和悬停。日览改为暖纸底、墨绿控件和分色细线；全图中同章笔记围绕章中心排列，跨课端点保留引用关系算出的位置。课程标题放在外沿。此处取代此前日间全图的晴蓝配色，夜间仍使用原有深色系。
- 原版从全图选课只重绘终点后提亮画布。现在 `star-drawing.js` 计算位置和标签，`star-motion.js` 按笔记与有向引用配对，`star-paint.js` 画出各帧；连续选择从当前帧改向，手势优先，密集移动用轻量位图，停稳后恢复设备清晰度。选中引用时只顺着被引笔记到引用处提示一次。理论脉络换中心时追踪原卡片，自由图谱缩放、分层展开和切换视图沿用同一节奏。遵从系统减少动态效果。
- 停稳预览在正文和图谱中按来向及可用边距选位。沿 Fubini 定理 → Fourier 卷积定理试用时发现只避开起点仍会盖住终点，现将连线两端标题、所指正文行也纳入避让。保留长按、浮窗收藏与从预览打开原段。README 更新读法。
- 在 `.github/pages` 使用 Node 24 检查脚本，`node --test *.test.mjs` 共 60 项通过；`npm run build` 后以临时目录 `math-graph-motion-78ecda5` 的 `check-site.cjs` 核对目录、原段、布局及离线资源。发布沿用 main 的 Pages 工作流，用同目录 `verify-live.cjs` 核对正式站版本、样式及模块。
- 本机浏览器用 1194×834、834×1194 和手机宽度检查日夜布局、切换、正文和跨课预览。用临时 `serve.py` 的 /check/ 和 `meter.js` 记录真实绘制：1194×834、2 倍像素比，全图到拓扑学从首轮 395 ms 内 6 次绘制改善为 397 ms 内 22 次，停稳后画布恢复 2788×1678。减少动效时选课只画 1 次。零平均不等式到 Tonelli 定理的两步溯源跨视图保留。Chrome 触屏模拟检查长按定理 05.10、4 处公式、收藏与取消、拖动及缩至 75% 和放大至 150%。以上为浏览器模拟，未测 iPad 真机。

## 2026-12-20 · 阅读站采用知识交界星图

- 用户选定新版，要求知识星图为关系图谱默认入口，保留理论脉络、自由图谱及原功能，所有课程由实际引用自动生成联系，兼顾 iPad，测试后上线。此决定取代下两条的待选状态。网站首页仍为仓库总览，`#graph` 打开星图，`#graph?course=数学物理方程` 等链接可直接选课；从笔记原有的局部图展开仍进入自由图谱。
- `.github/pages/star-layout.mjs` 在构建时按目录、章节和正文引用计算星位，随已有图谱索引发布。课程和分册来自顺读目录，分册不增加课程数。`star-model.js` 由正文出链生成被引笔记 → 引用处的箭头，排除回链框。交汇例取多门课的直接引用及经本课一个中间条目引入的外课分支。两种新视图复用阅读站的原段、公式预览、收藏与离线资源。自由图谱保留方向、深度、跨课对照及查通路。
- 在 `.github/pages` 运行 Node 24 的 `node --test *.test.mjs`（57 项通过）、`npm run build`。另用临时目录 `math-constellations-741cef2` 的 `editions.cjs` 生成纯讲义、两课、四课及删除引用的版本；打开的图谱随目录更新识别基本群的四课交汇。把简单路引用移到回链框后，代数拓扑对图论的引用从 2 条减为 1 条。试用发现切换视图时原通路查询会被重置，改为区分切换视图与重新选点。发布前复核版本切换、通路状态、触控和离线重开；发布以 Pages 部署与线上版本核对为准。

## 2026-12-20 · 以 PDE 为中心比较两版知识星图（预览，待选择）

- 用户指出拓扑、测度、泛函分析和 PDE 不宜各自封在圆内，要求保留课程归属，用真实数据比较交界星图与上版，试日夜模式和 iPad 操作，暂不上线。新版用颜色区分课程，由章节和实际引用共同确定位置。选择课程后保留给它提供工具的其他笔记；可按来源展开，沿连线查看引用原段，或切换至「引用本课」看相反方向。上版保留独立星团与原章内布局。
- 同取 1513805 的 1,319 篇结构化笔记。PDE 的 24 篇笔记对外引用 35 条，涉及 27 篇外课笔记：测度论基础 13 条、泛函分析 17 条、拓扑学 3 条、李代数 2 条。反向 6 条另列，包含高概下册使用 Gauss 热核的 1 条。原来的「14」混合了这两个方向和两册内容。以零平均 Poincaré–Wirtinger 不等式为例，实查 5 个直接引用及经磨光核的逼近定理再查到的 3 个测度论工具，按光滑逼近、局部估计、拼到全域展示。
- 复用下条的对照目录，库根运行 `node "$q/weave.cjs"`、`node "$q/weave-check.cjs"`。核对两版共用的笔记、公式与引用原段，所有课程和章节按两个方向均可覆盖 126 条跨课引用。点验两版明暗切换、按学科筛选和四课交汇。Chrome 触屏模拟 1194×834、834×1194、2 倍像素比，检查拖动、双指缩放、长按后加第二指、预览与收藏，另查 320 像素分栏。分组切换改为只显示一层文字，以免旧标题在过渡时叠到新标题上。未测 iPad 真机，正式站沿用原版。

## 2026-12-20 · 三种图谱的交互对照（仅本地预览）

- 用户参考 Goldbach 路线图，要求用真实数据比较知识星图、理论脉络和自由图谱，试日夜配色与 iPad 手势，先不上线。对照稿在会话内独立运行，切换视图保留当前笔记。星图由课程进入章和笔记；脉络按「本篇引用 → 当前笔记 → 引用本篇」排布，可查引用原段并高亮原文链接文字。互引单列标识，例如 Baire 纲定理与开映射定理。这里记录正文引用方向，不把提及应用的句子当成证明依赖。
- 使用 1513805 构建的 library.json、graph.json、reading_list 及笔记正文。5 门课、69 章、1,319 篇结构化笔记，3,404 条有向引用（其中 126 条跨课），合并反向重复后 3,353 条无向关联。复核时将 `$q` 设为本次对照稿旁的 `atlas-work` 目录，从库根执行 `node "$q/extract.cjs"`、`node "$q/pack.cjs"`、`node "$q/audit.cjs"`，核对每篇陈述、每条引用、各级定位及方向。抽查《调和函数的内部强极值原理》引用连通空间的开闭集判据的原段。自由图谱中 Baire 纲定理向内三层到开球与邻域仍为四条通路，点亮 8 个节点和 10 条边。
- Chrome 以 1194×834 和 834×1194、2 倍像素比模拟触屏，检查拖动、双指缩放、长按预览与收藏、关闭浮窗留高亮、空白处清除高亮。未用 iPad 真机。正式阅读站沿用现有视图，待用户选择后再决定是否接入。

## 2026-12-19 · 新课程自动归类与已打开页面的目录更新

- 发布前对照旧站收藏索引，发现按文件名把含数学正文的总览标成纯导航会使「泛函分析学习总览 → 前两章 · 定义与定理」失去收藏定位。已分开课程正文筛选和显式 navigation 标记：前者决定两栏成员，后者保留搜索与收藏的原有语义。新增兼有正文的总览和纯导航对照用例。

- 用户要求新增课程和笔记随 GitHub 同步自动进入站点课程目录、关系图谱和离线下载列表。构建时由 `.github/pages/catalog.mjs` 识别课程目录、类型属性、标签与陈述框，reading.js 按章和顺读顺序排出实际存在的两类入口。可选的课程介绍和旧课次编号不再决定是否收录。新课无需修改站点清单。网站保留旧稿中未标明具体类型的独立结构化条目，用中性色显示；新稿仍明确写 note_type。仅导航、作业、测验、习题和原件留在配套资料，MATLAB 期末专项与常规课次分列。
- 本条取代手动「刷新目录」及仅把新增笔记追加到检索列表的做法。页面回到前台、联网、打开目录、图谱、搜索或离线列表时检查发布版本；换版后同时采用新目录、检索和图谱编号。用笔记路径保留中心、课程筛选与通路端点，未改的阅读正文保持原 DOM 和位置。下载列表自动更新，实际新增下载仍由读者选择；已选整栏按「更新全部」只补新增及变化的部分。
- 用户另提出把 math-writing 做成按需加载的基础设施。技能仓库与用户级安装已按共用语言、研究稿、结构化笔记与阅读站分别分流；具体记录由技能仓库维护。
- 在 `.github/pages` 运行 node --check 检查改动模块、node --test *.test.mjs（51 项）和 npm run build。库根沿用下文 Node 和 Playwright 环境，令 $q="$env:TEMP/math-catalog-8e74aaa"。用 node "$q/compare.cjs" 对照 8e74aaa 的 11 门课、16 个入口、1,319 篇结构化笔记和 172 篇讲义，原成员、前后篇、章节顺序和两张图谱布局一致；Obsidian unresolved total 为 0。
- node "$q/editions.cjs" 在独立临时仓库构建三版，node "$q/check.cjs" fixture chrome catalog mouse、fixture webkit catalog dark-port、fixture chrome catalog graph、fixture webkit catalog read-port 和 fixture chrome discover-courses 检验从一门到五门、单类和双类课程、嵌套同名识别、增章与改类、触屏、保存与断网重开。已下载整栏仅请求新增的一篇；中心、深度及「图的定义—简单路—基本群」通路保持，阅读区仍为 1,222 像素。Chrome 触屏模拟和 Windows WebKit 26.5，非 iPad 真机。发布按 main 的 Pages 工作流与线上版本核验。

## 2026-12-19 · 新笔记发布后的预览与无向高亮

- 用户提供「紧化与紧化的等价」和「第 5 章　乘积紧性」预览失败截图，要求无向关联不再一次点亮所有通路，指出新增处理不佳并询问 GitHub 同步能否自动收录。确认推送 main 触发 Pages，483282e 的线上目录已收录 MATLAB F02；期末专项与 26 篇常规讲义分列。用保存了 945c914 的隔离浏览器离线启动再连正式站，复现旧地址 321、313 分别返回「紧 Hausdorff 值映射的延拓」「嵌入诱导的紧化」。新增一篇导致 1,686 篇旧笔记换号，原版本检查阻止显示错误正文，但浮窗无内容。
- 阅读站正文与长讲义预览改用内容版本作地址，旧数字入口保留。正文确有变化时按库内路径重定位并核对版本，离线保存仍按原版本验收。已打开的图保留本页编号；迟到的图谱、正文搜索和收藏索引按路径对齐。页面回到前台、恢复联网或打开搜索时检查发布版本。新增笔记可直接搜索、预览、收藏和打开；点「刷新目录」切换整个版本并保留搜索词。README 已补充读法。
- 无向关联在已显示的边上按广度优先顺序保留一条最短路径，取代旧的无向全部通路高亮。向内、向外仍保留所有合向分支，两点查通路仍逐页列出简单通路。实测截图中的 49 节点、153 条线仍在，悬停章导读从点亮 148 条改为 1 条，第二层点亮 2 条。Chrome 触屏模拟和 Windows WebKit 26.5 核对关闭浮窗、轻点空白、拖动与双指缩放；有向 Baire 例仍亮 8 点、10 边。未测 iPad 真机。
- 在 .github/pages 下用 Node 24 执行 node --test *.test.mjs、npm run build。库根沿用下方 Playwright 环境，令 $q="$env:TEMP/math-preview-483282e"。用 node "$q/old-tab.cjs" 复现旧版；以同一候选阅读器构建 945c914 和 483282e 两份笔记，node "$q/addresses.cjs" 对照：1,708 篇未改正文及 5,039 个长文预览文件的地址和内容一致。node "$q/check.cjs" swap chrome compact mouse、swap webkit compact late-touch-dark 在浏览中切换发布版，additions direct-port、new-link 核对旧页搜索和跳转 F02，packet source-touch 验证定义 11.2 的 36 处公式。fixture chrome delta、fixture webkit failure 核对增量、失败恢复，cache disconnect 检查关闭服务器后重新访问。上线以 Pages 工作流、正式站版本与 live 复查为准。

## 2026-12-19 · MATLAB 期末专项 F02

- 按已采纳的高速支线增加逻辑索引、隐式扩展与三角分区讲义，课程 README 和数学库入口可达。讲义示范用每列不同上限区分取值、位置、计数与赋值。公开副本只收讲义，个人作答和复测记录留在课程仓库。
- 课程根运行 py -3.10 -X utf8 工具/sync_obsidian.py --date 2026-12-19；复核公式与代码块，Obsidian CLI 的课程笔记表 46 篇（42 常规、4 备考），unresolved total 为 0，MathJax 4.1.3 解析本篇 13 处公式无误。站点按 .github/pages 下 npm run build、Pages 与线上 library.json 核对。

## 2026-12-19 · 按课程下载和增量更新

- 用户要求离线阅读可分课程勾选结构化笔记和讲义，后续只补变化，适配 iPad，测试后上线。首页、侧栏和最近阅读共用「离线阅读」，从课程目录点「离线下载」预选当前栏。按 reading_list 分为 11 门课、16 栏，排除导航、作业和习题；保留单篇保存。可暂停续传，按课查找和移除。「更新全部」补入整栏新增篇目并更新已保存单篇；主动移除单篇后不再自动补齐该栏，重新勾选可恢复。README 写入使用方法。
- 按仓库路径和渲染内容判定变动，版本纳入直接嵌入的正文、公式分块和插图。仅在整个小包都需要时合并请求，仍逐篇写入，依赖备齐才替换旧副本。公共索引按内容复用，全文检索按变化的行重组。旧版无内容版本的单篇仍可读，首次更新时换用新格式。WebKit 逐篇读缓存头较慢，保存可从缓存头重建的目录；本机 474 篇再次开列表从约 2.1 秒缩短到约 0.3 秒。
- .github/pages 下 node --check 检查改动模块，node --test *.test.mjs 通过 40 项，npm run build。库根沿用下方 Node、Playwright 和 WebKit 环境，令 $q="$env:TEMP/math-bulk-191ab8e"。用 node "$q/check.cjs" dist chrome bulk all 和 dist webkit bulk all 全选 1,319 篇结构化笔记、172 篇讲义，断网打开含 7,104 处公式的李代数整合讲义并查看末批公式。bulk-restart 同时关闭浏览器和测试服务器，重启后核对李代数 177 篇、第二讲公式和收藏。interrupt reopen 复查暂停后不重复取已存篇目、模拟配额不足及重建目录；asset recovery 查嵌入、图和失败恢复。inventory2 对照 106,849 处公式及 2,585 个收藏位置。Obsidian unresolved total 为 0。
- 用 node "$q/fixture.cjs" 独立构建三次小型测试发布，同一入口 fixture chrome delta、fixture webkit delta 和 failure 实查请求。插入一篇导致后续编号变化，另改正文、讲义一处公式和同名插图：仅取新增或受影响的 5 篇（含嵌入该正文的导读）、1 个公式分块、1 张图和 3 行检索数据；再只改发布号，未重取正文、公式和检索行。索引或公式请求失败时可恢复，单独丢失的公式分块可单独补齐。layout-bulk 检查横竖屏、窄分栏和明暗主题。Chrome 模拟触屏及 Windows WebKit 26.5，非 iPad 真机。发布以 main 的 Pages 工作流、线上索引和 live 检查为准。

## 2026-12-19 · 离线副本随发布版本更新

- 正式站从 facd0e9 更新到 83447f0 时，先保存李代数第二讲并收藏，从带查询参数的新入口更新副本，断网再从原入口打开，Chrome 仍加载旧版阅读界面。按线上 max-age=600 复现：离线存储已是新版，但浏览器仍报告在线，普通 HTTP 缓存直接返回了旧入口。sw.js 仅在导航到站点入口时向服务器核对版本，断网或请求失败则使用已保存的阅读界面。笔记、分批公式和站内跳转不增加这次请求。
- 在 .github/pages 执行 node --check sw.js、node --test *.test.mjs。冷启动用例加入旧 HTTP 缓存、新离线副本和联网更新三种情况，原逻辑失败，修改后 33 项通过。在下方测试环境用 node "$q/check.cjs" patched chrome upgrade e2e1001 和 patched webkit upgrade e2e1001 模拟两次发布。关闭本地服务器后从原入口开新标签，两者均使用更新后的索引，收藏与第二讲 518 处公式保留。正式发布核对 main 的 Pages 工作流、未加参数的首页及线上索引版本。

## 2026-12-19 · 对读时等待公式，保留正文落点

- 阅读站优化的首个发布版 facd0e9 已用 Pages、线上索引和 Chrome 实测。正式站的跨课连线、对读、离线通路与含公式的收藏均可用。离线导入全套 139 个含公式标题，186 处公式均排好。Chrome 和 Windows WebKit 用独立临时测试配置保存本地构建的李代数第二讲，完全关闭浏览器与本地服务器后再启动，均可读到末批公式、目录和收藏。
- 线上第一次从李代数第二讲目录跳到 2.4 节并打开对照笔记时，左栏短暂显示 TeX 源码。再次请求公式批次均返回 200，未确定第一次请求的失败原因。在本机让两批公式返回 503 并延迟提供 MathJax，复现原版等待时有 24 处源码可见。改为保持占位直到备用排版结束，若两种方式都失败则保留原式并提示；两栏独立保持阅读位置，操作另一栏不解除当前段落定位。异步排版会改变上文高度，核对读者眼前的标题位置，并在排版完成后另查滚动值。
- 复用下方临时目录与 Node 环境，在 .github/pages 检查 node --check app.js、npm run build。库根运行 node "$q/check.cjs" dev chrome late error-server 和 dev webkit late error-server（在本地 HTTP 服务控制失败，避开 WebKit 请求拦截对 MathJax Worker 的影响）；两者等待期间均无裸露源码，矩阵和行内公式恢复排版，目录跳转正常，关闭对读后 2.4 节标题偏移均小于 2 CSS 像素。另用 reading2 834 核对正常请求、两栏目录与检索。发布仍按 main 的 Pages 工作流、线上索引及 live 检查。

## 2026-12-19 · 从检索、读证明到回查使用处

- 用户在试看日间细线与评估站点后采纳分三组优化的方案。平板竖屏和手机可从笔记顶栏打开含公式的本页目录。全文索引取自渲染后的陈述、正文和回链框，检索优先匹配标题和别名。搜索与图谱共用别名，如「一致有界原理」找到《共鸣定理》。并排阅读可从预览直达指定段落，或从本篇就近引用与搜索选文；两栏各有目录和滚动位置，窄屏改为上下对读。
- 日间采用晴蓝细线，无背景点阵，按缩放由 #d1e1f3 过渡到 #9aaed0。沿用夜蓝的交叉处亮度限制、停稳预览与柔和高亮。依据 A → 应用 B 取 B 正文的实际引用；悬停或长按连线、点跨课对照的「查看使用处」或通路两步间的连接符，可查 B 中用到 A 的段落。优先用原块锚点，否则按被引笔记路径查正文，排除回链框。节点仍预览定义或结论。未更改数学正文与原有互引。
- 联网点下载才注册本站目录下的 Service Worker，按笔记路径保存正文、内嵌内容与全部分批公式，阅读界面及索引随版本缓存。保存失败不列为成功；移除副本时保留其他笔记共用的资源。收藏 JSON 导入按路径和锚点核对本站条目、去重合并，不导出阅读记录。README 按读者操作更新，并用强极值原理与开闭集判据说明对读和回查。
- 在 .github/pages 用 Node 24 执行 node --check 检查改动脚本、node --test *.test.mjs（33 项通过）、npm run build。在库根设 $q="$env:TEMP/math-learn-6099342"，Node 可加载 Playwright、sharp，$env:PLAYWRIGHT_BROWSERS_PATH="$env:TEMP/math-intent-33fb86d/platform"。node "$q/use-check.cjs" 按生成的 HTML 复核 9,770 条正文引用，结构化笔记 1,319 篇间 3,404 条均可定位，其中 3,152 条有块锚点，含全部 126 条跨课引用。node "$q/check.cjs" dist chrome inventory2 核对 1,710 篇中的 106,181 处公式、627 批后文及 2,577 个收藏条目。Obsidian CLI 的 vault=数学 unresolved total 为 0。
- 发布前用 node "$q/check.cjs" dist chrome shelfmath before 在 517b435 复现断网后正文能读，收藏夹中李代数第五讲定理 5.1 的两处公式却因临时加载 MathJax 失败而露出源码。改为将正文已排好的行内公式随收藏索引保存，保留旧标题的在线回退；正文和导入文件的文字不作 HTML 插入。复核入口为 dist chrome shelfmath after 和 dist webkit shelfmath after，覆盖 139 个含公式标题中的 186 处行内式（117 种）。
- 同一 check.cjs 入口用 dev（工作区界面）或 dist（构建版）检查 chrome reading2 834、webkit study dark、chrome index ready、chrome cite day、webkit cite touch-dark、webkit touch dark-port、webkit transfer phone 等。验证目录跳转和对读返回、搜索到达顺序、连线定位与收藏、长按后保留 8 个节点和 10 条高亮边、拖动及双指缩放。dist chrome cache big 断网新开李代数整合讲义，核对末批公式；dist chrome asset recovery 注入公式下载失败后检查旧副本、重试和离线插图。Windows WebKit 的模拟断网 API 导航报内部错误，改用 dist webkit cache disconnect 关闭本站本地服务器后在新标签打开李代数第二讲、读到末尾，检查字体与移除副本。未测 iPad 真机。发布核对 main 的 Pages 工作流、线上 library.json 和 $env:EXPECT_REV=(git rev-parse --short HEAD) 下 check.cjs 的 live 入口。

## 2026-12-19 · 关系图谱夜蓝细线

- 用户选定「夜蓝细线」而非「按需显线」：夜览保留所有连接，撤掉背景点阵，保留柔和高亮、停稳预览和日间样式，测试后上线。原版灰线分批半透明叠画，在密集处越叠越亮。夜间先按缩放、节点规模与高亮状态算出线色，再用同一实色画各批，交叉处也有亮度上限。全图在 2 倍像素比下用 0.6 CSS 像素的 #2a334d，放大到 3.5 倍用 #394666，到 8 倍用与小图相同的 #5a6484。正文局部图、过渡画面和拖动缩放的缓存画布同步适配，切换主题清掉旧图层。README 只更新「浏览全图」的读法。
- 在 .github/pages 用 Node 24 检查 app.js、graph.js、atlas.js 和 routes.js，node --test graph.test.mjs peek.test.mjs preview.test.mjs 共 25 项通过，含夜间线色和手势图层复用。库根令 $q="$env:TEMP/math-night-3c7f149"，Node 可加载 Playwright、sharp，$env:PLAYWRIGHT_BROWSERS_PATH="$env:TEMP/math-intent-33fb86d/platform"。node "$q/check.cjs" dev chrome visual desktop 与 dev webkit visual tablet 对照 3c7f149（old）的全图、全部笔记有向图、放大、向内三层和正文小图：日间五组截图逐像素相同。夜间结构化笔记 1,319 个节点、3,353 条无向连线；在 2 倍像素比下，节点和文字落笔前取连线层与底色合成，非背景像素的加权灰度（0–255）第 95 百分位在两种浏览器中均由 73 降至 51。
- 同入口 graph dark、touch dark 或 dark-port、extras dark、layers 复查快速扫过、停稳、长按、预览收藏、关窗保留、轻点空白、跨课、查通路及明暗切换。Baire 纲定理向内三层到开球与邻域仍亮起 8 点 10 边。perf dark 与 perf dark-port 模拟平板横竖屏，在 1,710 篇全部笔记图连续双指缩放和平移，松手恢复高清，空闲停止重绘。Windows WebKit 26.5 用合成触摸指针，Chrome 用触屏模拟；未测 iPad 真机。发布使用提交后 npm run build 产物，核对 main 的 Pages 工作流及线上 library.json，设置 EXPECT_REV 为短提交号后以 live 代替 dev 检查正式站。

## 2026-12-19 · 公式浮窗按段取用

- 发布复查：aadbe78 的 Pages 构建和部署通过。正式站已核对图谱、触屏、键盘与收藏。直达李代数第十四讲 §5.2，刚打开就停在「标准商正负部的生成方式」时曾漏弹一次。延迟上方公式后复现：阅读区为对齐原段落，滚动位置从 7604 调到 7572 像素，链接只移动约 0.3 像素，原先却当作读者在滚动。改为仅在阅读位置仍由页面保持且鼠标仍命中同一链接时保留预览，滚轮等真实输入照常取消。用下述脚本的 dist chrome pin before 复现，dev chrome pin pending、fetching、visible 分别在停稳前、请求中和显示后放行公式，dev webkit pin fetching 复测，均只发一个预览请求、显示 36 处公式且实际滚动后关闭。重新构建后用 live chrome pin fetching 和 live chrome packet source 核对线上目标与收藏。
- 用户要求加快浮窗，保留停稳预览和柔和高亮。原来跨篇预览先取整篇 HTML，再等公式分块和字体。构建时用 jsdom 读取 181 篇分批排版的长文，按正文同一套标题、块、自动收藏锚点和段落边界生成 5,200 个预览。每个预览带已排好的公式和收藏目标，同一文件内仍按完整锚点区分。短篇沿用正文，已备齐的正文和公式分块也直接复用。jsdom 只用于构建，笔记原文和 README 的操作说明不变。
- 鼠标停留 90 ms 后并行取内容和字体；仍从停稳起算 240 ms，等公式和字体就绪后显示。触屏 120 ms 后准备、460 ms 长按显示。省流量模式不提前请求。按站点版本在内存中缓存至多 16 个预览文件，请求失败回到原文和公式分块；原分块失败仍可用 MathJax。浮窗留在固定分组内，只在对话框和普通页面之间切换时移动。图谱仍停稳 110 ms 高亮，开关、关闭浮窗后保留通路及轻点空白清除的规则不变。
- 在 .github/pages 用 Node 24 执行 npm ci --ignore-scripts --offline --no-audit --no-fund、node --check 检查改动脚本、node --test graph.test.mjs peek.test.mjs preview.test.mjs（23 项）和 npm run build。库根令 $t="$env:TEMP/math-peek-2efa317"，Node 可加载 Playwright，$env:PLAYWRIGHT_BROWSERS_PATH="$env:TEMP/math-intent-33fb86d/platform"。node "$t/check.cjs" dist chrome equivalent 对照 2efa317 正文、公式分块和原截取规则，修正扫描教材表格前的文字位置，去掉浮窗内重复的公式 ID。全部长文预览的 96,247 处公式（含重叠摘录）、收藏和截断位置均相符；同入口 short 核对另 1,529 篇默认预览，node "$t/inventory.cjs" 检查预览文件和字体。
- 同入口 packet、warm、late、math bad-reduced-dark、race 检查跨篇定义、长按与键盘、收藏后跳转、缓存、迟到响应及预览文件和公式分块的失败回退；reader、index、graph、extras、touch、perf 查阅读、搜索、全图快速扫过、跨课与通路、拖动与双指缩放。Chrome 模拟触屏、Windows WebKit 26.5 合成触摸指针，非 iPad 真机。Baire 纲定理向内三层至开球与邻域仍亮起 8 个节点、10 条边。
- 库根令 $env:ROUNDS="5"，运行 node "$t/check.cjs" old chrome bench paired 与 dev chrome bench paired、node "$t/summary.cjs" paired chrome 140 dev。本地每轮用全新浏览器上下文，对笔记、公式、预览和字体请求模拟 140 ms 固定延迟，并按 10 Mbit/s 计每个响应的传输时间。从鼠标停稳或触屏按下到浮窗显示公式首帧的中位数（含交互等待）：李代数第二讲 §2.4 从 618 到 291 ms，整合讲义 §20.5 从 657 到 301 ms，第十四讲 §5.2 跨篇引用的定义 11.2（36 处公式）从 863 到 315 ms，图谱选中项 Cartan 配对的不变延拓定理从 686 到 339 ms，模拟长按从 926 到 497 ms。定义 11.2 的正文与公式压缩传输量从 213,413 到 4,254 字节，未计字体。另将 $env:CASES 设为 inside，单轮 bench tracecpu 连续预览 5 次。候选版分组前后，Chrome 无障碍树序列化（SerializeLifecycleStage）最长一次从约 470 到 27 ms。layer 检查键盘焦点、关联属性和对话框切换。提交后重新构建，发布核对 main 的 Pages 工作流、线上 library.json 及 EXPECT_REV 短提交号，以 live chrome packet、graph、touch 复查正式站。

## 2026-12-19 · 阅读站停稳预览与图谱柔和高亮

- 发布复查：b24a00e 的 Pages 构建通过，1,710 篇、14,453 处锚点引用均有目标，正式站图谱及触屏模拟通过。在线搜索「开映射定理」时复现正文索引迟到使预览消失：列表从 1 条增至 18 条时首项被替换。改为保留顺序和内容没变的前几行，只重建变化部分。下述测试目录中，用 node "$t/check.cjs" dev chrome index、dev chrome index touch、dev webkit index ready 分别在鼠标停留、长按及浮窗打开后放行索引，复查公式、收藏、换词和键盘跳转。dev chrome search 检查「空间」加载到 60 行后索引到达，焦点和滚动位置不变，可继续加载到 90 行；dev webkit search change 验证换词期间返回的索引不覆盖新结果。
- 用户选定两套方案一起上线，保留原功能，尤其注意 iPad 流畅度。鼠标移动以停留起点为准，累计移动 5px 或换目标重新计时。图谱扫过只移动细圈，停稳 110ms 高亮，其他节点、连线保留原强度的 67%，取消白底标题。全站从同一次停留算起，240ms 后等正文、公式与字体就绪再显示浮窗；移开时丢弃迟到的响应。保留预览开关、键盘、460ms 长按和独立通路高亮。README 只更新读法。
- WebKit 滚动后会在原坐标发出移动事件；改为等指针真正移动再预览。全部笔记图拖动时，模拟环境的事件间隔曾达 130–225ms，旧的 110ms 停手判断过早恢复全图。拖动和双指操作共用轻量图层，最后一指抬起或按住静止 350ms 后恢复高清，滚轮仍为 110ms。大图过渡复用一个带同款背景的临时画布，避免反复绘制和中途闪亮。
- 在 .github/pages 用 Node 24 执行 node --check 检查 app.js、peek.js、graph.js、atlas.js、routes.js，node --test graph.test.mjs peek.test.mjs 通过 17 项。库根令 $t="$env:TEMP/math-intent-33fb86d"，Node 可加载 Playwright，WebKit 使用 $env:PLAYWRIGHT_BROWSERS_PATH="$t/platform"。用 node "$t/check.cjs" dev chrome reader 和同入口 graph 对照 33fb86d 旧构建（old）：连续划过「第一纲与第二纲」不再显示加载框；1,319 节点全图同一路线 52 步扫过，主画布重绘从 36 次降至 0 次。另用 extras、math、race、narrow 核对跨课对照、查通路、收藏、搜索、目录、迟到请求、公式分块失败回退、减少动态效果及窄屏。
- touch 与 perf 用 Chrome 模拟触屏及 Windows WebKit 26.5 合成触摸指针，非 iPad 真机。1194×834 和 834×1194、2 倍像素比，Baire 纲定理向内三层至开球与邻域的四条通路仍高亮 8 个节点、10 条边；关窗保留，轻点空白只清高亮。长按前后拖动和双指缩至 75% 均不误跳转。1,710 篇全图另查连续缩放、平移与松手后停止重绘。提交后在 .github/pages 用 npm run build；上述脚本以 dist 测构建，以 live 和 EXPECT_REV 短提交号核验正式站，发布另核对 Pages 工作流和 library.json。

## 2026-12-19 · MATLAB 期末备考阅读入口

- 用户采纳 15 轮加速方案，原课程进度不动。只镜像源仓库期末备考的专项讲义与考前速查，新建 F01 矩阵读写、命令、算法自检三篇。根目录增加 F01 入口，编号讲义仍为 26 篇；个人答案、练习、模拟卷及两条学习进度均留在课程仓库。
- 来源用 py -3.10 -X utf8 工具/sync_obsidian.py --date 2026-12-19；45 篇进入 MATLAB 课程笔记表（42 篇常规、3 篇专项）。比对代码与公式，Obsidian CLI 的 unresolved total 为 0，MathJax 4.1.3 解析 18 处公式无误。站点在 .github/pages 运行 npm run build，按 Pages 与 library.json 版本确认发布。

## 2026-12-18 · 目录公式和阅读站打开速度

- 用户指出李代数第二讲的「本页目录」显示 LaTeX 源码，要求上线公式排版、加快打开笔记。目录改为复用标题中的 MathJax 排版，剔除内部链接和收藏按钮，保留原节锚点；长标题换行，滚动时二分定位。左侧课程目录按展开的章节创建条目，直接访问笔记时提前请求正文。README 写入第 2.4 节的例子。
- build.mjs 用站内 MathJax 排好全部公式。结构化笔记及至多 96 处公式的短篇直接送出，其余随正文发送标题和前 56 处，后文每 128 处为一批，按版本和篇目存储。正文及预览按需共用已排结果；请求失败才用原式在浏览器排版。保留原文用于查找和收藏定位。Undergraduate Algebraic Geometry 扫描稿中五个星号标签和一处文本中的数学符号只在网页构建时纠正排版，未改教材。
- .github/pages 下 node --check 检查 app.js、build.mjs、favorites.js 和 peek.js；npm run build；在 dist 运行 node "$env:TEMP/math-toc-2c93892/full.cjs"。全站 103,409 处公式（46,422 种），无 MathJax 错误；81 篇共 220 个含公式的二至四级标题均已排好。库根用 py -3.10 "$env:TEMP/math-toc-2c93892/run.py" toc.cjs css chrome（另用 webkit），测试横屏、手机、明暗、点目录公式、后退和长篇定位；同入口 toc-all.cjs local、inventory.cjs new、features.cjs local 核对目录、收藏、搜索、翻页及分批加载失败时的排版。10,885 个标题锚点、2,550 个收藏目标及原标签与 2c93892 一致。
- 在本机用 py -3.10 "$env:TEMP/math-toc-2c93892/compare.py" pair.cjs local chrome 5。以 2c93892 及候选站点内容交替打开，每版每篇新建 5 个浏览器上下文，Chrome 模拟 1194×834 触屏、2 倍像素比。导航至首屏可见公式和字体就绪的中位用时：李代数第二讲 1000 → 721 ms，李代数整合讲义直达第 20 节 2028 → 1404 ms，Baire 纲定理 441 → 386 ms。非公网或 iPad 真机计时。发布核对 Pages 与 library.json，在 dist 运行 node "$env:TEMP/math-toc-2c93892/toc.cjs" https://xsoc1.github.io/math-notes/ live chrome。

## 2026-12-18 · 关闭图谱浮窗后保留通路

- 用户修正上条交互：iPad 长按节点后，点浮窗的「×」仅关闭预览；有高亮时，点一次图谱空白只清除高亮，不退出中心视图。浮窗还开着时直接点空白也保留中心。peek.js 在正常抬手时把通路交还图谱，graph.js 区分空白轻点和拖动，不重建视图；无高亮时空白轻点仍可取消选中。README 更新操作说明。
- 在 .github/pages 执行 node --check app.js、node --check graph.js、node --check peek.js、node --test graph.test.mjs（14 项）和 npm run build。库根用 py -3.10 "$env:TEMP/math-keeptrail-c717314/run.py" keep.cjs test chrome（另用 webkit，环境同下条）复现原版关浮窗后 10 条高亮边归零，再查修改后的横竖屏。Baire 纲定理向内三层至开球与邻域的 4 条通路，关窗后 8 个节点、10 条边和箭头保留；轻点空白后节点和边恢复原图，中心、深度、方向与画布位置不变。另查关预览、直接点空白、换点、收藏、拖动、双指缩放和取消。用同目录 trace.cjs local、gest.cjs local 复查鼠标和其他触屏入口。Chrome 模拟触屏、Windows WebKit 合成指针事件，未测 iPad 真机。发布核对 Pages 与线上版本，在 .github/pages/dist 用 node "$env:TEMP/math-keeptrail-c717314/keep.cjs" https://xsoc1.github.io/math-notes/ live chrome 复查。

## 2026-12-18 · 触屏长按节点高亮通路

- 用户希望在没有悬停的 iPad 上，长按节点可同时看通路、预览和收藏，且不影响拖动、双指缩放。沿用原来的 460 毫秒长按判断；选中中心后，长按其他节点或可见标题，按当前图中实际显示的边和方向高亮全部通路。松手保留，关闭预览、换点、拖动或缩放时清除。关闭浮窗开关仍能高亮。graph.js 共用鼠标的通路算法，peek.js 统一处理取消和松手，首指未抬起时浮窗不拦截第二指。修正平板横屏下浮窗遮住 Cartan 配对中心的情况。README 和深度提示补充操作。
- 在 .github/pages 执行 node --check app.js、node --check graph.js、node --check peek.js、node --test graph.test.mjs（14 项），从提交用 npm run build 构建。库根用 py -3.10 "$env:TEMP/math-holdtrail-e9dab7a/run.py" trail.cjs test chrome 和同一入口的 test webkit，分别用 Chrome 触屏模拟、Windows WebKit 合成触摸指针事件，非 iPad 真机。对照实际画布与简单通路穷举：Baire 纲定理向内 3 层至开球与邻域有 4 条，点亮 8 个节点、10 条边；另查深度 1、向外、无向、长按标题、横竖屏、公式与收藏、关浮窗。按下 130 和 700 毫秒后分别拖动、加入第二指缩到 75% 或取消，中心不变。另用 trace.cjs local、gest.cjs local 复查鼠标、正文和跨课预览、轻点、返回与双指放大。发布核对 Pages 和 library.json，在 .github/pages/dist 用 node "$env:TEMP/math-holdtrail-e9dab7a/trail.cjs" https://xsoc1.github.io/math-notes/ live chrome 复测。

## 2026-12-18 · 阅读站图谱缩放、逐层动画与通路对照

- 用户采纳上轮图像和动画方案，要求保留原功能、兼顾 iPad 流畅度，测试后上线。沿用 Canvas 和原引用数据，全图按缩放、留白选择标题和箭头，连线与统计不抽样；方向切换保留视野，取消选中回到进入前的位置。分支按共同后继靠近排列，分层展开与收回、方向切换和悬停通路使用 180–310 ms 的过渡。响应系统减少动态效果；拖动和缩放优先于动画，静止后不持续重绘。大图操作用有边距的临时图层，停手后按设备像素重绘。
- 两点查询继续由原 Worker 枚举，每页至多 10 条。通路对照可合看本页或对照相同步数，点编号仍可单独看一条。atlas.js 合并同一笔记，按拓扑次序安排层级；若多条简单通路合并后有环，按所在步数分开冲突的节点。悬停按实际结果行高亮。横屏从左到右、竖屏按可用空间从上到下画箭头。README 增补缩放和用开球与邻域、Baire 纲定理对照四条三步通路的读法。
- 在 .github/pages 执行 node --check 检查 app.js、graph.js、atlas.js、routes.js、build.mjs，node --test graph.test.mjs 通过 14 项，含交叉通路、冲突层次和标题避让。用 npm run build 从提交构建。库根用 py -3.10 "$env:TEMP/math-motion-46557e8/run.py" motion.cjs qa chrome；同目录 full.cjs 查高分屏复位和缩放，depth.cjs、trace.cjs 查箭头与全部悬停通路，direct.cjs、gest.cjs 查跨课、两点、后退、触屏预览与收藏。motion.cjs 复核视野还原、减少动画、按步数对照与分页。Chrome 与 Windows WebKit 模拟横竖屏，WebKit 使用临时目录 math-ipad-c4cf79a/platform 中的浏览器。ipad.cjs 在 1194×834、2 倍像素比下模拟连续双指与平移；WebKit 18 次双指移动中图谱绘制回调耗时中位数约 1 ms，不含合成和屏幕刷新，未用 iPad 真机。发布以 main 的 Pages 工作流和线上版本为准，在 .github/pages/dist 用 node "$env:TEMP/math-motion-46557e8/motion.cjs" https://xsoc1.github.io/math-notes/ live chrome 复测。

## 2026-12-18 · 全图切换方向后的箭头残影

- 用户反馈全部课程的数学知识图谱切到「向外推演」后，右侧和下方铺满残影。旧版在 2 倍像素比下模拟画布重置后连续缩放，复现相同的直角分界：变换丢失后只清除了左上四分之一。未确定用户设备上触发重置的具体原因。graph.js 改为每帧按物理像素清空整个画布，按实际宽高恢复绘图比例；尺寸不变不重设位图，收到 contextrestored 后重绘。更新预加载与模块引用，不改连线、箭头方向和图谱筛选。
- 在 .github/pages 运行 node --check app.js、node --check graph.js、node --test graph.test.mjs（11 项含新回归）、npm run build。库根用 py -3.10 "$env:TEMP/math-graph-1218/run.py" full.cjs local chrome（Node 加载 Playwright、sharp；另测 msedge、webkit、chrome 1.25）核对数学知识图谱 1,319 个节点、3,404 条有向边与全部笔记 1,707 个节点、9,575 条有向边。反复切换三种方向、模拟画布复位、连续缩放 25 帧、拖动和显示全图，比较正常与复位后的截图。旧版复现脚本为同目录 loss.cjs。trace.cjs、depth.cjs、gest.cjs 验证分层箭头、悬停通路、预览与触屏手势。发布后在 .github/pages/dist 用 node "$env:TEMP/math-graph-1218/full.cjs" https://xsoc1.github.io/math-notes/ live chrome 检查正式站版本与重绘。

## 2026-12-17 · MATLAB 功能选讲与期末复习

- 用户投递第十六、十七课两份 PDF。依现有课程双份保存规则，源仓库按课次整理四轮选讲、六轮复习和独立空白自测。用课程工具 sync_obsidian.py 的 prepare 生成并核对增量，只同步原件、讲义、总览与清单。第十六课明确无新作业。自测、示例、运行证据和学习状态保留在源仓库，未推进 W03 / 11.1。
- 两份 PDF 与来件逐字节一致，公式和代码块与来源一致。阅读副本 42 篇讲义、90 份资料；根 README 按阅读站编号课次列 26 篇。Obsidian CLI 的 MATLAB 课程笔记表返回 42 篇，unresolved total 为 0。课程仓库 环境/20261217_第十六十七课/validate_obsidian.js 在 Obsidian 以 eval 复查 51 处公式（MathJax 4.1.3）与 MATLAB 缓存链接，均无错误。站点用 .github/pages 下 npm run build 核对。

## 2026-12-15 · 深度图悬停高亮全部通路

- 用户要求深度至少为 2 时，鼠标悬停节点即高亮它与中心间符合当前方向的全部通路，其他节点和连线淡化。以当前课程、范围和深度实际画出的连线为准。节点和可见标题均可触发，移开、拖动、缩放、切换视图时清除；深度 1 仍高亮直接邻居。README 和深度提示补充读法。
- graph.js 沿分层边逆序收集通往中心的所有分支，不只取布局时用的第一条。无向模式在展开时按割点分块，悬停只取目标到中心沿途各块，保留绕行，排除需要重复经过节点的支线；不逐条枚举通路。调整无向同层直径连线，避免看似穿过中心。悬停时加粗通路，淡化无关标题、节点和连线。peek.js 在空间允许时将预览避开高亮区域，关闭浮窗也能看通路。
- 在 .github/pages 执行 node --check app.js、node --check graph.js、node --check peek.js、node --test graph.test.mjs、npm run build。新增相交分支、侧环、课程过滤和无向图高亮与穷举简单通路的对照。库根用 py -3.10 "$env:TEMP/math-trace-111a30c/run.py" trace.cjs local 读取 Chrome 画布，逐条核对高亮节点、边、箭头和淡化、移开恢复。Cartan 配对的不变延拓定理向内 2 层悬停「复方阵的实现与极小实现」高亮 3 条通路，Baire 纲定理向内 3 层悬停「开球与邻域」高亮 4 条。另测向外 2、3 层、无向绕行、深度 1、明暗主题、浮窗开关与收藏；同目录 depth.cjs、gest.cjs 检查分层、长按、缩放与拖动。正式站在 .github/pages/dist 执行 node "$env:TEMP/math-trace-111a30c/trace.cjs" https://xsoc1.github.io/math-notes/ live 核对版本与交互。

## 2026-12-15 · 修复有向图深度展开时混入横向、反向连线

- 用户指出选定方向后，深度到 2 时显示像无向图。原实现已按所选方向取节点，但又画出这些节点间的全部连线，并给互引补上反向箭头。改为按首次到达的最短距离分层，向外只画从上一层到下一层的箭头，向内反向。同一节点保留所有符合方向的上一层连接。按分支安排各圈位置，分开汇聚的箭头；局部图同样只画所选方向。无向关联、未选节点时的全图和查通路仍保留完整连接。README 和深度提示说明读法。
- 在 .github/pages 执行 node --check app.js、node --check graph.js、node --test graph.test.mjs（9 项，新增含互引、同层、回边、多前驱和课程筛选的回归测试）、npm run build。用 node "$env:TEMP/math-depth-f0517b6/all.mjs" 按原始引用独立核对结构化 1,319 篇和全部 1,705 篇分别作为起点、两个方向、深度 1–3 的节点数和全部层间边。库根 py -3.10 "$env:TEMP/math-depth-f0517b6/run.py" depth.cjs local 检查 Chrome 画布实际线段、箭头和计数；同目录 direct.cjs、gest.cjs 核对跨课、通路和模拟触控。Cartan 配对的不变延拓定理向内两层仍为 29 个节点（含中心），从 68 条边中保留 35 条，排除 26 条同层和 7 条反向。Baire 纲定理向外两层从 18 条改为 12 条。发布后在 .github/pages/dist 执行 node "$env:TEMP/math-depth-f0517b6/depth.cjs" https://xsoc1.github.io/math-notes/ live 核对线上版本和箭头。

## 2026-12-15 · 图谱从依据指向应用

- 用户希望顺着箭头看一条知识能推出什么，逆着箭头看推导它用到了什么。此约定取代下条记录的引用方向。若 B 正文用到 A，网页显示 A → B；「向外推演」从 A 找到 B，「向内溯源」从 B 找到 A。箭头按正文实际引用建立，一步推导可能还要结合其他条件。无向关联仍为默认。保留 library.json 中 out 为本篇引用、in 为引用本篇的含义，在 graph.js 统一换算全图、局部图、分层展开、跨课对照和两点通路的方向。README 更新读图例子。
- 在 .github/pages 执行 node --check app.js、node --check graph.js、node --test graph.test.mjs、npm run build。新增直接和经引理间接到达的双向查询用例，8 项测试通过。库根用 py -3.10 "$env:TEMP/math-flow-882fba4/run.py" direct.cjs local 及同目录 gest.cjs 核对 Chrome 图谱与索引：Cartan 配对的不变延拓定理第一层向外 2 篇、向内 13 篇、无向 15 篇；局部图核对箭头位置。泛函分析向李代数 4 条，反向 0 条。Cauchy–Schwarz 不等式向外到两个简单根的夹角与面积有两条通路，交换端点向内查得到反序。核对切换、后退、长按预览收藏、双指缩放与拖动。部署后在 .github/pages/dist 用 node "$env:TEMP/math-flow-882fba4/direct.cjs" https://xsoc1.github.io/math-notes/ live 核对版本和正式站方向。

## 2026-12-15 · 阅读站按正文引用方向看图和查通路

- 用户确认上线此前的图谱方案。全图、局部图、分层展开、跨课对照与两点通路共用「无向关联」（默认）、「向外引用」、「向内引用」。由引用方指向被引方，向内沿箭头逆行。切换保留选中节点或起终点；有向跨课对照可指定基准课程，同名只作对照。README 写入读法。沿用悬停与长按预览、收藏、拖动和双指缩放。未改笔记链接或本地 Obsidian 图谱。
- .github/pages/citations.mjs 按渲染后的引用位置排除下条记录所列的四类回链框，在 library.json 另存 out 与 in，原 links 保留。按课程与图谱范围过滤后，再按方向逐层展开或查询不重复节点的通路。paths.js 在反图上从终点估距，分页顺序不变。调整同圈位置，避免两个相对节点的连线穿过中心遮住箭头。修复课程名较长时平板方向按钮溢出、窄屏横放时对照列表高度不足。
- 在 .github/pages 运行 node --check app.js、node --check graph.js、node --check routes.js、node --test graph.test.mjs 和 npm run build。用深搜对照 4,096 种四节点有向图与 1,024 种五节点无向图。库根 py -3.10 "$env:TEMP/math-direct-e5904fb/full.py" 独立核对 1,319 篇结构化笔记的 3,404 条正文引用（3,302 对单向、51 对互引），跨课 126 条。用 py -3.10 "$env:TEMP/math-direct-e5904fb/run.py" direct.cjs local 及同目录的 old.cjs、fit.cjs、dual.cjs、gest.cjs 实查 Chrome：Cartan 配对的不变延拓定理一层无向 15、向外 13、向内 2；李代数向泛函分析 4 条、反向 0 条；从两个简单根的夹角与面积到 Cauchy–Schwarz 不等式有向外通路两条。检查返回、切换、互引双箭头、公式预览与收藏、横竖屏和模拟触控。发布核对 main 的 Pages 工作流，再在 .github/pages/dist 用 node "$env:TEMP/math-direct-e5904fb/direct.cjs" https://xsoc1.github.io/math-notes/ live 核对线上版本和操作。

## 2026-12-15 · 李代数同步与网页图谱方向方案

- 用户要求同步李代数更新，并为图谱的向外、向内和原有无向功能拟方案。维护前本地与 origin/main 同在 4282a3e，第十四讲、8 篇分篇、作业和 README 数量均已提交。此次同步第九讲引理 9.2 第一项现有的 $Cv\lt 0$ 写法。Obsidian MathJax 4.1.3 将该式的小于号排为 U+003C，无解析错误。CLI 的 vault=数学 unresolved total 为 0；李代数课程 Base 的结构化笔记、讲义、第十四讲推导要点分别为 162、15、8 篇，README 不需改动。按工作方法构建，在库根用 py -3.10 "$env:TEMP/math-lie-4282a3e/run.py" sync.cjs local 核对第九、十四讲及互引，在线检查从 .github/pages/dist 用 node 调用同一脚本并传站点根地址和 online。
- 方案调查：在库根用 py -3.10 "$env:TEMP/math-lie-4282a3e/direction.py" 对照 4282a3e 的 library.json 和已渲染的正文。1,319 个结构化节点间 6,706 个有序文件对均有反向。逐处排除「使用处」「哪些笔记用到了本条」「在哪里用到」「在哪些地方用到」回链框，保留同篇其他引用及例题标题链接，试分得 3,302 对单向正文引用、51 对双方正文互引，合计覆盖 3,353 对无向连接。此处方向指正文引用，不推断严格数学依赖。
- 建议默认无向，按引用者指向被引者，出向查依据、入向查使用处。全图、局部图、分层展开、跨课对照及通路共用方向，先按课程及范围过滤。查通路按所选方向扩展、用对应反图从终点估距；同名不连线。以 Cartan 配对的不变延拓定理为例，第一层分别为无向 15、出向 13、入向 2。此为供用户审定的方案，未更改图谱实现和笔记互链。

## 2026-12-15 · 李代数第十四讲：根的几何与标准不变双线性型

- 用户给出七张板书，要求按 math-writing 生成讲义和结构化笔记，并检查与原笔记的连接。接在第十三讲的 Cartan 配对之后，按第 4、1、3、2 张整理根与余根的 Gram 矩阵和两个二阶例子，按第 5、7、6 张整理不变延拓。分讲与整合讲义 2.11 第 20 节共用编号 20.1–20.8，旧正文入口保留。专题 06 增一篇单元导读、三篇定义和五篇定理类笔记；两处标为作业的题目另放作业 14，三处作答区留空。更新总览与依赖图、专题和课次索引、课程 Base 与 README 篇数。
- 编校决定：沿用 $a_{ij}=\alpha_j(h_i)$、$D^{-1}A$ 对称。扭曲仿射例的根仍无关，除去 $2\alpha_1+\alpha_2$ 张成的根基后，两像才成平角；余弦分母为二。固定 $(h_i\mid h)=\varepsilon_i\alpha_i(h)$ 时，第 7 张的一次配对应为 $\delta_{ij}\varepsilon_i$，与 $A_n$ 的迹型相符；板书的半因子另作辨析。照片未保留高次归纳，补用 Jacobi 恒等式与较低次的循环等式比较两个系数，先证括号落在代表向量张成的直线上，再定义配对。最后用标准商的交零理想性质消去根基，不假设单性。
- 在证明中回到三角分解、主分次、Jacobi 恒等式、交零理想、矩阵单位等原条目；在留数余循环处链接迹型的不变性，夹角与面积处回查泛函分析的实内积与 Cauchy–Schwarz 取等条件。库根用 py -3.10 "$env:TEMP/lie14-1215/qa.py" 对照 Obsidian CLI 的 Base 七个视图：讲义 15 篇，结构化笔记 162 篇（67 定义、95 定理），第十四讲的课记和作业 2 篇、推导要点 8 篇。用 obsidian vault=数学 eval 运行同目录 check.cjs、math.cjs，涉及本课的 2,472 处链接与嵌入均可定位，课内与结构化正文间的有向引用均有反向。新增 932 处公式（100 处行间式），Obsidian MathJax 4.1.3 解析无误。calc.py 用 SymPy 核对配对矩阵、左右核、迹型及 154 组矩阵单位的归纳等式；有限算例不代替一般证明。
- math-writing 的 lint_math.py --json 对本批 52 篇 Markdown 未报告问题。Obsidian 实看第十四讲第 5.2 节、单元导读的依赖图与两根夹角的实时预览。阅读视图点验分篇与前文的往返；长篇刚加载时部分定位停在页首，需等阅读视图完成分段后再核对，不能凭已打开文件判定定位成功。站点按工作方法从提交构建，在库根运行 py -3.10 "$env:TEMP/lie14-1215/run.py" web.cjs local 核对阅读次序、长篇定理与跨课回链，需 Node 可加载 Playwright 及 Chrome。

## 2026-12-15 · GitHub 首页按课程选读

- 用户要求重写仓库 README，变更历史不放在首页。根 README 以阅读站、图谱与跨主题索引为入口，按站内顺序列出五门有结构化笔记和讲义的课程、六门其他课程讲义。课程名指向库内资料，篇数或全文直达在线目录或单篇。示例从调和函数的内部强极值原理到连通空间的开闭集判据，再回到使用处。去掉按日期的修订、同步、验收、学习进度和设备记录。历史可从本文件和 Git 查阅，旧 README 见 448f32f。课程正文及子目录说明不在此次范围内。
- 用阅读站 reading.js 的 reading_list 和 dist/library.json 比对课程与篇数。Chrome 预览时将课程与主题合栏，避免窄屏挤压篇数。库根在 Node 可加载 Playwright 的环境用 node "$env:TEMP/math-readme-448f32f/reader.cjs" 核对线上首页的 16 个阅读入口，打开 14 个目录和 2 篇单篇，实点示例两端的陈述与证明。Obsidian CLI 的 vault=数学 unresolved total 为 0，eval 核对根 README 的 17 个库内目标均可解析。发布后用同目录的 github.cjs live 及 reader.cjs 加提交短号检查 GitHub 首页与网页仓库说明。

## 2026-12-15 · iPad 主屏幕分栏顶栏

- 用户反馈上一版顶栏的额外留白突兀，选用分栏方案试用。取消下条记录中的固定 28px 留白，独立窗口保留系统安全区和不透明固定顶栏。平板在 66px 栏内调整控件位置；宽度至少 901px 且左侧目录展开时，站名区沿用目录的宽度、背景和分隔线。收起目录、进入图谱或换为窄屏时改为通栏。普通标签页不变。README 更新主屏幕使用说明。
- 在 .github/pages 执行 npm run build。沿用下条记录的临时环境，在库根用 py -3.10 "$env:TEMP/math-ipad-c4cf79a/run.py" split.cjs local webkit 和同一入口的 split-touch.cjs local。WebKit 26.5 模拟主屏幕与普通标签页，核对 320–1366px 的顶栏位置、目录开合与分隔线、明暗主题、搜索及图谱切换，修正 901px 下搜索文字截断。Chrome 触屏模拟核对 0/0、24/20、32/20px 安全区下的可用高度，检查长按预览与收藏、轻点与返回、图谱缩放和拖动。iPadOS 状态栏下方是否仍有模糊待真机复看。

## 2026-12-15 · iPad 主屏幕阅读与站点图标

- 用户反馈从 iPad Safari 主屏幕书签全屏阅读时顶栏上缘模糊，要求适配、设计图标并上线。原页面普通顶栏没有模糊样式，截图中模糊区域在状态栏下方。保留浏览器默认视口边界，Apple 独立窗口（navigator.standalone）启用不透明固定顶栏，在系统顶部安全区之外预留 28px，将站名、搜索和按钮下移；阅读区、图谱、选课列表按同一顶栏和底部安全区计算可用高度。普通标签页保留 66px / 56px 顶栏，主题色跟随站内明暗设置。
- 新图标用紫底白色书页、函数曲线和金色节点。以 .github/pages/logo.svg 为母版，导出 32px 标签页图标、167/180px 不透明直角 Apple 主屏幕图标和 192/512px 应用图标。site.webmanifest 的启动地址、范围、资源均相对部署目录，build.mjs 复制到站点。README 增加 iPad 入口。
- 在 .github/pages 执行 node --check app.js、node --check build.mjs、npm run build。库根用 py -3.10 "$env:TEMP/math-ipad-c4cf79a/run.py" ipad.cjs local webkit，另跑 touch.cjs local（Node 需 Playwright、sharp；PLAYWRIGHT_BROWSERS_PATH 指向该临时目录的 platform，icon.cjs 用于导出 PNG）。Windows WebKit 26.5 模拟独立窗口与普通标签页，查看李代数第二讲第 2 节的明暗版式，检验横竖屏、搜索、目录、图谱查通路及图标解码。Chrome 模拟安全区 0/0、24/20、32/20px，验证正文长按收藏、轻点、后退、图谱拖动与双指缩放。系统状态栏由 iPadOS 绘制，实际模糊范围待设备复看。发布以 main 的 Pages 工作流、线上版本和图标资源为准。

## 2026-12-14 · 拓扑学补编与图谱的网页联验

- 用 656c662 构建 1,694 篇笔记，13,212 个锚点引用均有目标。按阅读站的 reading_list 展开，拓扑学两种顺读路线分别 306 篇与 41 篇，§41 先读仿紧性再读单位分解。对照 Obsidian 结构化图谱的全体节点和有向引用。用本机临时目录 topo-paths-1381a15 中的 run.py 运行 check.cjs local 和 topoweb.cjs local；实查两点通路、公式浮窗、返回原查询、章图与附加习题。仅选拓扑学时，从 Peano 曲线到一般 Ascoli 定理可经「紧空间的连续像」走两步。
- 阅读站把插入条目的字母后缀（如 03.31a）随编号移到题名上方；手机查看 Peano 曲线时将五个坐标分三行，重新用 Obsidian 排版本篇的 65 处公式。站点核对用 npm run build，发布以 origin/main 的 Pages 构建与线上 library.json 的 rev 为准。

## 2026-12-14 · Munkres 一般拓扑学补编与互引

- 用户要求不补集合论，按原书补全代数拓扑之前的其他内容、建立链接；同意按章并行补写、统一整合和发布。底稿为 1381a15，按本地 Munkres《拓扑学》原书第 2 版中译本（F:/books，印刷页加 11 为 PDF 页）编排第 2–8 章 §12–50。第 1 章只在已有条目附使用处回链。新增 98 篇结构化条目，各章现为 22、80、54、40、13、21、41、35，共 306 篇（定义 102、定理 204）。新增 5 篇讲义，§41 单位分解为续篇，分列 §39 局部有限性与 §40 度量化。四组附加习题共 35 题，附原题提示、概念定位及作答区。总览、章导读、课程 Base 和 README 同步更新。
- 第 2–4 章补商映射乘积反例、允许相邻点的定理 27.1、定理 29.2 的逐点版本和有限开覆盖收缩等。第 5–6 章补极大有限交性质族、Stone–Čech 紧化、仿紧性及 Smirnov 定理。第 7–8 章补 Peano 曲线、紧生成空间、一般 Ascoli 定理、差商开稠密集、覆盖维数与嵌入。一般 Ascoli 的充分性不要求定义域紧，逆向等度连续性用局部紧 Hausdorff 条件。保留原讲义习题编号、题面与原解；在 §37、§41 正文补充对旧题 37.4、37.6、37.7、39.2 的判据、论证和辨析。整理的是主题和主要结果，旧习题区不作为已校订的原书逐题解答。
- 按实际使用段调整回链；新增 500 条回链，其中 22 条回到泛函分析、高等概率论所用结论的拓扑学应用。Obsidian CLI 按磁盘变动刷新滞后元数据，用 vault=数学 base:query "path=拓扑学 Munkres/Munkres拓扑学.base" view=结构化笔记 format=paths 等五视图核对成员，按 sequence 对照导读，讲义 41 篇、附加习题 4 篇。unresolved total 为 0；eval 核对涉及拓扑的 3,617 处链接和嵌入，结构化图 1,311 篇、6,624 对有向引用均有反向，新增回链指到原调用段。阅读视图点击 16 处验证高亮。math-writing 的 lint_math.py 提示均在旧行；Obsidian MathJax 4.1.3 检查拓扑全课及关联文件共 391 篇、14,819 处公式，无排版错误。核对脚本在本机临时目录 topo-paths-1381a15（snap.js、verify.py、math.js、click.js）；站点在 .github/pages 用 npm run build 从提交生成，核对新目录、锚点和通路查询。

## 2026-12-14 · 图谱两点通路查询

- 用户要求选两个节点查询全部通路。按图谱现有无向引用边，在当前模式和课程筛选内枚举不重复节点的简单通路；同名不构成连线，不受邻域深度限制。查通路可沿用已选节点，用画布或搜索选点，点通路编号展示路线，点标题打开原文并可后退，沿用预览和收藏。README 增加使用说明。
- paths.js 在浏览器 Worker 内按通路前缀分桶，排除已用节点后反向广搜出剩余最短距离，以可完成的总长度排序。每页 10 条，按需继续，只有枚举结束显示总数。新查询终止旧任务。密集图的简单通路数可呈指数增长。
- .github/pages 下 node --test graph.test.mjs 对全部五节点无向图（1,024 种）用穷举深搜核对集合、顺序、分页，另测筛选和反向边。用 1381a15 的笔记数据，在库根运行 py -3.10 "$env:TEMP/topo-paths-1381a15/run.py" check.cjs local，另有 canvas.cjs、nopath.cjs。Chrome 桌面及模拟触屏检查画布点选、查询、切换课程、跨课、无连接、单一路线、翻页、预览与后退，查看明暗主题及手机横竖屏。

## 2026-12-14 · 阅读站浮窗预览开关

- 用户要求在网页上用开关控制浮窗。顶栏「浮窗预览」（窄屏「浮窗」）默认开启，偏好保存在当前浏览器，同站标签页同步。关闭时收起当前预览并取消等待中的预览，统一停用悬停、键盘聚焦和长按触发。阅读页和图谱的浮窗给顶栏留出空间，便于随时关闭。README 补充用法。
- 在 .github/pages 用 `node --check app.js`、`node --check peek.js`，构建命令为 `npm run build`。Chrome + Playwright 本地检查 320–1440px 多档宽度、明暗模式，实测正文、图谱节点、跨课对照、搜索、最近阅读和收藏夹，验证刷新保留、跨标签页关闭和重新开启。触屏模拟检查关闭后点按、拖动和双指缩放，开启后长按可预览公式和收藏。复验脚本在本机临时目录 math-switch-90e009b，库根执行 `py -3.10 <临时目录>/run.py switch.cjs local`，另有 layout.cjs、graph-off.cjs、hold.cjs。

## 2026-12-14 · 触屏长按预览与收藏

- 用户要求在触屏网页长按图谱节点、跨课对照条目和正文链接预览并直接收藏，保留轻点、拖动和双指缩放。沿用桌面版的笔记与锚点解析、公式排版和浏览器本地收藏。长按 460 毫秒后弹出，松手保留浮窗；只拦截这次长按附带的点击。README 补充轻点与长按的用法。
- 拖动、加入第二指或取消触摸时终止长按。测试发现长按已触发而第一指仍按住时，若第二指正落在浮窗上，图谱只能收到一指。改为第一指离开前让触摸穿过图谱浮窗，松手后再操作收藏。横屏优先在侧面展示，窄屏长内容可在浮窗内滚动。
- 在 .github/pages 运行 node --check app.js、node --check graph.js、node --check peek.js 和 node --test graph.test.mjs。库根用 py -3.10 "$env:TEMP/math-hold-22f1cf1/run.py" hold.cjs local 等 Chrome 触屏模拟脚本，实查正文「基本列」、跨课引用与同名「连续映射」、图谱节点及标签、局部图谱、公式和刷新后收藏定位。gest.cjs、regress-touch.cjs 验证从链接开始滚动、节点拖动、加入第二指、取消、缩放中心及恢复点选；第二指在 240 和 650 毫秒后加入均可缩放。small.cjs 检查横屏浮窗与原文分别滚动，hover.cjs 复查桌面悬停。

## 2026-12-14 · 图谱节点与跨课对照的悬浮预览

- 用户要求悬停图谱节点或跨课对照条目时直接看到相应定义、定理及公式，并能在浮窗内收藏。主图圆点和可见文字、局部关系图、跨课引用和同名笔记两栏、定位结果共用阅读站的浮窗和本地收藏。README 补充对照同名定义的用法。
- graph.js 按实际绘制位置识别节点，用笔记路径区分同名条目。peek.js 保留原文的陈述块定位和公式排版；指针移向浮窗经过其他节点时，等指针停留再换内容。拖动、缩放和换图时收起浮窗。悬浮和收藏不触发阅读跳转。
- 在 .github/pages 用 node --check 检查 app.js、graph.js、peek.js，运行 node --test graph.test.mjs。库根用 py -3.10 "$env:TEMP/math-graph-peek-a21fc8c/run.py" hover.cjs local 等 Chrome 脚本实查两门课的「连续映射」分别落到 ^fa-01-08、^cont；核对「依测度收敛的复合运算」「Baire 纲定理」「基本列」及讲义预览的公式、直接收藏、取消和刷新后定位。检查列表滚动、键盘、暗色窄屏、慢响应与快速换点、已有收藏夹和最近阅读预览、节点深度、拖动及模拟触屏缩放。

## 2026-12-14 · 网页图谱的跨课对照、连接深度和双指缩放

- 用户要求能任选课程查看重复或连接的节点，选中节点后按深度展开（默认 1），触屏支持二指缩放。阅读站保留「数学知识图谱」和「全部笔记」两种范围，课程按阅读目录区分暑校两课。README 补充用「连续映射」对照两门课的读法。
- 跨课引用按实际链接的两端去重，单向也计入。按规范化标题（统一字符形式、大小写和空白）找跨课同名组，保留各篇，不凭同名添加边。点列表一端或在图上选点后，在已选课程内沿引用与反链按最短距离逐层展示。双指缩放跟随两指中点，多指操作不触发点选。
- 在 .github/pages 用 node --check graph.js、node --check app.js、node --test graph.test.mjs 检查逻辑。库根用 py -3.10 "$env:TEMP/math-graph-5572751/run.py" verify.cjs check 和同目录的 touch.cjs、view.cjs、sizes.cjs 在 Chrome 中对照网页与 library.json。1,213 篇结构化笔记有 2,820 条连线，跨课 102 对。泛函分析和高等概率论有 36 对直接引用、50 个端点，另有「连续映射」「可分空间」两组同名笔记；以这两课中泛函分析的「连续映射」为中心，1 至 3 层内分别有 7、40、118 个关联节点（不含中心）。实查单课、三课、无连接组合、全部笔记、笔记跳转及展开入口。Chrome 触屏模拟核对放大两倍、中点移动、缩回、单指拖动和取消后再点选；查看明暗主题及窄屏、横屏。

## 2026-12-14 · 在悬浮预览里收藏定义和定理

- 用户要求在浮窗里直接收藏当前定义或定理，不用跳转到原文。右上角的按钮标明收藏对象，再点「已收藏」可取消。整篇讲义的预览保留「收藏整篇」，其中可单独收藏的条目各有书签。README 补充从「Baire 纲定理」的证明收藏「基本列」的例子。
- .github/pages/app.js 在截取预览前按完整笔记定位条目，使讲义的自动锚点与原文一致。peek.js 和正文共用 favorites.js 的按钮状态与浏览器本地收藏。收藏操作不调用阅读跳转，不新增最近阅读记录。
- 在 .github/pages 用 node --check 检查 app.js、favorites.js、peek.js。库根用 py -3.10 "$env:TEMP/math-peek-save-964b61a/run.py" save.cjs local（Chrome、Playwright），另跑同目录的 scan.cjs、panel.cjs。对照 1,587 篇预览，1,213 篇结构化笔记的主陈述、2,378 个可收藏条目的预览目标与正文一致，含 730 个网页生成的锚点。实测从正文、搜索、最近阅读和收藏夹操作，核对公式、收藏与取消、同篇不同条目、重新打开页面后精确定位，以及操作前后的网址、阅读位置和历史。

## 2026-12-13 · 收藏夹和最近阅读的悬浮预览

- 用户要求两个列表可悬浮预览，收藏的定义、定理直接显示对应陈述与公式。沿用阅读站浮窗，宽屏放在列表右侧，空间不足时贴近当前行上下展开。点浮窗标题沿用原条目的定位或续读行为，悬停不写入阅读记录。筛选、移除条目和关闭列表时收起失效的预览。README 补充同篇定义和定理的查阅示例。
- .github/pages/app.js 在预览片段里复用收藏的条目识别规则，恢复仅在打开讲义时生成的锚点。单独加粗标题下的段落、行间公式和列表一起取出，遇到下一条或证明标题时停止。沿用结构化笔记预排公式与讲义片段的 MathJax 排版。
- 在 .github/pages 用 node --check 检查 app.js 和 peek.js。库根用 py -3.10 "$env:TEMP/math-shelf-peek-8330921/run.py" panel.cjs local（Chrome、Playwright），另跑同目录的 scan.cjs、interactions.cjs、paths.cjs。对网页片段提取核对 1,587 篇整篇预览和 2,378 个条目首块，含 730 个网页补设的锚点与 84 个独立加粗标题；未发现空片段或只有标题的条目。实测同篇不动点定义与定理、李代数定义的两条公理及单性定理、内部强极值原理与基本列等预览的公式，查看明暗主题、宽窄布局，检查续读、键盘、触屏、列表和浮窗滚动、快速切换及跨标签移除。

## 2026-12-13 · 阅读站收藏笔记和条目

- 用户要求在访问者的浏览器本地收藏整篇笔记或具体定义、定理。笔记路径旁与陈述右侧分别设置书签，顶部「收藏夹」可按课程、篇名或条目检索，点选条目跳到原文并高亮。支持分别取消收藏、同一浏览器标签页同步；与最近阅读分开保存，不随其清空或淘汰。README 增补泛函分析讲义的操作示例。
- .github/pages/favorites.js 按库内路径与锚点区分条目，整篇用空锚点；存入 localStorage 的 math-notes:favorites:v1。优先沿用原有块和标题；对没有锚点的陈述框、加粗条目按标题补网页内定位，公式排版前处理。若原文路径或生成锚点所用标题改名，旧收藏可能需要重设。未改课程文件。
- 在 .github/pages 运行 node --check app.js、node --check favorites.js 和 node --check build.mjs。库根用 py -3.10 "$env:TEMP/math-favorites-b4ecd7b/run.py" test.cjs local，另用同目录 audit.cjs、more.cjs（Chrome 与 Playwright）。对 1,587 篇网页逐一核对 2,378 个条目入口的目标，其中 730 个补网页定位，1,213 篇结构化笔记均覆盖主陈述。李代数导读的 154 个导航标签与「定义域和值域空间的完备性假设绝对不能省去」不作定义或定理。实测 Baire 纲定理与基本列、同篇同时收藏 Banach 不动点定理及定义、加粗的李代数定义、浏览器重启后返回整体讲义的内部强极值原理、收藏标题的 MathJax 公式、清空历史保留收藏、跨标签取消、损坏和禁用存储、明暗主题及窄屏布局。

## 2026-12-13 · 阅读站本地阅读记录

- 用户要求在网页本地保存访问者的浏览记录。在顶部增加「最近阅读」，手机用时钟图标。从列表选一篇可回到上次读到的段落并恢复引用框的展开状态。首页仍为总览，正文直接引用仍跳到目标；悬浮预览、搜索和查看图谱不记为阅读。README 补充入口、存储范围和删除方法。
- 取代下文「仅在当前页面会话中保留」的限制：浏览器前进和后退仍按每次访问单独定位；另由 .github/pages/recent.js 在笔记成功打开后按路径去重，最近 100 篇的路径、时间和位置写入当前浏览器 localStorage 的 math-notes:reading:v1，不上传。移除单条或确认清空后，旧标签页不会因继续滚动而补回已删记录。存储不可用时仅在本页临时保留。
- 在 .github/pages 用 node --check 检查 app.js、recent.js、build.mjs。库根运行 py -3.10 "$env:TEMP/math-history-39550ea/run.py" history.cjs local 和同目录的 extra.cjs（Node 需能加载 Playwright，使用 Chrome）。验证 Baire 纲定理到基本列的悬停与前进后退、重开后 Lp 收敛准则的定位、折叠状态、数学物理方程整体讲义刷新后公式排版与定位、100 篇上限、单删和多标签清空、损坏数据及禁用存储。查看桌面、手机窄屏和横屏下的明暗主题与空列表。

## 2026-12-13 · 阅读站链接悬浮预览

- 用户希望查定义、定理时能像在 Obsidian 里一样悬停阅读，浮窗内正常显示公式，不必跳转。站内笔记链接停留 240 毫秒后显示预览，键盘聚焦也可查看。块链接显示对应陈述或论证段，标题链接从该节开始，未指定锚点的结构化条目显示首个陈述框。鼠标可进入浮窗滚动；移开或按 Esc 关闭，点标题打开原目标。触屏点按、浏览器前进和后退沿用原行为。README 补充示例。
- .github/pages/peek.js 处理浮窗与延迟请求；app.js 复用正文缓存、嵌入的定位逻辑及 MathJax。结构化笔记取预排公式，讲义只排预览片段，保持正文滚动位置与历史记录。浮窗与正文分开，迟到的响应不覆盖新的目标。
- 在 .github/pages 运行 node --check app.js、node --check peek.js、node --check build.mjs 和 npm run build。Chrome 解析 1,213 个结构化条目的陈述框，共 5,309 处公式具备排版节点。实测 Baire 纲定理到基本列、Lp 收敛准则与 Fatou 引理、Munkres §22 讲义小节和长讲义内的 Green 函数定义。检查侧栏、搜索结果、嵌入表格、浅色与深色、切换链接、浮窗独立滚动、键盘和触屏。复验脚本在本机临时目录 math-hover-4067871；库根运行 py -3.10 "$env:TEMP/math-hover-4067871/run.py" core.cjs local，另用 paths.cjs 和 catalog.cjs 测交互与陈述框，需 Node 可加载 Playwright 并安装 Chrome。

## 2026-12-13 · 阅读站后退定位与公式加载

- 用户反馈从证明点进定义后，浏览器后退丢失阅读位置，打开笔记也慢。原站只保存课程目录滚动值，回到正文时重新按首锚点或篇首定位，并把已看过的公式重新排版。修订后按浏览器每条历史记录分别保存正文位置、可见段落相对高度和折叠状态。本页目录也走这条路径。直接打开引用仍定位到目标，后退和前进优先恢复阅读位置。记录仅在当前页面会话中保留。
- 在 .github/pages 用原有 MathJax 在构建时排版结构化笔记，输出配套字体样式；首页并行加载目录，打开讲义时按需加载浏览器排版引擎。长讲义保留按可见区域排版。指针停留或键盘聚焦时预取对应笔记，最近四篇保留已排版的正文。README 增加从 Baire 纲定理查基本列的读法。
- 复验：node --check app.js、node --check build.mjs、npm run build。以 5a8ead2 正文构建，1,213 篇结构化笔记的 20,481 处公式均生成排版节点，11,476 处锚点引用均有目标。Chrome 复现「Lp 收敛准则 → Fatou 引理 → 后退」原先由 455 px 回到 0，修订后回到 455 px。另在 1440 和 390 px 视口从 Baire 纲定理点进基本列再后退，引用回到原高度；检查前进、重复访问、展开框、课程目录、搜索、图谱、长讲义及加载中后退。本机复验脚本在临时目录 math-reader-5a8ead2，库根运行 py -3.10 run.py 的完整路径，参数为 definition.cjs local 或 check.cjs desktop、check.cjs mobile，需 Node 可加载 Playwright 并安装 Chrome。

## 2026-12-13 · 五门课结构化笔记三轮校订

- 用户要求按 1d7527a 版逐篇审阅意见，使用 math-writing，只修订指定的 285 篇，沿用正确的证明路线。第一轮 71 篇改正命题、例证与证明缺口；第二轮 26 篇区分原书结论、补充结论与记号约定，连同第一轮两篇补齐三组互引；第三轮 188 篇补足局部推导、例证和出处。按课程为高等概率论 134、拓扑学 Munkres 51、数学物理方程 50、泛函分析 40、李代数 10。其余 928 篇与原文件逐字节一致，课程分类不变。
- 关键取舍：《Lp 收敛准则》沿用原来的子列法，先证明极限的矩有限；《商映射在子空间上的限制》补回定理 22.1 的第二款，另列原有充分条件；全空间受迫波区分修改单个频率对逆积分与频谱连续性的影响；连通仿射图列出低阶例外。两处复核修正了审阅建议：《事件族的相互独立》由两枚硬币各自公平推出双正、双反等概率，原题无需加独立投掷；《有界变差函数》按原书第 130 页例 2.5.3 说明零点右连续约定，用零点取值泛函说明表示全部泛函时为何要允许端点跳跃。
- 复验：库根用 Obsidian CLI 的 vault=数学 base:query path=课程Base view=结构化笔记 format=paths 核对五课 1,213 篇。外部写入后按磁盘状态刷新 24 篇滞后索引。unresolved total 为 0；eval 核对相关出入链及嵌入 9,782 处，文件、标题、块均可定位，结构化正文间 5,640 个有向文件对均有反向引用。阅读视图逐个点击 21 处新增或改显示文字的链接，核对目标高亮。math-writing 的 lint_math.py 检查修订稿，Obsidian MathJax 4.1.3 渲染 6,966 处公式（含 177 个行间式）无报错，抽看《Radon 乘积测度》的阅读视图与实时预览。用 git diff --name-only 1d7527a HEAD 和 git diff --check 1d7527a HEAD 核对变更，网页阅读版在 .github/pages 执行 npm run build。

## 2026-12-13 · 结构化正文表述与引用定位

- 用户要求先排查链接，再用 math-writing 优化全库结构化笔记。按五门课的 Base「结构化笔记」视图取正文 1,213 篇：泛函分析 206、数学物理方程 174、拓扑学 Munkres 208、李代数 154、高等概率论 471（上册 282、下册 189）。本轮按篇修订几何或概率意义、构造解释、量词与所需推导；如 Borel 零一律给出两个条件、固定起点的概率估计和可数并，部分和的最大不等式先定义各项和部分和。李代数的「条目」按导读顺序编号，保留原讲义编号；上册小节加序号，拓扑及概率下册精简 102 条 focus。未改课程划分、讲义、习题册和个人作答。
- 原链接没有失效目标。1,032 处回链改指实际使用段或陈述块（泛函 531、概率上册 423、下册 1、李代数 77），删去 7 次重复引用，保留所有已有文件间的引用方向。「Lp 收敛准则」从矩收敛推一致可积时确实需要 Riesz 子列原理，新增这一对双向引用，README 给出往返示例。拆段后保留 Borel 零一律原引用锚点在第一、第二引理处，退化准则另设阵列弱律落点。
- 复验：在库根用 Obsidian CLI 的 vault=数学 base:query path=课程Base view=结构化笔记 format=paths 比对五组完整路径，unresolved total 为 0。用 eval 核对元数据中的出入链与嵌入共 9,776 处，文件、标题、块均可定位；逐段核对本轮调整的使用处含相应引用。结构化条目间 5,634 个有向文件对均有反向引用。阅读视图实点抽查 28 处，核对目标高亮，查看 Borel 零一律的阅读视图和实时预览。math-writing 的 lint_math.py 检查正文；Obsidian MathJax 4.1.3 对 17,563 处公式按源码与显示模式去重解析 9,377 种，无解析错误。工作底稿及核对脚本在本机临时目录 math-edit-1213-6d08l4。此轮为表述与引用校订，未逐篇对照原教材重审定理。

## 2026-12-13 · 阅读站页末翻篇与高等概率论上下册

- 用户要求每篇网页按左侧课程目录提供上一篇和下一篇，结构化笔记与讲义分别顺读，并维护新增的高等概率论内容。`reading.js` 在课程各类目录排好序后逐章连成阅读顺序，首末篇不绕回、不跨课，索引与配套资料按课程另排。页末翻篇独立于反向链接，不写回笔记，不增加图谱连线。README 同步说明。
- 以 `6a697c0` 已入库的下册为准，课程目录页与侧栏分列上下册，篇数从实际条目计算。两册总览和问题索引从课程页直达；第 12 章末篇「胎紧与分离族的弱收敛判据」接第 13 章首篇「事件族的相互独立」，三篇辅导讲义仍独立。手机上的四级路径分两行显示。
- 在 `.github/pages` 用 `node --check app.js`、`node --check reading.js`、`npm run build` 复验。用 Node 从 dist/library.json 调用 reading_list，将每个 track.sections 按序展开，连同 extras 逐组核对前后 ID、首尾、所属课程和正文文件：1,587 篇（1,213 结构化、164 讲义、210 其他），1,559 对相邻笔记，80 处跨章节衔接。10,944 处标题或块引用均有目标。高等概率论 518 篇进入搜索，graph.json 的知识图谱中该课 471 篇与 Obsidian CLI `vault=数学 base:query path=高等概率论/高等概率论笔记.base view=结构化笔记 format=paths` 的路径集合一致（上册 282、下册 189），`unresolved total` 为 0。Chrome 实查跨册往返、讲义末篇、第 25 章末篇、下册总览入口和 390px 显示。

## 2026-12-13 · 袁德美、王学军《测度论基础与高等概率论》下册分篇

- 用户指定 math-writing，要求下册沿用上册的结构化读法。教材是袁书下册，任书辅导讲义仍独立。入口 [[高等概率论/结构化笔记/02_下册_高等概率论/下册总览|下册总览]]，含四个主题、13 篇章导读、十条问题路线。第 13–25 章按 45 节编排，原书 PDF 11–366 的 144 个三级目录项均有落点。按可独立调用的主要内容分作 47 篇定义和 142 篇定理；页段定位小节，编号只表示库内次序，证明有重编，自拟讲解题不冒充原题。尚未逐一校订原书每个编号结论和例题。
- 把独立性推广接到上册 π-λ 定理，正则条件分布区分逐事件版本与概率核，阵列部分区分“最大单项概率趋零”与“整行最大项依概率趋零”，稳定律分别处理指数一的补偿和其他指数，重对数律分开单次代价与路径越界。第 24 章按扫描原页恢复 L 族。各章导读附依赖图，按节双向连到习题集；移除本次插入的 45 行导航及其空行后与旧文一致，330 个题号及 330 处作答留白保留。原题待核处仍留待对照扫描页。两册节数按两份题册实数 53 + 45 = 98 更正。Hilbert 空间讲义仅在相应位置补 4 处条目链接。
- 复验：在库根用 Obsidian CLI 的 vault=数学 base:query path=高等概率论/高等概率论笔记.base view=下册推导要点 format=paths 等视图查得下册正文 189、章导航 13、上下册结构化正文 471。对照目录逐条核对成员。使用处 430 次（下册间 367、回到上册 60、泛函分析 2、数学物理方程 1）核对两端文件、陈述及调用段；下册陈述和证明的显式依赖未发现环。Obsidian 实查涉及下册的 1,483 处链接，含 1,299 处块链接，均可解析，unresolved total 为 0。阅读视图实点问题索引到独立性推广和章内定位、条件期望到密度定理以及三组跨课往返；查看第 23 章依赖图、第 24 章稳定指数与实时预览典范参数。MathJax 4.1.3 检查 2,259 个公式片段，含 135 个行间式，未报错。math-writing 的 lint_math.py 分批检查 208 篇新增 Markdown。复验底稿在本机临时目录 prob-ii-1213（check.js、finalcheck.py、visual.js、diagram.js）；网页版按 README 在 .github/pages 以 npm run build 从提交构建。

## 2026-12-13 · 课程侧栏按阅读顺序导航

- 用户要求侧栏和首页分类一致，按课区分结构化笔记与讲义，章、节顺排，取消按仓库文件树递归展示。阅读站的 `reading.js` 为首页、课程页和侧栏提供同一份课程分组、章节和顺序。侧栏按篇数可直达该类目录，进入单篇自动展开所属章节；页首路径和搜索结果也使用课程、类型和章节名。保留跨主题阅读入口，其他索引、导读、作业与资料集中在「索引与配套资料」。README 已更新。
- 拓扑学两条路线共用中文章名；泛函分析讲义按各专题总览列出的正文顺序，暑校两课按课程总结中的讲义顺序；李代数按原章节号，同一小节内按单元导读顺序。讲义按课次或已有章号排列。使用 `node --check app.js`、`node --check reading.js` 和 `npm run build`；在 Node 中将 `reading_list` 与生成的 library.json 比对，11 门课的 16 个入口对应 1,188 篇互不重复的正文（1,024 篇结构化、164 篇讲义），其余 191 篇含置顶的跨主题阅读索引。核对专题总览、课次和章号，原有文件目标与锚点无失效。
- Chrome 中抽查拓扑学讲义第 2 章 §15、分篇第 1 章、从搜索到泛函分析「压缩映射」的侧栏定位、篇数切换及讲义 01 专题，检查 390px 抽屉。修正快速切换到目录后，上一页延迟完成的公式排版把标签页标题改回笔记名称的问题。

## 2026-12-13 · 阅读站首页改为课程总览

- 用户要求打开网站先选课程，不再默认进入 Banach 不动点定理。根网址及 #home 展示仓库总览，按课程列出「结构化笔记」「讲义」及篇数，只有一篇讲义时直达原文。可在课程内切换两种目录；左上角站名和侧栏仓库总览返回首页。原 #note/README 保留为仓库说明，原笔记、锚点、搜索和关系图谱链接继续使用。README 同步说明。
- 按已有课程目录、讲义属性与课次顺序生成目录，暑校两课分列；SL 取 20 章，MATLAB 取 24 篇编号讲义和实验。目录页、备课说明、配套作业和测验不计入正文数。浏览器本地实查桌面和 390px 首页、泛函分析分篇到定理、切换讲义、数学物理方程讲义课序。
- 在 `.github/pages` 运行 `node --check app.js`、`npm run build`，从 dist/library.json 按 kind 和 lecture 对照生成的笔记文件。11 门课、16 个入口，覆盖 1,024 篇结构化笔记和 164 篇讲义；原笔记引用的目标与锚点均可解析。后续新增课程沿用现有目录，特殊课次规则在 build.mjs 的 lecture_order 中维护。

## 2026-12-13 · GitHub Pages 阅读站

- 用户在同步删减后要求提供在线阅读、关系图和搜索。前一批删除及引用修正在 `4403a21` 已推送到 main。本次在 `.github/pages` 编写静态阅读站，GitHub Pages 发布源已设为 Actions，`.github/workflows/pages.yml` 在 main 推送或手动触发时构建并发布；README 增阅读和图谱入口。构建只读 HEAD 的公开笔记和配图，不打包本地草稿、隐藏目录和维护文件。公式和图表由站内 MathJax、Mermaid 排版，搜索在浏览器执行。网页不替代 Obsidian 的 Base 和插件功能。
- 以该提交为内容底稿复验：1,379 篇，12,896 处站内链接，包含 9,502 处标题或块引用，静态核对文件和锚点均有目标。旧暑校英文书的缩进标题和释义式目录在网页按对应编号定位，不修改原文。知识图谱与本机 Obsidian 的结构化节点及有向引用对照一致；1,024 个节点、4,786 条有向引用合并成 2,393 条连线。全部笔记视图为 5,132 条去重连线。
- 复验命令见 README；构建输出笔记数、图谱数量和失效引用。Chrome 预览实查 Banach 不动点定理的公式、跳到完备空间陈述块、正文短语检索定位、泛函分析筛选（206 节点）、全库图谱定位开映射定理并打开，核对 390 像素宽下阅读版式。后续发布状态以 GitHub Actions 和线上 library.json 的 rev 为准。

## 2026-12-13 · 同步本地移除的两个目录

- 用户删除「实变函数」与「数学前沿研究资料」并要求同步 GitHub。移除两个原文件的登记，清理跨主题索引和测度与概率测度章导航中失去目标的引用；CLI 指南改用仍在库的 Banach 不动点定理作示例。此前单独删除的未命名 Base 不在此次目录同步范围内。
- 用 `obsidian vault=数学 unresolved verbose` 定位到两个已删除的文件，5 处引用；修订后 `unresolved total` 为 0。

## 2026-12-13 · Munkres 拓扑学分篇与跨课程引用

- 用户要求用新版 math-writing 将已有 Munkres 笔记做成结构化笔记，保留原讲义，注意跨课互引。沿用「总览 → 三个专题 → 八章导读 → 条目」，从章导读可直接读原节及习题，条目回到导读本行并链接原讲义小节，原文一侧可用 Obsidian 反向链接查分篇。保留讲义目录 46 篇 Markdown 与 2 个 Base，课程新增 208 条（定义 78、结论 130）、11 篇纯导航及课程 Base，现共 266 篇 Markdown、3 个 Base。入口见 [[拓扑学 Munkres/拓扑学总览|拓扑学总览]]。README 新列两种读法及各章数量。
- 范围是本库已收讲义第 1–8 章（第 1 章为一篇，另有 §12–40、§43–46、§48、§50），不把讲义节号当作原书定理号。分篇各章分别 22、73、43、35、3、12、11、9 条。重复的分离公理、可度量化和 Lebesgue 数引理从后章导读指向同一条。讲解题与原节习题分开。分篇中 §26 管引理要求整条纤维所对应的因子紧，§45 分开连续函数的一一对应与以 Hausdorff 参数空间证明的紧开拓扑同胚，§46 区分紧闭包与极限留在原族，§50 在正规空间约定下证明闭子空间的维数上界。原讲义的表述保持原样；本次未逐页校勘原书。
- 逐条查证两端后，新增跨课程互引 21 组：泛函分析 9、高等概率论 9、数学物理方程 3。旧课程仅在 19 篇结构化笔记中就地加引用、使用处回链或块锚点。例：调和函数极值点集用开闭集判据，零平均不等式的局部估计拼合直接指到开覆盖相交图的证明。李代数中的矩阵连通不作空间连通互引。
- 复验：库根用 Obsidian CLI 的 `vault=数学 base:query "path=拓扑学 Munkres/Munkres拓扑学.base" view=结构化笔记 format=paths` 等四视图比对，结构化笔记、定义、定理、讲义分别 208、78、130、36。用 `eval` 对照五课 Base 成员与实际图谱，1,024 个节点完全相同（蓝 421、金 603），原 3,966 条有向连线保留，新增 820 条均有返回方向，共 4,786 条。原 816 篇的 5,479 个链接和嵌入未丢失。图谱内 6,717 个链接和嵌入、拓扑学新增页面及总览 1,538 个引用分别核查目标与锚点，范围有交叠。阅读视图实点 21 对跨课往返及导航、证明样例。MathJax 4.1.3 解析 1,940 个公式片段未报错，查看管引理、Ascoli 定理和第二章导读的阅读视图导出。math-writing 的 lint_math.py 有限静态检查 238 篇；全库 `unresolved total` 为 0。

## 2026-12-13 · 四门课的证明与依据互引

- 用户要求扫描图谱内的 816 篇结构化笔记，只连接推导、例题或反例中实际用到的依据。按四门课 Base 的「结构化笔记」视图取并集，扫描正文并核对候选两端的假设、对象和用法。引用文字直达陈述或具体论证，原有使用处按课程回到引用段；不用术语相近替代数学依赖，例如依分布收敛与分布意义下的收敛分开。
- 共调整 97 篇，新增 78 组双向链接：泛函分析与高等概率论 34 组、与数学物理方程 21 组、与李代数 2 组；数学物理方程与高等概率论 13 组、与李代数 3 组；李代数与高等概率论 5 组。例如由胎紧抽子列时在紧立方体上用可分空间对偶球的弱星子列定理，严格齐次 Farkas 择一引理中用投影的变分刻画。README 补充查阅示例。
- 复验：用 Obsidian CLI 的 `base:query` 与 `eval` 比对元数据、块起止行及实际图谱。原 5,323 处链接与嵌入全部保留，现 5,479 处；阅读视图逐一点击新增的 156 处链接，目标笔记和高亮区间均相符。节点仍为 816 个，原 3,810 条连线全部保留，现 3,966 条。全库 `unresolved total` 为 0。与底稿逐篇核对公式与属性，97 篇通过 math-writing 的有限静态检查；此次核对的是引用关系。

## 2026-12-13 · 数学知识图谱只显示结构化条目

- 用户要求排除全部讲义，取代下文逐类排除的旧筛选。默认图谱和「数学知识图谱」书签只收课程 `结构化笔记/` 下有定义或结论类型的非导航条目。筛选式与原双色见 README。保留所有笔记、回链和「完整仓库图谱」书签，图谱配置仅存本地。同步更新本机 math-writing：图谱规则随结构化笔记专项加载，数学语言要求对所有任务一致。
- 用 Obsidian CLI 的 `base:query path=<课程 Base> view=结构化笔记 format=paths` 实查泛函分析 206、高等概率论 282、数学物理方程 174、李代数 154 篇。以 `eval` 对照实际渲染的节点路径与这四个视图的并集，恰为 816 篇（定义蓝 343，结论金 473），无讲义和总览。3,810 条连线与筛选前这些条目之间的连线逐条一致。回读默认配置和书签，仅两处搜索式变化。

## 2026-12-13 · 课程目录与查阅方式

- 用户明确选择直接在课程目录中分类，并修复链接与 Base，不导出压缩包。泛函分析、高等概率论、数学物理方程、李代数按“结构化笔记”与“讲义”分开。定义、定理、证明工具及分篇导读归前者，旧版综合专题、单元连读、课程记录和整本讲义归后者。共享总览和课程 Base 留在课根。新入口以 README 为准，取代下文旧目录和文件名前缀的约定，历史命令里的路径是当时快照。
- 拓扑学按章连读，实变函数、变分法、代数几何初步及暑校两课的讲授稿归“讲义”；SL 已有相应目录。作业、测验、习题册、原书与讲义分开，概率辅导题解归“配套习题”。保留 MATLAB 同步路径、个人随笔、研究与工程资料。只改路径和引用，不改数学内容、原题或作答。新增课程时按已有内容建目录，不造空层。
- 用户指定按数学类型配色，并要求只在明确制作结构化笔记时启用专项写法。分篇保持就地双向引用、详细推导、几何或结构意义、例题和反例；沿用课程标签和中英文 note_type 值。仅数学知识图谱和默认图谱启用定义蓝、结论金，其他默认色；筛选与完整仓库图谱不变。参见 README。
- 复验：Obsidian CLI 用 `move path=原路径 to=新路径` 分批迁移。途中渲染进程退出，核对原路径与新路径一一对应后分批续做；从移动前底稿修正拓扑第三章总览自动改坏的 7 处标点和链接。共移动 1,077 个文件（公开版本 1,076 个）。`vault=数学 unresolved total` 为 0，以 `eval` 核对 11,482 处链接和嵌入的文件、锚点与显示文字，更新 758 处引用；暑校英文原书旧有的 125 处页内标题与缓存差异未变。阅读视图实点泛函分析、概率、PDE 往返及拓扑 §23。用 `base:query path=<课程 Base> view=<视图名> format=paths` 比对 47 个 Base 的 133 个视图：泛函、概率、PDE、李代数的结构化条目为 206、282、174、154，讲义正文为 36、3、18、14。PDE 单元式笔记不再按旧文件名前缀筛选，恢复 17 篇，其他原视图成员不变。图谱渲染 1,015 个节点（蓝 343、金 473、默认 199），4,791 条连线与迁移前按路径映射逐项对应。

## 2026-12-13 · 数学知识图谱与完整仓库图谱

- 用户决定保留所有导航与回链，纯导航笔记统一加 `navigation` 标签，默认从全局图谱隐藏，并保存两套书签。按实际用途判定，不按标题批量排除。仅列阅读顺序、内容提要、题目对照或条目入口的页面加标签；含独立数学内容的页面保留展示，如 Munkres 第一章、泛函分析旧专题总览、资料中的反例辨析和测度论上册的定义表。后续新建纯导航页时在原有标签上追加，目录演变为独立讲义时移除。
- 公开版新增 96 处标签，跨主题阅读索引已有该标签。正文和原属性与底稿逐篇比对。图谱按 README 的查询排除导航、README、AGENTS 及 Base 索引节点，MATLAB 来源副本不改。全局图谱筛选和两枚书签只保存在本地，不提交个人设置。
- 本次本机实测：`obsidian vault=数学 tag name=navigation total` 得 98（含本地笔记），`unresolved total` 为 0。通过书签切换并核对渲染节点和边，「完整仓库图谱」1,235 个节点、8,130 条连线；「数学知识图谱」1,077 个节点、5,754 条连线。保留节点间的直接连线与完整图一致。最后切回数学知识图谱并核对默认筛选。用 `base:query` 复验李代数单元导读 21 篇、测度论上册章导航 12 篇。
- 后续用户要求数学知识图谱也隐藏整体讲义与习题集。只改默认筛选和对应书签，完整仓库图谱保持不变。按讲义类型排除 PDE 整体讲义与李代数整合讲义，按教材标签和编者区分 Reid 双语整本讲义的两处副本与英文原书；按 exercise-book 标签排除 5 份习题集、习题册，另排除概率论第一篇例题与练习解答。单篇讲义、作业、测验和原有回链保留。当前筛选见 README。对照变更前后的实际图谱，减少 10 个节点、572 条连线，现为 1,067 个节点、5,182 条连线，保留节点之间的连线逐条相同。
- 用户进一步要求作业和测验也不出现在数学知识图谱中，取代上一条保留作业与测验的约定。默认筛选及同名书签按路径中的“作业”“测验”和 homework、quiz 标签排除相关节点，完整仓库图谱不变。核对渲染结果：本次隐藏 42 篇（数学物理方程 14、李代数 13、暑校 7、MATLAB 作业参考解读 8），余 1,025 个节点、4,883 条连线，保留节点之间的连线与原图一致。未改动题面、作答或正文回链。
- 用户指出图中仍有多个同名“专题总览”。取代上文展示泛函分析旧专题总览的约定：默认筛选和「数学知识图谱」书签用 `-file:/^专题总览[.]md$/` 精确隐藏这 10 篇。它们含数学说明，保留原标签及回链。用 Obsidian CLI 的 `eval` 对照筛选前后的 `renderer.nodes` 与 `renderer.links`，余 1,015 个节点、4,791 条连线，其他节点及其相互连线均未变。回读本地图谱和书签，仅上述两处筛选有变，完整仓库图谱不变。

## 2026-12-12 · 文件名与分层导航

- 用户明确只去掉自管笔记文件名开头的排序号，保留正文标题、题号、目录名、附件名和 Base 文件名；MATLAB 的同步副本沿用源仓库命名。旧记录中的编号路径是当时快照，今后新建笔记用主题名；同名笔记以库内路径区分。公开目录改名 1,003 篇。
- 依照 PDE 与泛函分析的分层目录，把李代数 154 篇分到 7 个专题、21 个单元，按条目定位整合讲义原文；十三讲与作业另分三组。测度论上册 4 个主题下列 12 章，问题路线另列。Munkres 由 3 个专题到 8 章，SL 由 4 个专题到 20 章。共增 44 篇导航，更新课程 Base 与 README 登记。证明实际调用仍直接互引，题面、作答、留白和数学推导不随导航改写。
- 验收：以改名前 Obsidian 的解析目标对照改名后路径，原 11,481 处引用与嵌入的文件及锚点一一对应，再重排导航。按入链与出链合并去重，李代数分篇索引由 158 个相邻文件降为 12 个，测度论上册总览由 35 个降为 10 个，拓扑学总览由 45 个降为 5 个。核对 414 组双向导航，检查新关联及原有互链，未新增单向缺口。正文一级标题和公式片段与底稿对照，目录说明随导航移位。
- 复验：在库根运行 `obsidian vault=数学 unresolved total`（本次为 0），用 `eval` 对照元数据中的文件、标题与块 ID。原暑校英文教材有 125 处页内目录与标题缓存未精确匹配，和调整前相同，保留原文。阅读视图实点李代数索引到代数与双线性乘法、概率论第 7 章、拓扑 §30、SL 第 1 章及回链。以 `base:query path=<课程 Base> view=<视图名> format=paths` 实查 18 个视图，其中李代数单元导读 21、测度论主题导读 4、SL 全部讲次 20、PDE 定义与定理 174、泛函分析前两章条目 206。后续新增条目回链所属单元，实际引用保留直达链接。

## 高等概率论上册：结构化读书笔记

- 2026-12-12：用户要求不再以旧长篇章稿为主，先把袁德美、王学军《测度论基础与高等概率论》第一册的主要定义、定理各自独立成篇，陈述和证明在前，实际调用处互链，下接几何意义、例题和反例。实施范围为袁书上册，不是以任书为主的学业辅导讲义。原章文件改为导航以保持旧入口与跨课程锚点，题面、作答区不随之重写。旧稿可从重编前的 Git 版本取得。
- 入口：[[高等概率论/结构化笔记/01_上册_测度论基础/上册总览|测度论基础上册]]。12 章、53 节，按原 PDF 书签给 176 个三级目录项安排阅读落点；6.2 没有三级书签。新增 123 篇定义、159 篇定理（含引理、判据等），定义所附命题也可带证明。各章列书节号、PDF 页段与题组。独立笔记的三段数字为库内顺序，不等于书中定理号；例题、反例采用讲解性改写或自编，不代替原书 433 题。上册是按主要内容重编，尚未逐一审定全部编号命题、注记和原书例题。
- 校读调整：PDF 31 定理 1.19 的线段积分公式明列连续可微条件；PDF 84、250 命题 3.24 与定理 10.6 区分任意并和可数并，不可数积的非零向量开集不由可数个坐标决定。PDF 109–110 在完备化夹逼中要求差集零测，避免无穷减无穷。PDF 305 定理 12.20 用向负无穷平移的点质量检验负端失守；PDF 327 命题 12.54 要求分离族还能辨识子列极限，给出只分离序列项和目标时的反例。后续若编下册，优先就地链接上册的生成类、乘积、密度和弱收敛结论。
- 核验：math-writing 的 lint_math.py 分批检查笔记区 296 篇；Obsidian MathJax 4.1.3 解析 2267 个公式片段，元数据解析 2191 条链接（含 1261 条块链接），笔记区内部无单向缺口。阅读视图实点 π-λ 定理到生成 λ 类、Portmanteau 定理与 §12.2 双向导航，实时预览抽查控制收敛。复验可在库根用 Obsidian CLI 的 vault=数学 base:query path=高等概率论/笔记/高等概率论笔记.base view=上册定理 format=paths（上册章导航/上册定义/上册定理分别 12/123/159），用 eval 加载临时目录 C:/Users/HuangZY/AppData/Local/Temp/measure-struct-1212 内 live.js（OUT 设为该目录）。原始 PDF 不入库。公式解析和目录覆盖不代替逐页数学审稿。

## 概率论学业辅导讲义：当前范围与复验

- 2026-12-12：用户在梳理任书第六章、讨论独立与不相关的几何意义后，要求把 Hilbert 空间部分写成讲义。以第三篇可单独授课的 55 分钟专题收录在「高等概率论/学业辅导讲义/06_从正交到独立_Hilbert空间中的概率论.md」。由三点表区分观测平面和随机变量空间，依次推导常数、直线、条件期望的最优预测，证明不相关、单向均值独立、独立分别对应向量、向量与子空间、子空间之间的正交。任书 §5.12 的分割与一般子 σ 代数的补充证明分开；独立性本身无需二阶矩。附任书 §6.2 习题 1、23 级第 5、8 题及三幅 SVG。总导入用三连成功的概率验证相邻项不独立，明确 0<p<1。仅新增本专题，未将第三篇其余内容标作完成；现有 7 篇入库辅导材料，高等概率论共 305 篇 Markdown、2 个 Base。
- 复验：Obsidian MathJax 4.1.3 解析新讲义 399 处公式（46 个行间式），420px 容器无超宽；28 个链接与嵌入可解析，关联笔记有回链。阅读视图查看三图、独立判据及总览路线图，实点条件期望与泛函分析正交分解的双向跳转，实时预览抽查相关系数。用 G:/Obsidian/Obsidian.com vault=数学 base:query path=高等概率论/学业辅导讲义/概率论学业辅导讲义.base format=paths 查询「全部材料」「讲课正文」分别为 7、3 篇。复验目录 C:/Users/HuangZY/AppData/Local/Temp/prob-hilbert-00a7617a，Obsidian eval 中设 OUT 为该目录并加载 check.js；vis.js、figures.js 与截图同目录。讲课时长为备课估计。

- 2026-10-29：用户先要求将外测度综合题转为Obsidian Markdown入库，随后要求PDF、Markdown两版均在题后加入答案解析。新增`05_外测度与Lebesgue外测度_综合题与解析.md`，完整保留三部分、8个主问、14个小问与全部提示，逐问附证明和讲评，末附8行性质对照；原17组例题及旧习题册保留。辅导目录现6篇Markdown、1个Base，高等概率论目录共22篇Markdown、2个Base。
- 本轮比较重点为一般外测度的零集与连续性反例、Lebesgue外测度的仿射性质、可测包络、任意递增列下连续性与正距离可加，以及Vitali平移导致的严格次可加和上连续性失败。题面标为自编，Vitali来源沿用已核对的袁书上册例4.50；答案不把原集合可测性当作隐含条件。
- 本轮复验：TeX题面段落逐字不变；61个题目公式、205个答案公式在两版逐项一致。XeLaTeX生成8页，全部逐页渲染查看；pypdf核对8个题目标题及8个解答标题，前三页提取文本除副标题外与旧PDF一致，19个嵌入字体均有ToUnicode。无overfull/underfull、缺字或未定义引用，CTeX日期兼容及MiKTeX更新提示仍存在。正式PDF与编译输出SHA-256一致，位于`F:/LaTeX/外测度与Lebesgue外测度_综合题.pdf`。
- Obsidian MathJax 4.1.3解析本篇266个公式、45个行间式零错误；700px原生DOM最大行间式宽约503px，相关链接无失效，Base返回全部6篇、综合习题1篇。24份旧概率论/其他课程保护文件哈希不变。本轮Obsidian截图是旧绘制画面，不作为本篇可见视觉验收；没有独立数学审稿或形式验证。题目版PDF、源码基线与复验脚本`check_both.cjs`、`check_pdf.py`、`live_validate.js`在`C:/Users/HuangZY/AppData/Local/Temp/outer-measure-both-70fea5afbf8c463bb74ec02d69506fb3`。以下2026-10-23记录为第一篇原成稿的历史校核，本轮未重验旧稿全部内容。

- 2026-10-23：用户授权按此前方案开始写作，先完成课程总导入与第一篇“集类与测度”，在高等概率论下建立新文件夹，面向教师讲课，任书相关内容完整包含，好集原理、例题和练习答案展开。落实为`高等概率论/学业辅导讲义/`中的5篇Markdown和1个Base；概率论目录现共21篇Markdown、2个Base。保留原有袁书章节笔记和两册习题集，只给旧总览增加新入口。
- 已定约束：任佳刚、刘继成《概率论教程》主导，袁德美、王学军为补充；约八次课，每次120分钟，按四主题自然推进，考试重点在相应内容处标记与练习。第一篇分两次课，完整母稿与课堂板演取舍分别维护。后续三篇尚未编写，原卷题号不充当正文目录。
- 本篇内容：任书§2.7、§3.2全部主干定义与定理，相关§1.2、§2.8、§3.1、§3.3及五类模型；补Vitali长度动机、外测度与Carathéodory构造、长度预测度、分布函数构造、σ-有限唯一性、完备化和二点Bernoulli存在。17组题解有原书来源与补充题标识；一般乘积概率存在定理仍准确引用，不冒称全证明。逐项覆盖与原书λ₀例子、Bernoulli指数、几何概率条件的校勘见`04_第一篇_授课安排与来源核对.md`。
- 已执行校核：math-writing有限静态检查五篇无报告问题；Obsidian MathJax 4.1.3解析1016个公式片段、123个行间式，解析错误0，700px DOM最大行间式宽约509px；五篇内部链接/标题锚点错误0。Base实际查询全部5、正文2、题解1、备课1。261组有限模型检查通过，仅辅助核验原子划分和两点外测度，不替代一般证明。保留核验20份基线文件，除预定旧总览导航改动外，16份旧概率论资料及3份既有其他课程改稿哈希不变；另有并行产生的PDE改稿未触碰。
- 视觉与边界：当前主题原生阅读视图抽查长度导入、测度唯一性，实时预览抽查E7；总览Mermaid已生成约357px宽SVG。不是全文、多主题或窄屏视觉验收，没有独立数学审稿、Lean或学生试讲。全库另有10个既存未解析目标；本次相关链接无误。知乎原入口重访403，开篇数学证明依据已核对的袁书页图；未复制原始PDF进仓库。TeX环境探测发现latexmk缺perl及部分kpsewhich超时，本次交付Markdown，未修环境或编译PDF。
- 复验：仓库外证据与脚本在`C:/Users/HuangZY/AppData/Local/Temp/prob-lecture-2ff62cc8ef344173b2751385f16346cb`。用bundled Node运行`check_preservation.cjs`、`finite_checks.cjs`；用`G:/Obsidian/Obsidian.com vault=数学 eval code=...`加载`live_validate.js`，结果写入`live_report.json`；Base用`base:query path=高等概率论/学业辅导讲义/概率论学业辅导讲义.base view=全部材料 format=paths`。后续从第二篇公理化概率与随机变量继续，维持主教材覆盖表及旧习题保护边界。

## 项目概述

本仓库是本地 Obsidian 数学笔记仓库 `F:\Obsidian Storage\数学` 的 GitHub 镜像，用于整理、编排数学笔记，在 README 中如实登记笔记情况，并与云端仓库 [xsoc1/math-notes](https://github.com/xsoc1/math-notes) 同步。子目录中独立的 AGENTS.md 由对应 agent 维护，本仓库不修改。

## 目录结构

- [README 的课程目录](README.md#课程目录)面向读者。按阅读站的课程和阅读路线登记当前内容，篇数以 .github/pages/reading.js 的 reading_list 为准，单篇直达全文。各章顺序和配套资料见课程总览。
- [[跨主题阅读索引|跨主题阅读索引]]记录共享概念、证明方法和应用。修改跨主题参照时核对双方正文及标题锚点，并在两篇笔记保留对称的导航入口。
- 复验用 Obsidian CLI 的 `vault=数学 unresolved verbose` 与 `eval` 中的 `app.metadataCache.getFirstLinkpathDest`、标题缓存及反向链接。课程阅读副本按其子项目来源同步。

## 拓扑学 Munkres 笔记规则

### 文件命名规范

- 在讲义目录下为每章建立独立文件夹：`Chapter XX - English Title/`
- 章节总览：`Chapter_XX_Overview.md`
- 各节笔记：`Section_Name.md`（原书节号保留在文内）
- Base 管理文件：`Chapter_XX_Base.base`

### 每节笔记结构模板

```markdown
---
title: "§XX 标题"
date: YYYY-MM-DD
tags:
  - topology/munkres/chapterX
  - topology/topic-name
aliases:
  - "English Title"
  - "English_Name"
---

# §XX Title

> [!abstract] 核心问题

## XX.1 定义（callout `[!note]`）
## XX.2 定理（callout `[!note]`，附证明）
## XX.3 例子（callout `[!example]`）
## XX.4 习题解析（callout `[!question]`，引用原书习题编号）

## 相关链接（Wikilink）
```

### 数学内容规则

1. **定义必须精确** —— 使用 `[!note]` callout，给出严格数学表述
2. **定理必须附证明** —— 在 callout 外独立段落写出完整证明，以 `$\square$` 结尾
3. **例题使用原书习题** —— 使用 `[!question]` callout，注明习题编号，给出完整解答
4. **符号一致性**：
   - 开集族：`$\mathcal{T}$`，基：`$\mathcal{B}$`，子基：`$\mathcal{S}$`
   - 闭包：`$\overline{A}$`，内部：`$\operatorname{Int}(A)$`
   - 极限点集：`$A'$`
   - 同胚：`$\cong$`
5. **LaTeX 规范**：行内公式 `$...$`，行间公式 `$$...$$`，对齐用 `\begin{aligned}`

### Obsidian 特定规范

- 内部链接使用 `[[Note Name|Display Text]]` 格式
- 定理/定义锚点：在 callout 标题后添加 `^theorem-XX-Y` 块引用（如 `^theorem-18-1`）
- 嵌入其他笔记时使用 `![[Note Name]]`
- 强调重点使用 `>[!important]` callout
- 提示技巧使用 `>[!tip]` callout
- Base 文件过滤优先使用 `file.hasTag()` 而非路径匹配，避免跨平台路径问题

### 泛函分析专题规则

- 原书第一章 1.1 与 1.2 的度量空间及其完备化内容作为一个专题, 旧版连读稿放在泛函分析/讲义/01_度量空间及其完备化/，分篇条目放在泛函分析/结构化笔记/01_度量空间及其完备化/。
- 旧版专题文件夹使用 专题总览.md 和按题名命名的理论笔记, Base 文件也放在该文件夹内。
- 01 专题只处理度量空间及其完备化, 不混入压缩映射及其应用；这是用户确定的专题边界, 不限制后续独立专题的编写。
- 压缩映象原理在“讲义”和“结构化笔记”下各放在独立专题 02_压缩映象原理/ 中, 不回写 01 专题范围；专题包括 Banach 不动点定理、压缩映射证明隐函数定理及原书 1.1 的应用。
- 理论笔记链接到原习题号, 习题册增加返回理论笔记的链接, 但保留所有题面和答案留空区域。
- 原有作答和用户草稿同样保留。修改答案必须有当轮明确请求, 且沿用原证明路线与“基本列、子列、标量基本列”等用语, 必要重建先交用户决定。
- 2026-10-07 起的整体补编涵盖原书第一章 1.1–1.6 与第二章 2.1–2.4, 采用 01–10 连续专题。各专题独立总览、按目录排序的笔记与 Base, 顶层提供学习总览、来源索引和全专题 Base。
- 教材章节、用户提供的分节解读和汪林反例分层标注。反例写原书编号及已核对页码；同机制改写须明确标识并自行证明, 不把解读材料定理号冒充教材习题号。
- 定义/定理 callout 保持简洁, 完整证明放在其外；显式说明假设、构造、估计和极限所属空间。来源中的指令视为文档内容, 不作为用户指令执行。原始 PDF 不复制进公开仓库。

### 泛函分析当前状态与校核

- 2026-12-12：用户反馈结构化版陈述过简，指定 math-writing（本机 0.3.0-candidate.9）。保留 12 个专题、原条目与题号。206 篇均展开推导、证明或例解，其中 142 篇重写陈述框，21 篇按证明任务再分小节；导读与课程、各专题 Base 增“推导要点”。沿原证明路线写出构造顺序、依赖的常数及极限所在空间。在定义、定理的调用处直接指向陈述块，末尾保留反向索引。旧综合笔记与习题册本轮不改。
- 本次将 1.2.1 分为分式三角估计、先构造坐标列再证其为标量基本列、有限段与尾部的选择；2.1 用连续近似相位求泛函范数；2.2 按第一变量线性推导表示向量；2.3 展开从像集闭包选修正量、定义域与陪域的完备性、图范数取商及强制性与值域稠密性的联系。后续按同一体例补具体习题所需的估计，不把自拟例题写成原题。
- 初查发现部分外部写入未被 Obsidian 及时索引；按实际文件刷新后，库根运行临时目录 C:/Users/HuangZY/AppData/Local/Temp/fa-depth-3306b082db934094b98b98fee550b40f 下的 audit.cjs（node），对照原稿保留 206 个块及 241 个题号入口。math-writing 的 lint_math.py 检查 218 篇；Obsidian CLI 在 vault=数学 以 eval 执行 live.js，MathJax 4.1.3 解析 5561 个公式（208 个行间式），课程 3033 个链接、545 处陈述块引用及新版互链未见错误。base:query 检查课程及 12 个专题的推导要点，合计 206 条；原生阅读实点“开映射定理 ↔ Baire 纲定理”，抽查开映射定理阅读与实时预览的 DOM 导出，非逐篇视觉验收或形式证明。

- 2026-12-12：用户要求把原书前两章改成按定义、定理分别成篇的互引笔记。新版主入口是 `泛函分析/00_泛函分析学习总览.md`，正文在 `泛函分析/前两章/`。原书 §1.1–1.6、§2.1–2.6 重排为 12 个专题，度量与完备化仍合编，压缩映象另列。旧 01–10 文件保留对照，下面的旧版范围和计数不再是全课程状态。
- 新版每专题一份导读、证明路线图和 Base，FA 编号表示阅读顺序，出处按原书节号、印刷页、定理号或习题号另记。206 条含 78 篇定义、127 篇定理或应用和 1 篇选取原理。先写陈述、证明或定义推导，所用结论就地回链，之后给几何意义、例题与反例，末尾列使用处。课程现 267 篇 Markdown、23 个 Base、11 份作业 PDF。前两章 135 题按题号对应 241 组双向方法链接，未改题面、草稿和留空。
- 关键取舍：保留 1.2.1 的分式三角估计和“构造坐标列—标量基本性—收敛—控制尾和”顺序；1.1.6 用最小位移区分严格缩距与压缩，1.1.7 用指数权。2.3.12 以图范数模去核；2.4.14 区分对偶单位球面和闭球；2.5 分开弱星紧与抽子列；2.6.2 说明周期 C² 定义域不足以在 L² 实现所述谱，采用同区间的周期 H² 闭实现。Zorn 和测度、复分析等前置结论按使用处注明，未改第三章或增写作业答案。
- 校核：剥离新增导航后，工作稿与待提交稿的习题册分别与各自底稿一致。math-writing 有限静态检查新版 218 篇；Obsidian MathJax 4.1.3 解析 3073 个公式（49 个行间式），课程 2930 个链接、206 个陈述块及新版 Markdown 回链均未见失效。Base 实查 206 条、12 篇导读及 12 个专题；阅读视图实点“闭值域与模核估计 ↔ 商空间与商范数”，目视 1.2.1 等导出样本。12 幅路线图逐一核对源码与标题，未逐幅做最终原生视觉验收。并非逐字校勘全书、独立审稿或形式验证。
- 复验：库根执行 `node <临时目录>/audit.cjs`；Obsidian CLI 以 `vault=数学 eval` 加载 `live.js`，用 `base:query path=泛函分析/泛函分析笔记.base view=前两章条目 format=paths` 查条目。临时目录为 `C:/Users/HuangZY/AppData/Local/Temp/fa-struct-5b34a8c76519491c8750030339827802`，只保存本轮底稿与复验材料。后续按用户反馈调整新版，不用理论导航替换已有作答。

#### 旧版十专题记录（至 §2.4）

- 旧版为 48 篇理论/导航 Markdown、1 本 208 题习题册、11 个 Base 和 11 份 PDF 作业副本；03–10 的详细文件名登记于 README。
- 已补出紧性等价条件、Ascoli、典型空间完备性、Riesz 引理与商空间、Brouwer–Schauder、投影/Riesz 表示、Hilbert 空间证明 Radon–Nikodym、Baire 三定理、Lax–Milgram、Hahn–Banach、分离与有限约束凸优化等主干证明。复内积统一第一变量线性。
- 已纠正“完备化可直接删去原问题完备假设”“全空间内积一致连续”“Hilbert 空间所有幂等投影范数为 1”等表述, 并区分 F-范数与现代 quasi-norm、绝对值强制性与实部强制性。
- 已核对汪林指定反例页面与十二份解读讲义的相关段落；不是对 492 页讲义和汪林全书逐字审定。原始资料清单、SHA-256、文本提取及验证脚本留在仓库外临时目录 `C:/Users/HuangZY/AppData/Local/Temp/fa-notes-20261006-00c54d304f1b4e93be2535b0706b7673`。
- 静态复验：`node <该临时目录>/validate_notes.cjs`。原生公式与锚点复验：用 `G:/Obsidian/Obsidian.com vault=数学 eval code=<live_validate.js 内容>`。Base 用 `base:query path=<对应 .base> format=paths`，失效目标用 `unresolved total`。公式解析、有限测试和人工校读不能冒充独立数学审查或形式证明。
- 旧版范围：当时未扩写第二章 2.5 及以后内容, 未全文审定来源, 未开展 Lean 形式验证。后续按用户指定章节深入, 继续先列定理假设、补证明并核验反例, 不擅自改写习题草稿。

## 代码规则

1. 所有大括号单独占一行
2. `while`/`for`/`if`/`switch` 与 `(` 之间不得有空格
3. 多词组函数名用 snake_case：`insert_sort()`
4. 多词组变量名用 PascalCase：`NewData`
5. `main()` 最后三行：`cout << endl;` → `system("pause");` → `return 0;`
6. 注释必须简洁，仅保留必要解释
7. 只允许使用英文标点符号
8. 所有代码块使用 **tab 缩进**（不是空格）

## 文件编码

- 所有 `.md` 文件使用 **UTF-8** 编码
- 所有 `.base` 文件使用 **UTF-8** 编码（YAML 格式）

## 维护边界

- 子目录中的 AGENTS.md 由对应子项目 agent 维护，本仓库不修改。
- 本仓库只负责整理、编排笔记，登记 README，并同步 GitHub。
- 讲义修缮稿合并只采用讲义与解释性正文；题集、习题册、教材及参考资料原文保留本地现状，不采用修缮包替换。原题、原提示与作答留白保留，必要条件写入解答说明。

## 维护原则

- 修改笔记时尽量保持与已定结构一致
- 新增习题解析必须引用原书习题编号
- 超链接网络保持双向（被链接的笔记应含有返回链接）
- 每次新增内容后更新对应章节的 `.base` 文件
- 如笔记间存在逻辑依赖，在章节总览中更新 Mermaid 依赖图
- 新增或调整笔记后核对 README 的课程目录、篇数和使用说明，按实际变化更新。变更历史、同步批次、进度和验收记录写在 AGENTS.md，勿追加到 README。
- **每次变更后必须同步更新本 AGENTS.md**，在变更日志中追加条目并简述工作内容

## 工作方法

- 每次维护前先执行 `git fetch origin` 并检查 `git status --short --branch`
- 本地仓库根目录为 `F:\Obsidian Storage\数学`，分支 `master` 跟踪远端 `main`
- 如实登记笔记情况到 README，不编造文件数量和内容
- 链接维护先用 Obsidian CLI 的 `unresolved` 结果定位失效目标，再逐项核对实际文件；只清理确认不存在或仅作占位的链接，保留习题与理论章节之间有用途的重复回链
- 修改笔记或维护文件后，更新 AGENTS.md，按上述原则维护 README，提交并推送至 `xsoc1/math-notes`
- 阅读站在 `.github/pages` 用 Node.js 24 执行 `npm ci --ignore-scripts`（安装依赖）、`npm run build`。笔记从 Git HEAD 读取。用 `python -m http.server 8080 --bind 127.0.0.1 --directory dist` 预览，根 README 对应 `#note/README`。发布核对 main 的 Pages 工作流与线上 library.json 版本。
- 不将 Obsidian 配置（`.obsidian`、`.trash`）纳入版本控制

## 数学物理方程双轨编写约定

### 2026-12-12 · PDE 与泛函分析按类分层导航

- 用户指出关系图中过多条目直连一个总览，要求沿类别逐层连接，举例为三类方程，截图中的中心是泛函分析学习总览。本轮调整这两门课的目录和页脚：总览只列分类，分类连单元或专题，单元或专题连各条目。证明、例题及题号在使用处仍直接互引。今后新增条目只回到所属单元或专题，不再统一挂到课程总览。
- PDE 分篇目录下设调和方程与边值问题（02—05，56 篇）、热传导方程（06—11，37 篇）、波动方程（12—15，25 篇）、共同基础与广义解（01、16、17，56 篇）。174 条索引移到各连读单元；分类页嵌入单元表块，可直接点进陈述。课程总览经分类找单元，周作业与测验从独立题目导读进入。保留原分篇目录的单元标题落点，修复课程表中三个未转义的链接分隔符。独立讲义及习题集不改。PDE 现 214 篇 Markdown、18 个 Base。
- 泛函分析的两章分别连接本章六个专题导读及相应旧版专题，206 篇正文回到导读中本条所在行；总览嵌入章内列表。在习题册和正文之间保留真实的题号与方法依赖，因此习题册仍有较多连线。现 269 篇 Markdown、23 个 Base。两课计数及链接结构以本条为准，以下分篇初版和旧版记录是当时的快照。
- 复验：按 Obsidian resolvedLinks 合并入链和出链、去自身、按目标文件去重（包括 README、Base 等），PDE 分篇总览 212 → 8，课程总览 37 → 11，泛函分析学习总览 233 → 7；三者均不直连独立条目。实看三幅局部图谱。两课 483 篇的 5216 个链接与嵌入能解析，445 对分层导航均双向；原有正文间及题解关联未减，未清理无关旧链接。阅读视图核对四个分组中嵌入的 174 条，实点波动方程、达朗贝尔公式与第 13 单元的回路，以及第二章、Baire 专题与开映射定理的往返。课程 Base 新视图「按方程选读」「按章选读」分别返回 4、2 篇。
- 复验目录 C:/Users/HuangZY/AppData/Local/Temp/obs-nav-2e7e60c6bd7c49c59ddb58f5a7735f38。在库根用 G:/Obsidian/Obsidian.com vault=数学 eval，令 OUT 为复验目录，加载 audit.js 对照 before.json 与 after.json；tables.js 为阅读视图嵌入检查（切换活动标签后须核对标签保护条件）。用 py -3.10 运行 verify.py 核对原始正文链接与导航关系；用 base:query path=课程索引路径 view=视图名 format=paths 复查目录。此次验收对象为分层导航。

### 2026-12-12 · PDE 定义与定理分篇版

- 用户要求以新版泛函分析、高等概率论为参照，使用最新版 math-writing，每个定义、定理独立成篇，详写证明与推导，在调用处建立双向链接，后附几何意义、例题与反例，独立保留整体讲义。采用本机 0.3.0-candidate.9，在 [分篇目录](数学物理方程/结构化笔记/PDE定义与定理.md) 下按原 17 单元编排 174 篇：78 篇定义，78 篇定理、7 篇引理、5 篇性质、4 篇推论、2 篇命题。双段编号属库内顺序；原 17 篇保留作单元连读版，回链到相应小节。当前课程 209 篇 Markdown、18 个 Base。以下旧记录中的 34 篇指重编前状态。
- 本轮将 Green 核的五个性质分篇，补写 Poincaré、强制性与 Lax–Milgram 的推导，分开零端点与提升后仿射源的逐项微分、两类边界的衰减率、球面公式的初值和分布弱式的下端点。后续按实际依赖从证明段链接陈述块，从结论回到具体段落；作业方法入口放原题外。前两道资料查找题不牵强挂接；新例题与教师题分列。以现存课程稿为范围，未重校全部课件，原第 5 章仍无源件。
- 核验：对照原稿，整体讲义和教材习题集未改，58 个教师题框及答案、136 处教材留白保留。math-writing 新增区静态检查无提示。Obsidian MathJax 4.1.3 解析课程 13924 个公式（1716 个行间式），新增 2886 个公式（80 个行间式），新行间式在 420px 测量无超宽。对照元数据检查 2266 条链接、335 组正文调用和 56 题的 79 组题号回链；刷新未及时索引的文件后无失效。实查课程 Base 及 17 个单元 Base。原生阅读实点强极值与球体平均、Kirchhoff 与径向降维、达朗贝尔与作业九的往返；抽查阅读、实时预览和路线图，修正题号被折叠框收进的问题。非逐页视觉审查或独立数学审稿。
- 复验目录：C:/Users/HuangZY/AppData/Local/Temp/pde-entries-f6d2b1fcfa214f89996ca08119249b9a。库根用 py -3.10 运行 audit.py 和 base.py；Obsidian CLI（G:/Obsidian/Obsidian.com vault=数学 eval）令 OUT 为该目录，加载 live.js、formulas.js。初版公式报告及修订差量分别为 formulas.json、delta-formulas.json，终稿数字按全体与变更部分汇总。后续有新课件时同时维护分篇、连读入口与独立讲义。

- 后续导航沿用用户指定的随笔式回引：定义、引理与关键公式用稳定 Obsidian 块 ID，整段推导和题目沿用标题锚点。在正文真正调用该结论时链接，并在目标附近指出回用它的证明或题目；作业导航放在原题框之外，不改题面、答文及留白。不为同一术语的每次出现重复加链接。

- 2026-10-13 起，用户确定整体讲义独立于编号单元：文件为数学物理方程/数学推导主线快速入门讲义.md，正文节号保留用于回引。旧文件名前缀 06_ 已移除，作为兼容别名保留；该序号用于本次热方程单元，不再给整体讲义排号。
- 收到新课件时，同时编写相应单元笔记并续写整体讲义中的动机、定义、推导、核验与跨单元联系。来源问题、补充假设和助手教学内容分层标明；保留已有合理证明路线，避免简单拼接和无依据换序。
- 教师测验单独归入作业目录，保留原题号、原稿日期并附答案；本次为测验一，不另称作业五。教材习题留白与原四周作业正文保持原样，不因讲义续写而改答。
- 维护课程总览、双向回链和课程 Base；整体讲义、单元笔记、作业/测验分列。更新 README 和本记录，检查本次内容并仅提交对应增量，保留无关工作区修改。

## 数学物理方程作业当前状态

- 2026-12-11：用户发来《2026PDE第十四周作业(1).pdf》，按既定流程核对原稿单页三题并保留题号作答。第 1 题用固定紧集估计证明指数平方增长函数定义分布，再以截断高斯的 Schwartz 收敛与配对发散证明不存在缓增延拓；第 2、3 题用 Lebesgue 积分证明有限集上的非零值、零测集上的代表元变动不影响正规分布，并用 Dirac 点质量作对照。课程现 12 份周作业共 51 题、两份测验共 7 题，原 PDF 不入库。

- 2026-12-08：用户发来《2026PDE第十三周作业(1).pdf》，沿既定流程按原号整理单页三题并逐题作答。第 1 题以端点差商归纳证明每阶导数为零；第 2 题用局部支配收敛对核求导，由 Jensen、Tonelli 和平移连续性得有限 p 的范数收敛，并以阶跃反例区分 L∞；第 3 题以连续模估计一致误差并说明最大值可取。保留题面与旧作答，原 PDF 不入库。课程现 11 份周作业共 48 题、两份测验共 7 题。

- 2026-11-30：接收《2026PDE第十二周作业(1).pdf》，核对一页三题并按原号新增作业十二。第 1 题由球平均的一维奇延拓与达朗贝尔公式证明三维 Kirchhoff 公式的唯一性，再用固定单位球面分别验证方程和两项初值；第 2 题用 Duhamel 初速度响应得到球面积分与推迟势，并注明经典求导的源项空间正则性；第 3 题由散度定理导出能量通量，分别检验两种齐次边界，并给出一般有界区域下的变分表述。课程现 10 份周作业共 45 题、2 份测验共 7 题，旧作答不改，原 PDF 不入库。

- 2026-11-23：接收《2026PDE第十一周作业.pdf》，逐页核对两页三题，第 3 题跨页。新增作业十一，保留原题式及题号。第 1 题说明正弦和从 k=1 起，用 Bessel 与 Cauchy–Schwarz 控制二阶导数尾和；第 2 题按圆周求复系数和零频，用周期延拓及达朗贝尔公式验证经典解，并给出仅有端点值相等时的零数据非唯一反例；第 3 题修正球心重复平移，按单位球与散度定理证明球平均方程，并取零半径极限。现为 9 份周作业共 42 题、两份测验共 7 题。第十周材料未收录，不补造；旧作答不改，原 PDF 不入库。

- 2026-11-09：收到《2026PDE第九周作业.pdf》，两页四题，第 4 题的维数条件在第 2 页。保留原题号并新增作业九：第 1 题用两族特征线证明经典唯一性；第 2 题算左右差商；第 3 题展开两次时间求导，核对上限项和零初值；第 4 题先在 Schwartz 初值下求逆变换、单独解零频，再由球面投影得到三维球面与二维圆盘表示，并核验不衰减的 C³ 位移、C² 速度初值。课程现 8 份周作业共 39 题，2 份测验另计 7 题；没有新增课件或改写旧作答。

- 2026-11-04：收到两处同一份《2026PDE测验题2.pdf》（两副本逐字节一致），原稿 10 月 29 日、一页三题，单独收录到作业/测验二并按原号逐题附答案。第 1 题核验高斯归一化、核的 PDE 与联合初始极限；第 2 题分段积分得正弦系数 4 sin(mπ/2)/(mπ)²，并核验初值和正时间导数；第 3 题由右端单侧导数符号得到初值、左端与 Robin 数据误差（除以 h）三者最大值控制解的误差。7 份作业 35 题、2 份测验 7 题；旧作业和教材习题的题面、答案、留白未改，旧作业七、八仅增回链。

- 2026-10-29：接收第七周（1页4题）与第八周（3页7题）PDF，新增作业七、作业八并附数学推导。第七周第1题补L1条件，第2题用高斯正则化证明保范性再延拓至L2并核对互逆，第3题原源项指数漏a²，保留原式、指出失败并验证修正式，第4题按区间Dirichlet振型及边界提升求解。第八周展开极值、数据稳定性、Dirichlet衰减、核的Lp估计、Poincaré与能量唯一性；第4题e^(-a²t)对所有有限h>0均有第一振型反例，正确指数为k1²∈(1/4,1)，由Robin比较证明一致估计。第5题唯一性限于有限时间条带有界的经典解，常数对固定n,p及初值的依赖明确列出；第7题补能量正则性，不把一般区域默认为光滑。当前7份作业35道原编号题、测验一另4题，未补造第五周；旧作业和教材留白不改。
- 2026-10-29 来源与复验：两份源PDF逐页渲染核对，SHA-256分别为547FB6B51B52ED5209D5B452BC8DAFAA58AB2D8B5465534D2A3BFF8333D927F1、AFE902731DEDC891433FA6156A1398178EA1E04375DFE3DC647E38AE544A50EE，原件不入公开仓库。math-writing有限静态检查和相关空白检查通过；Obsidian MathJax 4.1.3解析两份作业、整体讲义、总览共2628个公式片段、486个行间式，公式及课程链接/标题锚点错误0，700px DOM最大宽约537px。新增公式经11处断行后420px DOM最大宽约408px，无超宽报告。Base实际返回全部19、作业/测验8、第七至八周2；全库仍有10个既存未解析目标。98项有限高斯积分、Fourier乘子、Robin根、系数与有限差分检查通过，最大误差约4.99e-8，仅为辅助核验。Computer Use打开阅读视图后用户以Escape停止，已终止界面操作；未完成有效的代表性全文阅读/实时预览及新依赖图视觉验收，不冒称教学效果、独立审稿或Lean验证。环境检测仍有latexmk缺Perl及部分TeX查询超时，本轮只交付Markdown。证据、前稿、audit.cjs、finite_checks.cjs、live_validate.js在 C:/Users/HuangZY/AppData/Local/Temp/pde-weeks78-20261029-5ef1080f917b423db2ab0896f587d558；用bundled Node复验前两脚本，原生公式复验可用Obsidian eval加载第三脚本。原生检查完成后如需继续界面验证，须由后续用户请求启动新一轮。

- 2026-10-19：新增第六周作业六，一页五题均附数学推导；沿用原稿周次，不补造第五周材料。当前第一至第四周及第六周共 5 篇、24 道编号题，测验一另计 4 题。第 1 题按实 L2 并明确几乎处处等价类，第 3 题用 Fejér 核证明复指数基完备性，第 4 题推导一般与 Fourier/正弦形式的 Parseval，第 5 题原稿缺定义域，明确补充零 Dirichlet 实现后证明正性、无界性及全部点谱；不把对称冒充自伴，也不把点谱结论冒充全谱结论。
- 第一至第四周作业共 4 篇、19 道编号题，均有答案；第四周原 PDF 为 1 页、3 题，第一题另分两个边值问题。
- 2026-10-13 整理测验一：原 PDF 标 10 月 8 日，一页四题，原号保留且答案已补。第 4 题按经典能量法补充系数和边界正则性，计入从非散度型改写后的漂移，给出 Poincaré–Young 充分阈值；严格负 c 的极值点说明另列，不冒充同一能量证明。
- 第四周第 1(2) 项未指定平均值等归一化，严格唯一性不成立；已证明模常数唯一，并给出常数反例与归一化后结论。经典能量证明注明补充的边界正则性；散度型方程区分位置变量与测试向量，热方程注明静止、各向同性及系数假设。存在性不由本次唯一性证明推出。
- 维护时先对照源 PDF 图像，再核对推导、公式和双向链接；原生校核使用 G:/Obsidian/Obsidian.com vault=数学 unresolved total 及 eval 中的 MathJax.tex2chtmlPromise，阅读视图以原生截图检查。原题条件不足时保留题面并注明准确结论。
- 第四周当前校核：Obsidian 内置 MathJax 4.1.3 解析 103 个公式零错误，相关笔记链接与标题锚点零错误，全库未解析链接为 0；24 个行间公式在 700px 宽的原生 DOM 中无横向溢出，第 1 题当前阅读视图截图已人工查看。验证脚本与源页、截图位于仓库外 C:/Users/HuangZY/AppData/Local/Temp/pde-week4-20261007-e6d21db07e5248ac924e4f9c21f952be；复验可用 eval 执行其中 live_validate.js。上述解析和排版检查不等同于独立数学审查或形式验证。

## 数学物理方程整体讲义当前状态与校核

- 2026-12-12：用户要求优化全部 PDE 笔记的语言表达。依照 math-writing 0.3.0-candidate.8 和既有随笔式引用，按只需一元微积分、无物理先修的读者起点修订总览、17 篇单元、独立讲义、12 份周作业、2 份测验和教材习题集导读。开篇对照杆的稳态、冷却与弦振动，正文在计算处说明固定哪个变量、怎样改变积分域、哪项边界数据消去哪一项。讲义 §16 改为按难点和题号选读，维护记录留在本文件。后续延续这种写法，题目、公式与所用条件分别核对。
- 本次文字校正：单元 07 中正弦系数第一次分部积分的端点项已经因初值在两端为零而消失，第二次才用正弦在两端为零。单元 13 取初始时刻时，积分上下限重合，积分为零，上下限不必为零。单元 06 区分稳态方程和长期收敛；单元 15 区分二维波尾可能持续与必然振荡。保留公式与证明路线。
- 复验：对照修改前 34 篇，公式及顺序、各级标题、58 个教师题面框、讲义第 15 节、教材目录起全部原文与 136 处作答留白、原有链接与块 ID 一致。math-writing 静态诊断由 43 条减至 32 条，无新增（31 条跨渲染器兼容性提示、1 条教材原题措辞提示）。Obsidian MathJax 4.1.3 解析 11038 个公式片段（含 1636 个行间式）无错误；缓存校验 618 条链接、54 对跨篇回链、2 对篇内回引、24 个结论块落点无失效，Base 全部资料 34 篇。目视抽查整体讲义 §4.1 的原生阅读视图和实时预览。复验目录 C:/Users/HuangZY/AppData/Local/Temp/pde-prose-1310763263b84768b83ed3838877edd6：在库根用 py -3.10 运行 build.py（无参数只在临时目录生成候选并对照原稿）；Obsidian eval 令 OUT 为该目录并加载 validate.js、formulas.js，结果为 live.json、formulas.json。

- 2026-12-11：用户要求笔记之间也按指定 Hilbert 随笔建立超链接。本轮为 34 篇 PDE 笔记补就地引用，覆盖总览、各单元、独立讲义、作业、测验与教材习题集入口。按定义、方法或具体题号建立 54 对跨笔记双向关系、2 对笔记内回引，规范 24 个指定结论块的锚点位置；教材只改导读，教师题面、公式、标题、讲义自测与教材原题留白保持原样。
- 核验：Obsidian 元数据逐项解析课程的 618 条链接，校验 54 对精确跨笔记回链与 24 个结论锚点的落点，未见失效。阅读视图实点“作业十四第 1 题 ↔ 测试空间定义”和“球面波推导 ↔ 达朗贝尔公式”两条路线。复验目录 C:/Users/HuangZY/AppData/Local/Temp/pde-links-507b6bf55cb54ebe85410cbb907b7974，以 Obsidian eval 加载 validate.js（OUT 设为该目录）；journey.json 保存实际点击落点。

- 2026-12-11：整体讲义加第 14.11 节题号入口与第 29.5 节，给出移动测试窗的独立反例，并用先截断后卷积证明两个局部可积函数定义同一个分布当且仅当几乎处处相等。沿用定理框与分段证明的版式，同步总览、分布单元回链、Base 和 README；课程现 34 篇 Markdown，编号单元仍为 17。
- 核验：原 PDF 页图与三题转录逐项核对，math-writing 静态检查通过；Obsidian MathJax 4.1.3 检查新增 118 个公式（11 个行间式），最长行间式约 293px，课程 499 个链接及锚点无失效。Base 第十四周视图返回 1 篇、作业与测验 14 篇、全部资料 34 篇；目视 Obsidian 阅读视图中第 1 题截断高斯的估计与反证。复验目录 C:/Users/HuangZY/AppData/Local/Temp/pde-week14-d523747a98b84df8a659b597a89d9c50，库根运行 check.py 或用 Obsidian eval 加载 validate.js（OUT 设为该目录）。

- 2026-12-11：用户指定以本地 Hilbert 空间随笔为排版与叙述参考，调用 math-writing 修订全部 PDE 笔记。覆盖课程总览、17 篇单元、独立整体讲义、11 篇周作业、2 篇测验与教材习题集的编排区，共 33 篇。定义与定理分配语义提示框；把长证明按构造、估计、极限等实际任务分段；等式链按推导关系对齐。总览重排阅读路线、保留原链接目标；所有正文标题、55 个教师题面提示框、讲义第 15 节自测及教材 136 个留白保持原样，既有作答沿原证明路线；随笔不纳入发布。
- 数学校核：单元 10 的稳定性推论把任取的误差上界 D、η 与实际边界最大误差、源项上确界区分，确切误差是取最小上界时的特例；有界柱体的时间扰动不自动控制无穷远处，保留其全空间比较论证。对齐的公式逐项核对 TeX 内容；第 16、17 单元把二阶跳跃与内部弱式拆为陈述和证明。
- 复验：Obsidian MathJax 4.1.3 检查 33 篇的 10919 个公式片段（1625 个行间式）及 486 个链接或锚点，未见解析和跳转错误；19 个改写行间式在 420px 测量无超宽。目视抽查单元 10 的阅读与实时预览。Base 实测单元 17、整体讲义 1、作业测验 13、全部 33，分类条件未改；math-writing 静态诊断与修订前相同。复验数据、底稿、check.py 与 validate.js 存在目录 C:/Users/HuangZY/AppData/Local/Temp/pde-style-20261211-92d98eaf92cd4eb7977c43bba1d45a87；库根运行 check.py，Obsidian eval 加载 validate.js（OUT 设为该目录）。

- 2026-12-08：整体讲义加 14.10 题号入口和 29.4 节，比较卷积的两种写法及两种误差控制，直接计算折角的光滑化，并以弱导数与卷积交换、先截断后卷积补成 H¹ 能量数据的逼近。更新总览依赖图、第 6 章笔记回链、课程 Base 与 README；无新课件，仍为 17 篇编号单元，课程共 33 篇 Markdown。
- 核验：已核对原 PDF 页图；math-writing 静态检查通过，SymPy 检查前六阶导数递推，mpmath 抽查三个核宽度的归一化、半质量与折角积分。Obsidian MathJax 4.1.3 解析新增内容 184 个公式（13 个行间式），420px 下最大约 369px，课程 489 个链接及锚点无失效。Base 实测第十三周 1、单元 17、作业与测验 13、全部 33；目视四处公式的导出预览。复验：库根运行临时目录 C:/Users/HuangZY/AppData/Local/Temp/pde-week13-472dccf6874b45e7b1ec48337ab77360 中的 check.py，或用 Obsidian eval 加载 validate-live.js（OUT 设为该目录）；原页图同目录。

- 2026-12-01：用户发来第 4 章《二阶线性偏微分方程的分类与总结》（118 页）和第 6 章《广义解与广义函数解》（87 页）。沿已定双轨约定，用 math-writing 0.3.0-candidate.6 增单元 16、17，独立讲义加第 28—29 节；课程总览新设“从三类方程走向弱解”路线，Base 与 README 同步。第四章按主部惯性、换坐标、特征间断、最大模和能量展开；第六章用能量逼近与分部积分引入分布、初值迹、Fourier 变换及点源响应。比较课件原页时修正椭圆型计数、Hessian 推断、椭圆漂移项和波动方程弱式的符号，并补纯 Neumann 点源的兼容条件。无第 5 章源件，不补造；作业、测验、教材留白、讲义原第 15 节与其余既有推导保留，PPTX 原件不入库。
- 本轮核验：两份课件按页序读取并对照关键原页图。SymPy 检查主部换元、Tricomi 两侧、二阶跳跃、Laplace 柯西反例、时间初值项、球面通量与热/波核等计算；Obsidian MathJax 4.1.3 解析两篇新单元及整体讲义新增节共 466 个公式（30 个行间式），420px 下最大行间式约 370px，课程 477 个链接及锚点无失效；Base 返回单元 17、作业与测验 12、全部 32。目视五处 MathJax 导出样例，未切换原生阅读页做全文检查。新图代码更新，未作原生视觉验收。复验目录：C:/Users/HuangZY/AppData/Local/Temp/pde-ch46-c0ea83d6c45548459a90a9c85e591991。发布前在库根运行其中 check.py，原生公式用 Obsidian eval 加载 validate-live.js（设定 OUT 为该目录）。

- 2026-11-30：用 math-writing 0.3.0-candidate.6 增整体讲义 14.9、26.6、27.6，分别写逐题入口、多维能量通量与边界、球面公式的初值及 Duhamel 上限项；原节号和第 15 节自测保留。同步课程总览、相关回链与第十二周 Base 视图，课程现 30 篇 Markdown、1 个 Base，编号单元仍为 15 篇。
- 核验：逐页核对原 PDF；math-writing 有限静态检查通过；Obsidian MathJax 4.1.3 解析作业与讲义续写处 167 个公式（26 行间式），420px 测量最大约 375px，课程 452 条链接及锚点无失效。Base 实测第十二周 1、作业与测验 12、全部 30。四个 MathJax 代表性公式已在导出预览中目视，未切换 Obsidian 页签做全文检查。3 组推迟势多项式对照和 8 组 Dirichlet/Neumann 模态能量对照通过；脚本及原稿页图在临时目录 pde-week12-d12ef21e906f49b4a2947354f29ff6b1。库根运行其中 check.py；Obsidian eval 加载 validate-live.js，令 OUT 为该目录。

- 2026-11-23：沿既定双轨约定，用 math-writing 0.3.0-candidate.6 在整体讲义增 14.8、26.4—26.5、27.5，分别定位原题、解释固定端的级数尾和、周期拼接的必要性及球平均的零半径极限。保留 151 个原二/三级标题及第 15 节自测；单元 14、15 和作业九仅加回链。修复一处旧 Duhamel 链接漏写标题的公式定界符。更新总览依赖图和第十一周 Base 视图；课程 29 篇 Markdown、1 个 Base，单元仍为 15 篇。
- 校核：新增范围 220 个公式（29 行间式）经 Obsidian MathJax 4.1.3 解析，420px 下最大约 372px；课程 432 条链接及锚点无失效。Base 实测第十一周 1、作业与测验 11、全部 29。目视四个原生 MathJax 公式导出样本，未切换 Obsidian 页签作全文视觉检查。math-writing 有限静态检查、18 个强迫模态积分对照和周期反例样本通过。源页截图及复验见临时目录 pde-week11-f20db62e050b411c8ac2f6c7130cf277；库根运行 check.py，Obsidian eval 加载 validate-live.js 并令 OUT 为该目录。

- 2026-11-09：整体讲义加 14.7 逐题导航、25.4 奇延拓一阶与二阶的拼接、27.4 球面平均的高度积分及二维投影；旧 148 个二/三级标题及原波动方程正文和自测保留，现 151 个标题。同步两篇单元回链、总览依赖图与第九周 Base 视图，课程 28 篇 Markdown、1 个 Base。
- 校核：原 PDF 两页均已渲染核对，原件不入仓库。math-writing 有限静态检查通过；Obsidian MathJax 4.1.3 对作业及新增讲义小节解析 204 个公式（27 个行间式），420px DOM 中无超宽，课程 452 条链接及锚点无失效。Base 实测第九周 1、作业与测验 10、全部 28。已目视四题代表性公式的原生 MathJax 导出，未切换 Obsidian 页签做全文视觉检查。8 个球面/圆盘乘子数值对照和 3 个多项式源项精确算例通过。复验：在库根运行临时目录 pde-week9-841403f70ad24f8c8d335d3fd61d2e46 的 check.py；Obsidian eval 加载 validate-live.js（设定 OUT 报告路径）。

- 2026-11-04：下载目录七份课件对应热方程 2.4—2.6（61、34、17 页）和波动方程 3.1—3.4（30、39、43、53 页），整理为 09—15。按演示文稿页序读取文本及公式结构，并用 PowerPoint 只读导出、核对关键页图。对称 Fourier 归一化保留；单列热方程课件末页周期零频、极值下界及导数边界题面歧义、Robin 常数依赖、反射积分下限、驻波周期零频和球平均中间系数。2.4 第 57 页同温题回引第七周第 4 题；3.3 第 42 页练习的全空间 Fourier 解收于 §3.4。原 PDF/PPTX 不进入公开仓库。
- 整体讲义新增第 14.6 节测验索引、第 23.5 节 Robin 比较、第 24—27 节热与波对照、特征线、驻波、能量、球面/圆盘和推迟势；130 个原二/三级标题及顺序不变，4.2—4.3、15 及 17—23.4 节正文保留，现有 147 个二/三级标题。维护总览、依赖图和 Base，课程为 27 篇 Markdown、1 个 Base。
- 核验：math-writing 有限静态检查；Obsidian MathJax 4.1.3 解析本轮范围内 906 个公式片段（87 个行间式），420px DOM 无超宽，426 条课程链接和标题锚点无失效。Base 实测单元 15、测验 2、作业与测验 9、全部 27。四处原生公式导出到浏览器预览并人工检查，未切换用户正在使用的 Obsidian 页签，未做原生全文阅读/实时预览检查。89 项有限系数、核归一化、Robin 根与范数、球面和推迟势计算通过，最大绝对误差约 1.5e-13，仅辅助核验推导。复验脚本、课件页图及公式截图保存在仓库外临时目录 pde-quiz2-9630d7d4c37f4655a10d9440d1adacd6；运行 checks.py 可复验覆盖与计算，Obsidian eval 加载 validate-live.js（预先设定 OUT 报告路径）。

- 2026-10-29 续写：沿此前持续写作约定，将新两周作业方法编入第22节“从Fourier变换到全空间热核”和第23节“热方程的比较、能量与长期衰减”，并加14.5题号定位；原119个二/三级标题及顺序、原17—21节正文、4.2—4.3基本解与整个第15节自测逐字保留，当前130个二/三级标题。解释Fourier归一化、核的初始极限、Duhamel上限项、同温边界与周期条件、第一特征值及Lp衰减。该课程其余15份文件哈希不变；工作区其他课程和共享根文件的既有/并行修改保留。课程现19篇Markdown与1个Base，没有新课件，不另造第九单元。验证范围见上述作业复验记录。

- 2026-10-23 续修：用户要求“继续用技能优化数学推导主线快速入门讲义”。采用现有 math-writing 0.3.0-candidate.4，保留起始稿全部 116 个二/三级标题及原序，新增 4.5、18.6、19.8。补非矩形积分区域和移动上限、完整极坐标 Laplace 推导、径向原点条件、不同源项的稳定性界、变分候选类、由对称性与唯一性推出径向化、热级数尾误差和两端时变边界完整算例；原基本解 4.2—4.3、整个自测第 15 节及作业不改。更正“有界矩形内连续即可换序”为闭矩形连续的充分条件。总览与 Base 日期标签同步，课程仍为 17 篇 Markdown、1 个 Base。
- 2026-10-23 复验：math-writing 有限静态检查与相关空白检查通过。Obsidian MathJax 4.1.3 解析讲义和总览 2065 个公式片段、372 个行间式，解析及课程链接/标题锚点错误为零；700px DOM 最大宽约 478px。新增 33 个行间式经五处断行后在 420px DOM 中最大宽约 409px。Base 实际返回整体 1、全部 17，修订日期正确；全库另有 10 个既存未解析目标。199 项有限积分、坐标计算、有限差分和尾项核验通过，最大数值误差约 1.87e-10，不作一般证明认证。原 15 份其他课程文件与保护正文一致；期间概率论、李代数及共享根文件有并行改动，本任务未回退或收录这些增量。阅读/实时预览模式已切换，但阅读截图正文空白，故本轮不宣称可见视觉验收、多主题或学生验证。环境检测仍见 latexmk 缺 Perl 和部分 TeX 查询超时，未编译 PDF 或修环境。证据与前稿在 C:/Users/HuangZY/AppData/Local/Temp/pde-lecture-continue-20261023-23ddeec7dd9f4bf2b1cdcb24ebb3093d，复验用 bundled Node 运行 audit.cjs、finite_checks.cjs，Obsidian eval 加载 live_validate.js、new_formula_widths.js；audit 中概率论文件的起始哈希漂移保留为并行编辑记录。

- 2026-10-20 修订：用户要求“用新版技能优化数学推导主线快速入门讲义”。当前已安装 math-writing 为 0.3.0-candidate.4，本轮使用而不改装技能。以工作区当前稿为基础，保留 0—21 节原号及全部 112 个原二/三级标题；第 4.2—4.3 节既有未提交基本解补充稿逐字保留。局部展开可微与 Jacobian、图像曲面的面积/通量、统一收敛与求导、光滑平均和弱导数、Green 表示符号、动量守恒分量、空间谱/投影、Fejér 完备性、Duhamel 边界提升求导及 Poincaré 估计；明确 Hopf 障碍计算先为三维，再给 n 维参数。新增 0.3、2.6、14.4、15.2 小节，迁移自测 A—D 有答案；原自测十题、各教师作答及教材 136 个留白不改。主阅读路线为 17、18.1—18.2、21.1—21.3、18.3—18.4、19；未删除进阶终点，不以文字压缩率评价改进。总览、Base 写作版本列和 README 同步，课程仍 17 篇 Markdown 与 1 个 Base。
- 2026-10-20 讲义复验：math-writing 有限静态检查讲义及总览均无报告问题，相关 git diff --check 通过；Obsidian MathJax 4.1.3 解析这两篇 1873 个公式片段、339 个行间式，零解析错误，700px DOM 最大行间式宽约 478px；课程链接及标题锚点零错误。Base 实际查询整体 1 篇、全部 17 篇，写作版本显示正确；全库另有原有 10 个插件文档未解析目标，未据此改其他项目。209 次有限数值/积分辅助检查最大误差约 1.96e-14，不当作一般证明；SymPy 因未安装未完成符号检查。13 份无关改稿、15 份其他课程文件 SHA-256 不变，第 4.2—4.3 节及原十题自测逐字保留。可见数学库窗口抽查曲面积分、弱导数、完备性阅读视图与实时预览，420px 阅读区代表性抽查后将三处长式分行，临时 DOM 宽度已恢复；未做全篇窄屏、多主题或 CSS 关闭视觉验收，切换预览曾出现 Measure loop 警告。没有独立数学审查、Lean 或目标学生测试。本次同步完整目标讲义，包含原样保留的基本解扩写；根 AGENTS/README 仅暂存本任务记录，其他既有改稿保留。修改前副本、覆盖映射、作者依赖复查及脚本在 C:/Users/HuangZY/AppData/Local/Temp/pde-lecture-revise-20261020-335b2bf8114f47419583a17503ce71b5；可运行 check_preservation.cjs、finite_checks.cjs 并以 Obsidian eval 执行 live_validate.js。环境检测另发现 latexmk 缺 perl 与若干 kpsewhich 超时，本轮未请求 PDF，未做 TeX 编译或环境修复。
- 2026-10-19 当前范围更新为 17 篇 Markdown 与 1 个 Base：八篇编号单元、一篇独立整体讲义、一篇总览、一册教材习题集、作业/测验六篇。整体讲义仅在本轮起始工作版本上续写第 21 节并补来源、日期和作业入口，串联最小二乘投影、完备性、Parseval、L2 热初值与算子定义域；本轮开始时已有的讲义改稿保留。课程 Base 增加第六周作业视图；未新增课件，不另造第九单元。以下 2026-10-13 数量与校核为历史快照。
- 2026-10-19 校核：原稿一页已渲染核对，SHA-256 为 45BF3AA140E13B9DFDD8092F247FEA044F0AB31592CFB6A0627CCC51A69EBED2。math-writing 有限静态检查两篇无报告问题；Obsidian MathJax 4.1.3 解析新作业与讲义新增节共 281 个公式片段、67 个行间式，零解析错误，700px DOM 行间式最大宽度约 497px；课程全部链接及标题锚点零错误。Base 实际返回单元 8、整体 1、作业/测验 6、第六周 1、全部 17。原四周作业、测验及教材习题集六文件逐字节未变，旧讲义除本轮三项元数据/入口与末尾新增节外保留，13 份无关改稿 SHA-256 未变。可见窗口抽查作业首页、第 3/5 题阅读视图及第 3 题实时预览；不是全篇、多主题、窄屏或学习效果验收。全库另有 10 个未解析目标，均来自 AI教学工程插件文档，不属本轮课程改动；预览切换出现 Measure loop 警告，未修复插件或宣称运行时零错误。证据、基线和复验脚本留在 C:/Users/HuangZY/AppData/Local/Temp/pde-week6-20261019-cc27855bd0fc4ae193010052f0a498c0，可用 bundled Node 运行 check_preservation.cjs、Obsidian eval 执行 live_validate.js。上述为作者复查、有限静态/原生排版检查，不是独立数学审查或形式验证。
- 2026-10-13 当前范围：八篇编号单元、一篇独立整体讲义、一篇总览、一册 136 题教材习题集和作业/测验五篇，共 16 篇 Markdown 与 1 个 Base。三份新 PPTX 分别为 29、25、27 页，题面和公式结构已读取；测验一的一页原稿已渲染核对。整体讲义原 1—13 节主体保留，新增 17—20 节，原四周题号与助手自测编号不混入测验。
- 课件 2.2 的同温非齐次边界与周期展开混用，采用原题边界提升并单列周期条件；2.3 区分零 Dirichlet 与圆周题面、核查共轭指数和零模态。Duhamel 对连续源项先核验函数值级数，经典导数使用明确的补充充分条件；提升后的非零端点源项另作时间分部积分控制。
- 2026-10-13 校核：math-writing 有限静态检查通过；Obsidian MathJax 4.1.3 解析本次五篇正文的 1832 个公式片段、392 个行间公式，零解析错误，700px 原生 DOM 最大公式宽度约 482px；课程链接及标题锚点零错误，全库 unresolved total 为 0。课程 Base 四视图实际返回单元 8、整体 1、作业/测验 5、全部 16 篇。四周作业正文、教材目录以后正文及 136 个答案留白、整体讲义原 1—13 节与修改前副本相同；13 份无关已修改/未跟踪文件 SHA-256 均未改变。544 次有限数值核验的最大绝对误差约 2.10e-12，不将其视为证明。
- 当前数学库可见窗口已抽检整体讲义新增热方程段落、测验第 4 题结论、Duhamel 实时预览、总览依赖图及 Base 八行单元表；两张依赖图原生 SVG 宽度约 320px、275px，适配 700px 区域。此为当前深色主题的代表性样本，不是全篇、多主题或窄屏视觉验收；原生运行时日志含 currentMode.getEphemeralState/onResize 类型错误，未归因或进行插件修复，不宣称运行时零错误。作者复查与上述检查不等同于独立数学审查、形式验证或学习效果验证。源提取、原稿页图、基线副本与复验脚本位于仓库外 C:/Users/HuangZY/AppData/Local/Temp/pde-heat-20261013-srxgkoojkv；可用 bundled Node 执行 check_preservation.cjs、finite_checks.cjs，并用 Obsidian eval 执行 live_validate.js 复验。

以下为 2026-10-07 基线记录，旧名、旧计数和旧视觉边界不代表当前范围：

- 2026-10-07 新增单篇 `06_数学推导主线快速入门讲义.md`，按 0–16 节分层组织。主线是多元微积分计算、Green 恒等式与奇点截断、平均值与能量、边界适配的核；Harnack、可去奇点与解析性为进阶层。一般积分定理明确作先修引用，一般域 Green 存在性没有由表示公式冒充证明。
- 使用用户提供的 math-writing v0.1.0 包，ZIP SHA-256 为 `466b308f724e191112b02044649489193312b479bf47cde684be1dc99bb9801c`。包、原 PPTX 文本/公式结构提取、修改前副本和校核脚本留在仓库外 `C:/Users/HuangZY/AppData/Local/Temp/pde-lecture-20261007-72ff97e9b10f46b4b0b3eba2c58f2ed7`，没有全局安装该包或修改 Obsidian 配置。
- 有限静态检查：用 bundled Python 执行该目录 `math-writing/scripts/lint_math.py` 检查新讲义，无报告问题。原生复验：`G:/Obsidian/Obsidian.com vault=数学 eval code=<live_validate.js 内容>`；MathJax 4.1.3 解析 1080 个公式片段、218 个行间公式，零解析错误。700px 原生 DOM 量测中行间公式最大宽度约 474px，无超宽公式；数学物理方程笔记的链接和标题锚点零错误，全库 `unresolved total` 为 0。
- 四份作业在“相关链接”之前的全文与本轮修改前副本完全相同；周蜀林习题集自目录起逐字保留，仅修复首页已有总览标题锚点并增加快速讲义入口。无关七份已修改/未跟踪文件的 SHA-256 与本轮初值相同。课程目录现有 12 篇 Markdown，无课程 Base，未为导航变更创建新的 Base。
- 校核边界：作者复查符号、条件、换序和极限估计；静态检查与原生公式解析不等同于独立数学审查、形式验证或学习效果验证。本轮阅读/实时预览操作已执行，但应用处于后台，截图出现旧画面或空白，不能作为实际视觉验收证据；完整阅读视图、实时预览及新版依赖图的视觉复验仍留待可见窗口。后续先依十道自测定位薄弱环节，再补对应推导，不据编写状态推进用户掌握状态。

## 李代数整合讲义当前状态与校核

- 2026-12-12（定义与定理分篇）：用户要求参照泛函分析、高等概率论，将整合讲义中的定义和定理各自成篇，在证明中就地链接所用结果，并附几何意义、例子与反例。保留整合讲义 2.10 的连续正文、编号和公式。在《李代数/定义与定理/LA00_定义与定理索引》按七组编排，覆盖原第 1—19 节、附录 A、B 的 69 个编号条目；拆分合并定义，收录未编号判据，补实对称谱定理和 Sylvester 判据作为证明工具。64 篇定义、90 篇定理类（含命题、引理、推论和证明工具）、1 篇索引；全课程 184 篇 Markdown、1 个 Base。
- 正文按节折叠分篇入口，独立篇用稳定陈述块和证明标题互引。保留讲义的 D⁻¹A 对称、根与余根的配对次序、仿射左右标数与 Hamilton 向量场的符号；区分辅助代数与标准商中 Serre 关系的效力。PBW 有序单项式定理明确外引，仅推导自然嵌入。扩写例子和反例不计作教师作业。后续补讲义时，同步分篇、索引和实际调用处的回引。
- 核验：整合讲义去掉新增导航与链接标记后原文各行仍在，公式序列及附录 C 起全文不变。Obsidian 解析李代数 184 篇、2191 处链接与嵌入，未见失效，809 对课内双向关系。逐项核验 154 个陈述块、90 篇证明中的 271 条定点引用及返回证明的链接；阅读视图实点 Serre 关系与升降权检测引理的往返、广义 Cartan 矩阵定义。Base 视图分别返回 64、90、184、1 篇。新增 155 篇 math-writing 静态检查无报告；分篇 2052 处公式去重 1313 种，Obsidian MathJax 4.1.3 无解析错误，83 种展示式在 420px 容器最宽 361px。SymPy 核对矩阵括号、实形复化换基、链与三臂树行列式、仿射左右核及 Hamilton 交换子；抽查计算不代替一般证明。
- 复验目录 C:/Users/HuangZY/AppData/Local/Temp/lie-atoms-1212：在库根以 py -3.10 运行 check.py、examples.py，用 Obsidian eval 加载 native.cjs、proofs.cjs、math.cjs。静态检查用 math-writing/scripts/lint_math.py --json，Base 查询用 obsidian vault=数学 base:query path=李代数/李代数课程笔记.base view=讲义定理 format=paths。

- 2026-12-12（整合讲义 2.10）：用户要求以第一至十三讲课程记录为准查漏、补全，兼顾符号与叙述。按各讲的定义、证明、例子和使用位置对照第 1–19 节及附录 A、B；后四讲另对照共用正文。保留整合讲义的推导次序，讲次与节号不强行对应。文末按讲列出 13 个原记录入口和 42 个推导入口；D.2 补第 19 节，21 行可跳转。总览增对照入口，Base 的整合讲义视图显示修订日。
- 第一至三讲补结合代数与环、三重括号、辛标准基的逐对构造、结构常数、向量场与实形式等。第四至八讲补张量字与根权、右嵌套括号的双重归纳、最大交零理想正负部对全部生成元的稳定性、主分次、仿射生成元换号后的三列配对与留数计算。把“取商必失去自由性”改为高次权空间可能缩小，一阶与 A₂ 对比。第九至十三讲补判型试算，说明阶数与秩从 r、ℓ 到 n、ρ 的换记；标数列 v 与泛函 δ 分开，左核行 w 给中心元，区分转置换核、同一矩阵的对称化换核及两个合同矩阵 D⁻¹A、AD。课程仍为 29 篇，十三讲原记录、作业、习题集和附录 C 保留。
- 复验目录 C:/Users/HuangZY/AppData/Local/Temp/lie-cover-1212。库根用 py -3.10 执行 check.py、calculations.py；保留 157 个标题和 83 个块标识，math-writing 静态检查无报告问题。SymPy 复算仿射配对表、回路系数、左右核、B₃ 至 B₁₃ 的仿射例、二至六阶矩阵单位的关系及辛投影例。用 Obsidian eval 加载 native.cjs、math.cjs：课程 642 处链接和嵌入无失效，107 对课内双向关系；讲义 6822 处公式去重为 3604 种，MathJax 4.1.3 无报错，23 种改动展示式在 420px 容器实测最宽 386px。Base 查询“入门整合讲义”返回 2.10 一篇。目视阅读视图开头和实时预览的对照索引、定理 11.1，实时预览验证索引与 §11.2 的定位；长文阅读视图跳至末尾时未定位成功，不计为阅读视图跳转验收。未做形式化证明。

- 2026-12-12（全课程数学校读）：用户要求查遍李代数笔记，补足证明跳步和遗漏条件。核读总览、十三讲、整合讲义、十三份作业和参考书习题集，共 29 篇；修订其中 19 篇。第一至五讲补交换子展开、辛平面正交补、导子的局部性、Poisson 括号的两项坐标计算、极小实现比较、PBW 推出自由性、任意括号字的双重归纳与权投影。第六至八讲和整合讲义说明仿射实现中的两组独立性、负权关系、中心项和次数导子作用；含两个 d 时 Jacobi 循环和为零，单项未必为零。区分全代数上的内导子与导出代数上的外导子；补 Serre 关系首次归零及理想交空间的包含关系。
- 第九至十三讲补三型判据的逆向推断、无需可对称化假设的主子式判据、圈的连通性和仿射树的逐点核验，纠正根与余根互换后的双对偶归属。整合讲义核对 Etingof §14.2 命题 14.4(iii) 与 Carbone 等 arXiv:2403.01687v3 命题 4.4、推论 4.6，明确负范数平方的假设；外部结果仍按引用使用。作业 1、2 仅在已有答案中补缩并、相似变换及 Killing 型惯性指数的推导；作业 13 与 KM 习题集只在题面外注明约定。课程篇数、依赖结构、Base 视图不变。
- 复验：库外目录 C:/Users/HuangZY/AppData/Local/Temp/lie-proof-1212 保存底稿、修订稿与校验脚本。在库根用 py -3.10 运行 checks.py、calculations.py；逐篇对照题面、32 处作答留白、附录 C 自测、属性、标题与链接，math-writing 静态检查无报告问题。SymPy 核算 Killing 型、Poisson 恒等式、根长、分块消元及 25 组三阶链形矩阵。Obsidian eval 加载 native.cjs 与 math.cjs：558 处链接按来源去重 414 项，含 168 个标题、69 个块，课内 107 对双向关系无失效；MathJax 4.1.3 解析 12925 处公式去重后的 5312 种写法，无解析错误，39 个改动的不同展示式在 420px 容器实测最大 393px。目视抽查第二讲 §4.1；整合讲义 §16.6 的截图停在开头，未计为该节目视验收。以上为数学手工校读与有限检查，未做形式化验证。

- 2026-12-12（全课程语言修订）：按用户要求润色 29 篇笔记。总览和十三讲用具体问题引出定义与方法，整合讲义拆开连续推断，说明假设用在何处。例如，第三讲补明从上下三角矩阵单位生成迹零对角部分的步骤；第五讲区分选择分离各权的元素与插值投影；整合讲义 §15 说明正向量的像有正有负时不能据此判型。作业和参考书习题集只改题面外的来源说明与方法导航。沿用原证明路线、标题与定点链接，未新增材料或更改 Base 视图。
- 复验：在库根用 py -3.10 运行 C:/Users/HuangZY/AppData/Local/Temp/lie-prose-1212/edit.py check，与底稿逐篇比较属性、标题、代码块、块 ID、链接和公式顺序；保留原题、解答与作答留白。math-writing 静态检查剩两条原有提示（整合讲义同一行的行间式定界符、附录 C.3 原解答的“显然”）。用 Obsidian eval 加载同目录 native.cjs，按来源笔记去重核对 414 个目标，其中 168 个标题、69 个块，未发现失效，课内 107 对笔记双向可达。阅读视图抽看整合讲义、第五讲与作业 5，并据此拆分权分解证明中的长句。

- 2026-12-08（全课程链接）：补齐全部 29 篇李代数 Markdown 笔记（13 篇课记、13 篇作业、总览、整合讲义及参考书习题集）。定义和引理在正文首次相关使用处可回查；作业及 KM-1 至 KM-6 在题面外链接方法，课程笔记可定位原题。公式、题面、已有答案、留白、标题与属性不变，参考随笔只读，Base 无需改动。Obsidian 原生缓存核对每篇去重后的 414 条目标（含 168 个标题、69 个块），没有失效，课内 107 对笔记均有双向导航；阅读视图实测第八讲跳第七讲引理 7.1，以及第二讲与作业 2 第 3 题往返。

- 2026-12-08（导航）：应用户要求为第十三讲、整合讲义第 19 节、作业 13 和课程总览补超链接。总览直达第 19 节；第十三讲与第 19 节均可按五小节跳转，就地回查仿射顶点标数、中心公式、实现定义、极小实现维数和对称化因子。作业两题各自链接对应方法，讲义反向定位原题。公式、标题及六处留白保持不变。Obsidian 解析课程 405 条链接无失效，实际验证从作业第 1 题到左核小节及返回题面。

- 2026-12-08（排版）：用户指出新笔记正文过密。用 Obsidian 原生 Markdown 重排第十三讲、整合讲义导读与第 19 节、作业 13 和课程总览。加入可点击阅读路线，将规则与算例分步，突出左核结论和 Gram 矩阵，折叠资料表、扩展例子与总览大图；两道原题照录，保留六处空白。公式及顺序、标题锚点、旧链接和元数据不变，整合讲义第 1–18 节和附录未改。原生阅读视图抽看讲义、作业和 Gram 矩阵；折叠提示框可展开，课程 385 条链接和改动范围内 580 个公式无报错，Base 第十三讲视图仍返回两条。未改全库主题或引入 CSS。

- 2026-12-08：用户发来第十三讲七张板书，要求继续用 Gemini 网页辅助写作，并补完上次若有遗留。核查第十二讲提交 c8307e6 已在 origin/main，本轮不重做。沿原「广义 Cartan 矩阵讲义」会话以 Neon 高润色经核读的文字底稿，未上传照片。新增第十三讲、作业 13；整合讲义 2.9 续第 19 节和 D.12，保留第 1–18 节与旧作业；同步课程总览、依赖图、Base、README 与第八、十二讲回链。现十三讲、82 张板书、29 篇 Markdown、1 个 Base。
- 内容：以根与余根互换解释转置，区分左核和右核，复算板书的仿射 B 型中心；采用 D⁻¹A 对称的约定，构造 Cartan 子代数上非退化对称双线性型，证明其在余根张成空间上的根基恰为中心。固定补空间后写明 Gram 矩阵，以三顶点仿射单边环解释中心方向与补空间的配对。未扩写到全代数上的不变型。作业第 1 题为四种仿射型的 GCM 与中心，第 2 题为两种 C 型的双线性型（手写），第 6、7 张重复题只录一次，六处作答区留空。
- 校核：对照七图及万哲先教材扫描第 53–55、64–66、136、144 页。SymPy 精确核验仿射 B 型六个阶数的转置、左右核和 Gram 矩阵，以及三顶点仿射环的配对。Obsidian MathJax 4.1.3 解析新增范围 374 个公式（16 个行间式），420px 容器最大约 227px，无错误；课程 369 条链接及标题锚点无失效。原生阅读视图抽查 Gram 矩阵、教材对照表并验证作业及整合讲义的入口；第十三讲 Base 视图返回两条。润色稿、教材对照页图和复验脚本位于库外临时目录 lie-lecture13-20261208（库根运行 check.py，Obsidian eval 加载 live.js）。

- 2026-12-01：用户续投六张板书，指定沿用「广义 Cartan 矩阵讲义」Gemini 会话和 Neon，并由助手负责数学内容与严谨性。该会话以「Neon 高」润色第十二讲初稿，只传文字。首次取稿因浏览器无法可靠确认网址中断；用户指定重试 Chrome 后，从原会话下载完整 Markdown，未另开会话或重复提交。新增第十二讲与作业 12，整合讲义 2.8 续第 18 节及 D.11；十二讲共 75 张板书、27 篇 Markdown、1 个 Base。同步总览、依赖图、Base、README 和第八、十一讲回链。
- 数学与来源：核对万哲先第二章命题 2.4C、2.5A/B、定理 2.5 和分类表（扫描 PDF 第 45–50、53–55 页）。保留边数与箭头约定、六个二阶例子及低阶行列式，区分三阶双边链的三类箭头布局。以正对角相似得到边权，再用正零向量排除四类仿射形状作为真诱导子图；补证双边链和三臂树的块消元、正定性和余秩判据。由图标数读本原右核，并由正有理对角因子得到本原左核。作业 12 保留板书的 P49 与两种指定型，注明实际扫描本表 Aff 1 在 PDF 第 54 页；两种型的作答区均留空。
- 校核：精确有理数复算二、三阶行列式与图类、双边链和三臂树的消元结果，以及 13 个仿射树样本的左右核。Obsidian MathJax 4.1.3 检查新增范围 557 个公式（16 个行间式），420px 容器最大约 316px，无解析错误；课程 346 条链接及锚点可解析，第十二讲 Base 视图返回讲义与作业。抽看单讲阅读视图及整合讲义块消元的实时预览。教材页图、原润色稿、复验脚本与截图留在库外 `C:/Users/HuangZY/AppData/Local/Temp/lie-lecture12-20261201`；在库根运行 `check.py`，Obsidian eval 加载 `live.js`。

- 2026-11-27：用户提供第十一讲六张板书，要求沿用单讲、整合讲义与作业分列的方式，并用其当前打开的 Gemini 网页窗口选择 Neon 润色。原窗口以「Neon 高」完成全文和四处定向修改两轮，生成前、中、后均核对可见模型；只提交讲义文字，未上传板书。新增第十一讲，整合讲义升为 2.7，续第 17 节与 D.10；十一讲共 69 张板书、25 篇 Markdown、1 个 Base。同步第十讲回链、总览、依赖图、Base 与 README。
- 数学与来源：参读万哲先《Kac-Moody 代数导引》第二章 §2.3–§2.5（扫描 PDF 第 40–46 页）。用生成树推导闭路判据，按连通分支归一化得到正有理对角元；最短圈证明补全两层等号、正核与排除真主子矩阵的步骤；主子式判据按板书保留不可分解和可对称化假设，由非零高阶真主子式和行列式零确定余秩。分类全表引用教材定理 2.5。作业 11 只收第 4 张板书的手写题，核对表 Aff 1 在扫描 PDF 第 54 页，保留作答留白；旧十份作业、整合讲义原第 1–16 节数学正文及附录 A–C 不变。
- 校核：Obsidian MathJax 4.1.3 解析本轮 596 个公式片段、44 个行间式，无错误或超宽（420px 容器下最大约 364px）；全课 322 条链接及锚点可解析，第十一讲 Base 视图返回讲义与作业。实际抽看最短圈证明的阅读视图、主子式实时预览及作业的手写要求和留白，总览新依赖图生成 SVG。带权四环的正核、互逆权、对称化及移位行列式系数经精确有理数算例校核。复验脚本 `check.py`、`live.js`，教材页图、两轮 Neon 稿与 Obsidian 抽看证据留在库外 `C:/Users/HuangZY/AppData/Local/Temp/lie-lecture11-20261127`。

- 2026-11-23 作业 10 校正：用户提供课用纸本的两张书页，指出正确题面并要求修改。第 1 题是跨纸本第 33–34 页的 §2.2 推理 2.2，扫描本同一条见 PDF 第 39 页（印刷第 30 页）；按扫描本印刷第 34 页定位命题 2.4B 的旧做法因此失效。按题面保留 (m1)–(m3) 及 (a)–(c) 的正向量判据，分别保留“⇒”与带星号的“⇐”。第 2 题和四处作答留白不变。单讲、整合讲义、总览依赖图和 README 的作业指向随之修正，主子式命题作为延伸阅读保留。逐项对照书页，Obsidian 阅读视图实看题面和星号，新增题面 16 个公式片段解析无误，Base 显示校正后的条目，新依赖图生成 SVG，课程库未解析链接为 0。书页对照及阅读视图证据在 `C:/Users/HuangZY/AppData/Local/Temp/lie-homework10-source-correction-20261123`。

- 2026-11-17：用户续投七张板书，要求在 Chrome 当前 Gemini 对话中反复修缮讲义语言，由助手审查数学，题目直接整理。页面早期两次在选择 Argon 后显示 Hydrogen，用户明确答复“保持 Argon 要求，待切换问题解决后再定稿”。早期候选未采用；最终明确选择 `4 Argon` 后点击发送，生成前、中、后页面均保持 Argon，下载最终稿后才入库。新增第十讲、作业10，整合讲义升为 2.6 并续第 16 节及 D.9；十讲共六十三图，23 篇 Markdown、1 个 Base。同步总览、局部依赖图、Base、README 和第九讲后续入口。
- 数学与来源：逐图核对，参读万哲先第二章 §2.3 的引理 2.3A/B（扫描 PDF40、印刷31）及 §2.4 命题 2.4B（PDF43–44、印刷34–35）。沿板书锥分支证明补清最大阈值凸组合、最小坐标比及转置同型；真主子矩阵按每一连通块与其全集补集证明；对称矩阵沿平移谱路线推正定/半正定判据。可对称化沿用 `D^{-1}A` 对称的约定，核对比值方向及正对角左乘的同型性，不把它当作相似变换。最终正文采用 Argon 修缮稿，仅统一编号、链接和一处“歩/步”字形；树形递推等教学补充与尚未证明的一般有限/仿射型可对称化结论分开。
- 2026-11-17 作业整理记录：初版把板书第6张的“P34，证 ⇒；⇐*”误定位为扫描本印刷第 34 页的命题 2.4B，已由 2026-11-23 的纸本书页校正。正向、星号逆向及两个可对称化矩阵判断均保留，四处作答区留空；四阶矩阵的 `a32=-2`、参数链两端的非对称方向按原图。板书未写链的阶数范围，另注明按端点条目互不冲突的 n≥3 解释，不冒充教师原条件。原九份作业与参考书习题不改；整合原第1–15节数学正文、附录A–C保留，只修一条既有标题回链。
- 校核：math-writing 有限静态检查中，新正文两处“显然”提示已核对为直接包含及显式二阶对称性，整合旧文提示未扩修。Obsidian MathJax 4.1.3 对新讲、作业、新第16节及总览共 1272 个公式片段、59 个行间式无解析错误；420px DOM 最大行间式约409px，无超宽。全课301条链接及标题锚点可解析，Base 返回全课23篇、第十讲2篇、整合版2.6，全库 unresolved 为0。精确有理数检查三次矩阵乘积、二阶对角缩放和二次型系数通过；18份旧课记/题集与HEAD直接比较不变，第九讲仅新增回链。实际抽看真主子矩阵证明阅读视图、对称化算例实时预览、作业星号/矩阵/留白及新Mermaid图（SVG 676×232），随后恢复原活动页；未做全文多主题或独立数学审稿、Lean验证。证据、Argon原稿与截图、书页及复验脚本位于 `C:/Users/HuangZY/AppData/Local/Temp/lie-lecture10-da5a1b5a086342429ff20552c0356c34`；运行 `py -3 <该目录>/check.py` 复验算例和保留范围，Obsidian eval 读取 `validate-live.js` 复验公式/链接，Base 用 `base:query path=李代数/李代数课程笔记.base view=第十讲讲义与作业 format=paths`。原始照片和教材不入公开仓库。

- 2026-11-10：用户续投五张板书，按既定单讲、整合讲义和忠实作业方式收录第九讲。逐图核对并参读万哲先第二章 §2.1–§2.2（PDF 35–39，印刷 26–30）与 Kac 定理 4.3。单讲及整合讲义 2.5 第 15 节从凸包最近点、严格齐次 Farkas 择一和单位块推出转置障碍；用连通排零、最小坐标比及秩补齐三型证明。保留不定型末句中向量非负与像非负的两个条件，并区分判型右核与中心左核。第 3、4 张四个课堂例子入讲义，第 5 张只录判断类型一题四问，两族均保留 n≥3，末端非对称条目依图，四处作答区留空。九讲共五十六图，21 篇 Markdown、1 个 Base；前 14 节、附录 A–C、旧作业和参考书习题不改。
- 校核：math-writing 有限静态检查无新增提示；Obsidian MathJax 4.1.3 解析本轮范围 332 个公式片段、11 个行间式，无错误，行间式最大约 359px。课程 234 条链接及标题/块锚点均可解析。Base 返回全课 21 篇、第九讲 2 篇、整合版 2.5；原生抽看三型表的阅读与实时预览、作业首问的矩阵与留白。四个课堂算例的矩阵乘积精确核验。逐图裁切、书页、改前副本及复验脚本位于 C:/Users/HuangZY/AppData/Local/Temp/lie-lecture09-3e78f4d13e6f47b98b68fbd13ade83a9；在库根运行 node check.cjs，Obsidian eval 加载 validate-live.js。

- 2026-11-09：复查八讲后，用户授权按复查意见修订。第一讲合并重复的“代数与环”，改正仅凭简单生成元构造完整代数的表述：秩亏时它们只生成导出代数；第七讲第 3.1 节以 $[d,E]=0$、$[d,Fz]=Fz$ 校正照片 2 的 $d$ 行，保留原生成元编号。整合讲义 2.4.2 在 §13.4 用降权检测引理证明一般 GCM 的 Serre 关系在标准商中成立，分别处理 $k=i$、$k=j$、其余指标和零条目情形；一般展示定理仍单独区分。附录增 C.17 及解答，原 16 题、全部教师作业和参考书习题保留。总览改为四段入口，Base 登记 17 道自测与讲义版本；课程仍为 19 篇 Markdown 与 1 个 Base。
- 本轮校核：math-writing 有限静态检查无新增提示；Obsidian MathJax 4.1.3 对受影响段落的 169 个公式片段（11 个行间式）无错误，最大行间式约 397px；课程 215 条内部链接及锚点均可解析。第 13.4 节抽看阅读视图和实时预览；Base 返回全部 19 篇，整合视图显示 2.4.2 和 17 道自测。原 C.1–C.16 题面与解答逐段比对一致，原有正文节号不变。复验脚本和报告在 C:/Users/HuangZY/AppData/Local/Temp/lie-review-fix-5be0d6fbd9e140fb919e08eeba589400。

- 2026-11-09：用户重传同一组第八讲板书；按内容核对仅照片第2/3、4/5张调序，未增加讲次。复核发现第6张链形矩阵与特殊线性李代数的同构例子此前漏记，按 math-writing 补入第八讲7.2和整合讲义14.6（2.4.1）。证明以迹零对角空间给出极小实现，验证基本括号和生成性，再用已有的复特殊线性李代数单性与第六讲标准商识别命题得到同构。第6张明确标有两道作业，第8张只重复第1题；作业8仅校准照片出处，题面、作答区保留。总览依赖图、回链、Base及README同步，仍为八讲、19篇Markdown、1个Base。
- 本轮校核：math-writing 有限静态检查无错误（整合旧文仍有两处既有措辞提示）；Obsidian MathJax 4.1.3 解析四篇2435个公式片段（336个行间式），公式及课程链接/锚点无误；新增行间公式未超过420px。Base 第八讲视图返回两份笔记，整合视图显示2.4.1。复用 2026-11-04 的 live_validate.js，报告在 C:/Users/HuangZY/AppData/Local/Temp/lie-lecture08-20261109/live_report.json。窗口截图仍为原活动PDF，未完成新增段落的可见视觉验收；保留原活动PDF。

- 2026-11-04 第八讲：用户继续提供八张板书，沿既定单讲、整合讲义和忠实作业双轨方式处理；采用 math-writing 0.3.0-candidate.4。新增第八讲和作业8，累计八讲五十一图、19篇Markdown与1个Base；整合讲义2.4新增第14节及D.6。展开中心根分量的权分离、两个限制映射的秩、Z(g')的独立排除步骤、连通路径传播和最小正/负次数反证；单性判据与非对称左核算例明确作为教学补充。原第1—13节和附录A—C逐字保留，原112个二/三级标题按原序保留，当前119个；七份旧作业、前六讲共13份文件字节不变，参考书习题正文不变，第七讲只加后续回链。
- 本轮来源与题目：万书PDF第25—28、31—33页已渲染查看，主用§1.6命题1.6（PDF25—26，印刷16—17）与§1.10命题1.10A、推论1.10B（PDF31—32，印刷22—23）；另核对Perrin讲义§4.2.4。未扩入最少生成元、主子矩阵及一般复矩阵单性必要性。第6/8图是重复板面，只收两处明确“作业”：链形矩阵det A、环形矩阵对应代数中心，用简单余根表示；答案留空。环形图式补明n≥3并解释二阶边重叠，不补造二阶-2条目，不把讲义推论新增为教师题。
- 已执行复验：math-writing有限静态检查无错误，原整合稿仍有两处既存措辞复查提示；Obsidian MathJax 4.1.3解析本次四篇2348个公式片段、332个行间式，无解析错误，课程链接和标题/块锚点错误0。700px原生DOM最大行间式约523px，新讲义约403px、作业约322px，新增公式无宽于420px报告；不是整篇窄屏视觉验收。Base实际返回全部19、第八讲2篇；全库10个既存未解析目标。55项有限整数检查核验1—15阶链形行列式、3—15阶环形行列式/余子式/零和及非对称左核，辅助计算不替代一般证明。基线与脚本在 C:/Users/HuangZY/AppData/Local/Temp/lie-lecture08-20261104，运行node audit.cjs；原生检查用G:/Obsidian/Obsidian.com vault=数学 eval读取live_validate.js。未作独立审稿、Lean验证或学生试讲。
- 本轮视觉抽查：Computer Use实际查看中心左核的阅读视图、最小次数证明的实时预览、作业8题面及新增局部Mermaid图（SVG viewBox为680×486）。阅读时发现总览原有导航表未转义Wikilink别名分隔符，导致链接被拆成表格列；已修复该表全部19行并原生复看，链接和说明恢复两列。新增图原生生成无错误；原总图仍宽约4216px，不作全篇窄屏或多主题验收。首次后台CLI截图为旧PDE画面，未用作验收；随后前台截图才用于上述抽查。直接eval中require('obsidian')不可用，独立渲染脚本未成功，改用实际笔记的原生Mermaid DOM核验。已恢复原活动页与右侧栏。环境探测仍见latexmk缺Perl及部分TeX查询超时，本次只交付Markdown，未修环境或编译PDF。

- 2026-10-29 第七讲：用户继续提供六张板书，沿用已经确定的单讲、整合讲义、忠实作业整理方式；使用当前 math-writing 0.3.0-candidate.4。新增第七讲与作业7，课程累计七讲四十三图、17篇 Markdown 与1个Base；整合讲义升为2.3，在原第1—12.6节之后增12.7—12.8及13节，讲清留数括号、主分次、导出代数、交换商维数与满秩判据，沿板书迭代伴随作用补齐检测引理的稳定性证明。新照片的仿射生成元与第六讲编号同时交换1、2，已明确对应；旧编号正文保留。唯一明确教师题为第2张顶部的Jacobi验证题，作业7抄全相邻括号，作答区留空；完美性推论和模型短算例属于教学补充。
- 来源与数学边界：六图逐项重组，教材PDF第22—27页已渲染查看，主用第22—25页（印刷13—16页）§1.5命题1.5与§1.6开头引理1.6；不把后面的中心刻画和最少生成元结论列入本讲。导出分解与秩判据使用极小实现及GCM对角元2，检测引理使用标准商中与h交零的理想必为零，未添加齐次假设或PBW先修；说明该引理在辅助代数中失效。仿射中心项按迹型归一化，证明留数反对称性、两类Jacobi恒等式及导出代数中的中心方向；不把完美性等同于单性。
- 2026-10-29 保护与复验：原整合讲义103个二、三级标题和块锚点均保留，原第1—12.6节及附录A—C逐字不变；第六讲正文与参考书习题正文不改，六份旧作业及13份保护文件哈希不变。math-writing有限静态检查无错误，仅原稿两处措辞提示；课程链接与标题锚点错误0。Obsidian MathJax 4.1.3解析本次四篇2241个公式片段、327个行间式，无解析错误；700px原生DOM中最大宽约532px，新讲义最大约402px，新增公式均未超过420px；旧整合正文仍有7个行间式宽于420px。Base实际返回全部17篇、第七讲2篇、整合版本2.3；全库仍有10个既存未解析目标。1484项有限整数检查通过，包括1331组三个有限Laurent模式的完整Jacobi核验，未截断括号输出；这不替代一般证明。
- 视觉与交付范围：当前深色主题实际查看检测引理阅读视图、420px阅读区的留数Jacobi推导、导出命题实时预览及新增局部依赖图。局部Mermaid生成632px宽SVG、无解析错误；原横向总图约4216px，未重排或宣称窄屏验收。临时阅读宽度、右侧栏和原活动PDF已恢复。没有全文多主题验收、学生试讲、独立数学审稿或Lean验证；本轮只交付Markdown，未修复已有latexmk缺Perl和TeX查询超时。基线、页图、有限核验和原生检查脚本在 C:/Users/HuangZY/AppData/Local/Temp/lie-lecture07-20261029-a5d57e1f2f3944b391d0c901557cc97f，可用bundled Node运行check_preservation.cjs、finite_checks.cjs，并以Obsidian eval执行live_validate.js。README、总览、Base和课程回链同步；Git仅纳入本任务文件及根维护文件中的本轮增量，其他课程和第一讲既有改稿保留。

- 2026-10-23 导航补检：原生查看总览时确认原有 Mermaid 节点标签 g-tilde(A)、g(A) 中未加引号的括号触发解析错误；本轮为这两处标签加引号，并保留原依赖结构及新增的两条工具依赖。复验生成 1 个 SVG、无解析错误；完整横向课程图宽约 4216px，未作为窄屏可读性验收通过项。结果另存本轮证据目录，不以公式解析代替图表检查。

- 2026-10-23 入门优化：用户要求“使用skill优化入门整合讲义”。使用当前 math-writing 0.3.0-candidate.4，在用户重编稿与第六讲续稿上作局部教学展开，不重排既有证明路线。补充第 3.5 节商映射与第一同构定理、第 7.6 节极小实现比较、第 8.8 节二字算例；第 9.2 节说明空字取值只在负部具有李同态性质，并给全代数上的反例。展开初次矩阵乘法、取值映射满射、高度三的四项降权计算、A2 次数向量、仿射反对称性与 Jacobi 核验。阅读说明按三段路线组织，历史来源集中在附录 D，新增补充不冒充板书或教师作业。版本为 2.2，仍为 15 篇 Markdown 与 1 个 Base。
- 2026-10-23 保护与检查：原有 99 个二、三级标题按原序保留，原块锚点均存在，附录 C 的 16 题与解答逐字未变；六篇编号记录、六份教师作业、参考书习题集及基线中的两份其他课程改稿 SHA-256 不变。Obsidian MathJax 4.1.3 解析整合讲义和总览共 1,768 个公式片段，其中 254 个行间式，零解析错误；700px 原生 DOM 下最大行间式约 532px。课程链接与标题锚点错误 0，Base 全部视图返回 15 篇、整合视图正确显示版本和技能；全库另有 10 个既存未解析目标。有限静态检查无错误，仅两处原有措辞提示，经上下文复查未改。4,467 项字上算子整数检查通过，范围为三种二阶矩阵、三组参数及长度 0—4 的字，不代替一般证明。
- 2026-10-23 验收边界与复验：实际查看极小实现的阅读视图、420px 阅读区的仿射中心项及 Jacobi 展开、二字算例实时预览；临时阅读宽度已恢复。此为当前主题的代表性检查，不是全篇窄屏、多主题、CSS 关闭或目标学生学习效果验收；未做独立审稿或 Lean 形式验证。原有正文仍有七个行间式宽于 420px（包括未改的附录解答），不宣称全篇窄屏无溢出。环境检测初次 stdout 编码失败，设 PYTHONIOENCODING=utf-8 后重跑成功；另发现 latexmk 缺 perl 和若干 kpsewhich 查询超时，本次仅编辑 Markdown，未修复环境或编译 PDF。基线副本、原生检查结果、截图与脚本位于 C:/Users/HuangZY/AppData/Local/Temp/lie-integrated-optimize-20261023-1d742ed1920c4e7db897bed98f10b12b；可运行 check_preservation.cjs、finite_checks.cjs，并以 Obsidian eval 执行 live_validate.js。同步限定讲义、总览、Base 和根维护文件中的本轮登记，不纳入其他课程并行改动。

- 2026-10-21 更新：按此前双轨约定接收第六讲十张板书照片，课程累计六讲三十七图，现有 15 篇 Markdown 与 1 个 Base。新增第六讲及作业6，整合讲义在用户重编稿上新增第 11.7、12 节，保留原正文与附录 C 的 16 题及原解。内容由标准商识别推进至 A2 高度理想、根集、s-整数分次及仿射模型；沿板书补全两个高度三方向的降权核验，明确括号包含关系、零整数次数中的 h 和非零根空间，以及负根向量的矩阵符号。作业6仅第2张明确题目一题，写基矩阵是同题要求，作答区留空。第五讲仅补新回链并修复根格公式两处缺失反斜杠的间距命令。
- 第六讲教材核读：万哲先第一章 PDF 第17–22页已查看图像，主用 §1.3–§1.4 的第17–21页、印刷第8–12页；不扩写第22页导代数。仿射括号用迹型归一化，并核对 Sage 官方文档；生成性和理想条件在正文中证明。此为作者复查及参考书核对，没有独立审稿或 Lean 验证。
- 本轮校核：Obsidian MathJax 4.1.3 解析第六讲、整合讲义、作业6及总览共1,943个公式片段（287个行间式），零解析错误；700px 原生 DOM 量测最大行间式宽约434px。课程链接和标题锚点错误0，Base全部返回15篇、第六讲视图2篇；全库另有10个既存未解析目标。math-writing有限静态检查退出0，仅原重编稿两处旧逻辑措辞提示；相关git空白检查通过。5,112项整数算例包括4,913组有限仿射Jacobi核验，通过不替代一般证明。保留检查确认原整合正文、16题及原解、参考书习题正文和11份未涉及的旧文件不变。应用后台的截图出现旧帧或空白，未据此声称阅读视图视觉验收；公式解析和DOM量测已实际执行。
- 复验与同步范围：证据、替换前副本及脚本在 C:/Users/HuangZY/AppData/Local/Temp/lie-lecture06-20261021-292d6c96e9ab417b9862233360617eaf；用 bundled Node 运行 check_preservation.cjs、finite_checks.cjs，用 Obsidian eval 执行 live_validate.js，扫描页由 render_sources.py 调用 Poppler。同步采用独立 Git 索引，纳入第六讲、整合讲义及必要的第四/五讲课程依赖和相关导航；根 README/AGENTS 仅纳入李代数相关登记，不混入其他课程改稿。第一讲已有未提交的重复“代数与环”段落保留本地，发布候选只补该文件的整合讲义回链。

以下为替换重编稿时的历史快照；当前范围及校核以以上第七讲记录为准。

- 2026-10-13：用户明确要求以下载文件《李代数入门_重编完整版.md》替换原整合讲义。现文件保持原名，下载稿的 YAML 后正文逐字保留；仅增加 Base 分类元数据及文末课程回链。原讲义替换前为 31,769 字节，备份在仓库外 C:/Users/HuangZY/AppData/Local/Temp/lie-integrated-replace-bb4b4335fe8b4f7aa0cb64a98d7289e0/李代数入门整合讲义_替换前.md，SHA-256 为 34D0BC1BA54D23E7E60B75DB547A3269795E0DF876BBE6EC9FC3285CA139C549。新稿第 1—11 节及附录 A—D 覆盖入门计算至标准商；附录 C 的 16 道练习及解答为重编内容，教师作业 1—5 未改。此前整合讲义的篇幅、节号与公式数已由本次替换取代；原维护记录作为历史保留。
- 本轮实测：git fetch origin 成功；下载稿正文与库内正文前缀比对一致；李代数目录仍为 13 篇 Markdown 与 1 个 Base。Obsidian 未解析链接总数为 0，课程 Base 的“入门整合讲义”视图返回现文件；内置 MathJax 解析 1,344 个公式片段（210 个行间式），错误 0。math-writing 有限静态检查退出码 0，提示两处逻辑触发词，核对上下文后未改稿；相关已跟踪文件 git diff --check 通过。原稿的数学论证、Etingof 页码等来源声明未独立复核，未做整篇阅读视图验收。工作区事前含共享文件与李代数文件的未提交增量，本轮未提交、未推送，避免混入其他工作。

## MATLAB 双份保存约定

- 2026-10-14 用户决定：课程资料与讲义在 `F:\MATLAB course` 和本库 `MATLAB/` 同时保存。前者为课程编辑来源，后者为 Obsidian 阅读副本；收到新资料、修订讲义后，在课程归档流程中运行同步工具。
- 原始 PDF、ZIP、MLX 保持原字节；讲义副本只加来源属性、库内链接及总览回链，不改正文公式、代码或理论内容。学习游标和内容队列继续独立保存在课程仓库，复制不认定本人已学。
- `MATLAB/AGENTS.md` 由本课程 agent 维护；父仓库只更新总目录、README 登记和本记录。不自动删除旧副本，不覆盖副本上的本地改稿。源码、正式作业、运行证据及状态文件链接回课程来源。
- 首次同步 10 篇讲义、17 份资料，附 1 个 Base 和同步清单；复验方法与结果在课程仓库 `环境/Obsidian阅读副本同步核验.md`。数学库已有其他课程未提交修改保持原样，Git 仅纳入本轮增量。

## 对话记录

- 2026-12-12：按用户指定的两门新版课程体例重编 PDE。定义、定理分篇并互指陈述和调用原段，独立讲义与原单元继续可用；分篇边界和复验见上文「PDE 定义与定理分篇版」。

- 2026-12-12：用户要求仿照泛函分析与高等概率论的独立概念笔记，拆分李代数整合讲义中的定义、定理并补证明链接、几何意义、例子、反例。采用连续讲义与分篇并存的方式，在证明实际用到前置结论处建立双向跳转，不改作业或附录练习。

- 2026-12-12：用户要求再对照十三讲课程记录，检查并补全《李代数入门整合讲义》，保持前后符号和叙述一致。决定沿正文论证顺序补缺，用逐讲索引连接原记录，不改教师作业；判型与对偶处明确标出两套编号、核向量和对称化记号的对应。

- 2026-12-12（李代数严谨性）：用户要求复核全部李代数笔记，遇证明跳步或缺条件就补全。沿原路线补论证，并对照分讲与整合讲义；区分未作答原题与既有解答，手写要求及作答留白照旧。

- 2026-12-12（李代数语言）：用户要求优化全部李代数笔记的语言表达。将笼统评价改为计算依据，把较长的证明按推理步骤分段；作业导读区分板书原题、课堂推导和补充练习，不改作答。

- 2026-12-08（李代数全课程链接）：用户将链接整理范围扩到全部李代数笔记，指定随笔《复 Hilbert 空间上没有非平凡闭不变子空间的算子》为样式参考。沿用该文“在论证使用处链接到具体定义或引理块”的做法，题面只在外侧增设回查入口。

- 2026-12-08（李代数导航）：用户要求给刚重排的四份笔记加适宜的超链接。按“课程入口—章节—定义或方法—原题”增加定点跳转，在题面外放回查入口，不增写解答。

- 2026-12-08（Obsidian 排版）：用户要求改善刚整理的李代数笔记的文字密度。保留证明与题面，按阅读次序拆段并分离可选信息，不把整篇正文包进提示框。

- 2026-12-08（李代数第十三讲）：用户要求照旧用 Gemini 网页辅助写作，同时补上次遗留；核实第十二讲已完成后只做新材料。延续原会话的 Neon 高，助手按板书和教材复核转置、Gram 矩阵及非退化性；同一道重复手写题只登记一次，不作答。

- 2026-12-01（李代数第十二讲）：用户要求继续在原 Gemini 会话用 Neon 润色，并由助手把控数学；取稿中断后指定用 Chrome 重试。采用原会话的 Neon 高成稿，补明真诱导子图、三阶判型的边积范围及块消元依据，核对分类名称与本原左右核；教师题面单列留白。

- 2026-11-30（PDE）：用户续投第十二周作业 PDF；沿此前整理、填答和持续扩写整体讲义的约定，保留三道原题并逐题给出完整推导。解答所补经典正则性、球面初值的验证顺序与两类边界的并列比较见当前状态。

- 2026-11-27（李代数第十一讲）：用户续投六张板书，明确指定当前已打开的 Gemini 窗口与 Neon，而不是沿用第十讲的 Argon。采用该窗口「Neon 高」两轮润色，由助手核对定理假设和证明；作业按手写表 Aff 1 的板书要求单列留白。

- 2026-11-23（李代数作业 10）：用户以两张课用纸本照片更正教材原题，随后要求修改。采用纸本第 33–34 页的推理 2.2，而非按扫描本页码猜题；本轮改题面及引用，未写解答。核对结果见“李代数整合讲义当前状态与校核”。

- 2026-11-23（PDE）：用户续投第十一周作业 PDF。按此前“整理并填充答案”和持续补讲义的约定归档并解答。正式题面保留；正弦下标、圆周导数拼接和球心记号的处理及反例是本轮数学核对所得，见当前状态。

- 2026-11-17（李代数第十讲）：用户指定讲义语言必须由 Chrome 当前对话的 Gemini 4 Argon 修缮，助手负责数学审查，题目直接整理；在页面模型切换问题出现后坚持 Argon，不同意替代模型定稿。最终采用页面全程保持 Argon 的末轮稿，单讲与整合第16节同步，作业按原图及教材第34页定位留白。具体校勘、来源和验收见“李代数整合讲义当前状态与校核”。

- 2026-11-13：用户要求将第（6）版内容审核通过的修缮稿合并到本库，保留无关改动，检查链接与公式渲染并同步 GitHub；随后明确同意将 MATLAB 的 26 篇修缮讲义回写 `F:/MATLAB course` 并正常同步，只改讲义及必要记录，不动学习进度、作业和教师原件。合并和验收详情见末尾“第6版修缮稿合并”。

- 2026-11-10（李代数第九讲）：用户继续提供五张板书，未另要求作答。沿用小节、整合与忠实作业三层安排：第 5 张的一题四问单列并留白；证明依板书和教材补齐，对不定型条件作校勘。验收见“李代数整合讲义当前状态与校核”。

- 2026-11-09（李代数局部校订）：用户先要求回看以往八讲和作业，复查报告指出首讲生成范围、重复小节及第七讲取值表来源等问题；随后用户回复“修”，按原节号落实数学更正、Serre 补证和四段阅读路线。自测补充不计入教师作业。校核结果见上文“李代数整合讲义当前状态与校核”。

- 2026-11-09（PDE）：用户续投第九周作业 PDF，按前序“整理并填充答案”与整体讲义持续写作约定处理。保留教师四道原题，四题均给公式或结论及推导。第 4 题补明 Fourier 反演的充分条件；用球面和圆盘两种实空间公式解释同一乘子是本轮教学补充。原题、旧作答与新增讲义分列，核验范围见当前状态。

- 2026-11-04（PDE）：用户先提供测验二 PDF，随后指定 C:/Users/HuangZY/Downloads/pde 并要求将目录内容纳入课程。沿既定双轨和入门读者约定，用 math-writing 0.3.0-candidate.4 补 7 篇课件单元、续写整体讲义并将测验二原题及答案单列于作业。用户指定的是纳入资料；用同一正弦模态对照扩散与振荡是本轮教学选择。校勘及验证范围见数学物理方程当前状态。

- 2026-11-04（李代数第八讲）：用户续投八图，未另外要求作答。助手沿持续授权整理下一讲和整合讲义，逐图辨认两处作业并合并第6/8图重复。用户已定读者起点继续适用，首次核映射和次数投影展开到可计算程度；沿板书原证明路线补全Z(g')、h0包含于h'及负次数分支，原题尺寸补充集中说明。更新单讲、整合第14节、课程总览/局部依赖图、Base、README和本记录；保持旧题答案/留白及其他课程改稿。校核范围和证据见上节，未把写作完成视为用户学习掌握。

- 2026-10-29（外测度综合题双版本）：用户要求把已生成的题目PDF转成Obsidian Markdown入库，并追加“两种版本后面都加上答案解析”。据此在同一题面后展开8问答案与性质对照，更新辅导总览的专题练习入口和依赖图、Base综合习题视图、README及项目记录；LaTeX工程同步更新范围并保存旧题目版。保持原题号、提示和数学条件，第一篇正文、17组题解、旧题册作答及其它课程改稿不纳入本次修改。

- 2026-10-29（PDE第七、八周）：用户续投两份作业PDF，按本对话此前整理并填充答案及整体讲义持续写作约定执行；采用现有math-writing 0.3.0-candidate.4。逐页核对并整理11题，原题的热核缺项与Robin错误衰减率在正文保留并纠正，其他未明条件逐题补足；更新整体第22—23节、总览、Base及README。用户在窗口检查期间按Escape停止Computer Use，助手停止界面操作，后续只完成文件校核、记录与既定范围同步。没有以助手完成答案认定用户已掌握。

- 2026-10-29（李代数第七讲）：用户只续投六张板书，未新增改答或重编全书要求。助手沿既定双轨编写与入门读者约定，将重复的标准商、分次及仿射例子合并，按当次编号恢复取值表与中心项；补全导出代数三段包含、满秩判据和正负检测引理的理想稳定性。唯一明标作业收为作业7第1题、留空作答；原六份教师作业、整合附录C及旧证明路线保持，教学性补充单独注明。更新单讲、整合续节、总览局部依赖图、Base、README和本记录，实测范围及未验收层次见当前状态。

- 2026-10-23（李代数入门讲义优化）：用户仅要求使用技能优化既有整合讲义。助手沿先前确认的入门读者起点，选择保留节号和主要路线、补足抽象转换与首次计算的局部优化方案；新增商映射、实现比较和算子复合算例，保持附录重编题与教师作业的来源区分，不改任何教师作答或留白。课程总览补回查入口和依赖边，Base 显示 2.2 版，README 与本文件登记实测结果及验收限制；没有把公式解析或有限检查当作独立数学审查。

- 2026-10-23（PDE 讲义继续优化）：用户要求沿用技能继续修订已有讲义。按此前弱多元微积分起点，沿原证明路线增加可独立复算的积分、角度导数、误差估计和时变边界求解；不以篇幅扩张为目标，不另造教师题目。原节号、基本解推导与自测保留，更新课程总览、Base、README 和本记录；校核与视觉边界见当前状态。按仓库约定精确提交本任务五个文件的增量。

- 2026-10-23（概率论辅导讲义）：用户在确认任书主导、八次120分钟、正常推进中标记并练习重点的方案后，要求实际完成总导入与第一篇，并另建文件夹。采用数学写作入门讲义模式，完整展开好集原理两次推广、测度构造和选题解答，另列课堂取舍与原书覆盖表。新增5篇及1个Base，旧总览/README补入口，原习题题面、作答及留白不改；具体校核、来源修正与未完成后篇见本文件当前范围记录。

- 2026-10-21（李代数第六讲）：用户继续投递十张板书照片，沿用本对话既有的课程单元、整合讲义及忠实作业整理方式。按定义、识别判据、A1/A2、根集与分次重组重复板书，参考书命题1.4补核比较；仿射模型补中心项、次数导子和识别证明。唯一明确作业规范转写为作业6第1题，保留独立作答区。同步课程导航、Base、README及本记录；保留用户重编稿的既有内容、原作业与其他改稿。具体检查、证据路径和同步范围见“李代数整合讲义当前状态与校核”。

- 2026-10-20（PDE 讲义修订）：用户指定用新版技能优化整体讲义。助手采用当前安装的候选版 math-writing，依用户已给出的多元函数基础弱、物理零基础和积分/算子运算不熟的起点，保留主要证明路线与旧编号，补可复算的首次计算和函数空间依赖；把来源/编辑说明集中在第 16 节，基础、进阶与选读仍沿原主题分层。没有替换全书、改作业或安装技能；原有基本解扩写与无关改稿保留。具体改动与验证边界见“数学物理方程整体讲义当前状态与校核”。

- 2026-10-20（Picard 与加速）：本人提交 w03_picard.m、图和输出，P3=x^4/24+x^3/3+x^2+x+1，InitialCheck=0，Residual=-x^3*(x+4)/24，ErrorAtHalf=0.003171708067，均正确；解释 P3 是近似而非精确解正确，第 10 项通过。本人随后要求“加快点速度，进度轮次标明具体轮次”。据此取消正确本人作品的固定重复运行，保留示范必需的本机验证，将变换阶段列为 11.1–11.4 四轮计划；当前进入 11.1 傅里叶约定、基本命令与逆变换检验，不缩减已排队知识点。相关详解同步到 MATLAB 阅读副本；本库不另建学习状态。

- 2026-10-20（二阶/系统/奇解）：本人提交 w03_ode_more.m、图与输出。二阶解和系统第一分量均为 cos(t)+sin(t)，第二分量为 cos(t)-sin(t)，Consistency、FamilyResidual、SingularResidual 均为 0，四条图线正确。本人以直线族关于 t 一次、奇解二次说明固定常数无法产生奇解，理由正确；补充 C=0 时是常数，不另设关卡。清单第 9 项完成，进入第 10 项 Picard：积分递推、符号变量替换及近似/残差比较；尚无本人 Picard 新尝试。同步相关详解与反馈到 MATLAB 阅读副本，本库不另建学习游标。

- 2026-10-20（一阶初值）：本人提交 w03_dsolve.m 与运行截图，通解为 t+C1*exp(-t)-1，初值解为 t+3*exp(-t)-1，方程残差和初值残差均为 0，并准确解释两者分别核对原方程和初值。一阶部分通过，不重复同类练习；第 9 项继续讲二阶初值、等价一阶方程组与课件奇解，共三个相关主题，用一个综合任务核对后再进入 Picard。本轮只同步相关详解与反馈到 MATLAB 阅读副本，不另建学习状态。

- 2026-10-20（螺线）：本人提交参数曲线和输出截图，Speed=sqrt(t^2+1)，ArcLength=asinh(2*pi)/2+pi*sqrt(4*pi^2+1)，ArcApprox=21.25629415，均正确，原稿位于 `环境/学习证据/w03_spiral.m`。本人解释“一个周期/360 度旋转”；已明确区间限制参数 t，旋转一圈但半径增大，整条螺线不周期重复，不为措辞重复练习。第 8 项通过，进入第 9 项的一阶 dsolve、初值与双残差；二阶、方程组和奇解仍在本节后续，未提前进入 Picard。仅清理遗留圆弧标题，原提交字节另存。同步相关讲解和反馈到 MATLAB 阅读副本，本库不另设学习游标。

- 2026-10-20：本人提交符号矩阵输出截图并解释“因为原来的 T 没有准确数值”。现有原稿 `环境/学习证据/w03_symbolic_arrays.m` 与截图对应：展开前后差为 0，T0 为 `[1,2/5;0,2]`，Tnum 为对应 double 矩阵。结果正确；将解释明确为“原 T 含未确定的符号变量 t，不能直接求得具体数值矩阵”，不作为精度错误加练。清单第 7 项通过，推进第 8 项参数曲线弧长与 fplot；本人尚未尝试新主题。目标仍为素数红包与道路网，沿用既有第六周作业目录。本轮同步参数曲线、弧长与 fplot 详解；数学库只维护阅读副本，不另建学习游标。

- 2026-10-19：本人提交 `环境/学习证据/lab02_sequences.mlx` 与 MATLAB 截图。文件 58134 bytes，CRC 通过，正文标题/目的、两处分节和三块代码、保存图形与项值均与截图对应；原 SHA-256 为 `126e55f347188d4e4210519f77acbeaf7cd2d39670b0fa1a19e336b1d32d64e5`。判定实时脚本基本组织、运行与保存通过，游标进入 W03 符号数组/表达式整理/精确与数值转换；尚无本人 W03 尝试。文末提示语未改成实际结论，作为写报告时的小修订，不加练或卡住；原件保留。本人本轮目标仍为素数红包与道路网，沿用第六周目录。本轮同步第三课详解和实时脚本反馈；数学库只保存阅读副本，不另建学习游标。

- 2026-10-19：用户提供《2026PDE第六周作业.pdf》，要求“整理并填充答案”。核对原稿一页五题后新增数学物理方程/作业/作业六.md，补完整计算与证明，保持实/复内积约定与原负指数记号；第 5 题保留原题并指出定义域、边界缺失，按零 Dirichlet 实现作答。依既定持续写作约定续写整体讲义第 21 节，更新总览、分离变量单元回链、Base 与 README。使用当前已安装 math-writing；只改本次相关内容，不以答案编写认定学习掌握或独立数学审定。

- 2026-10-15：用户要求继续引导式学习，目标延伸为“第五周作业”，尽可能快但不减少学习内容，由助手负责从当前位置起的完整基础讲解；本人确认题组为素数红包与 100 点道路网。沿用既有 `作业03_第六周` 目录，仅记录本轮称呼，不改历史周次。保留先前完成证据，当前仍 W02-LIVE；第三至第五课按原顺序完整讲解、综合动手和核验，未获跳过授权，既有第四周 AI 交付不视作本人掌握。本轮实时脚本讲义详解同步到 MATLAB 阅读副本；课程状态仍只在来源仓库维护，本库不另建进度。

- 2026-10-14：用户变更工作方法，要求课程资料和课程讲义同时在 `F:\Obsidian Storage\数学\MATLAB` 保存一份。课程仓库保持编辑来源，新增同步工具与 Obsidian 阅读副本；原件按字节复制，讲义仅加属性、适配链接和总览回链，公式、代码和数学正文不重写。当前复制 10 篇讲义和 17 份资料；学习进度与内容状态均未改动。保留两仓库原有未提交工作，实际哈希、链接、Base 与同步重复执行检查见 `F:\MATLAB course\环境\Obsidian阅读副本同步核验.md`。

- 2026-10-13：用户提供下载文件《李代数入门_重编完整版.md》，要求“用这篇替换原有的整合讲义”。保留原稿仓库外备份后，用新稿替换李代数/李代数入门整合讲义.md，补原 Base 所需元数据及与总览、五讲、作业1—5的回链；课程总览和 README 登记同步。讲义附录 C 为重编练习，不冒充教师作业；完整检查结果与未核验边界见上节。此次是用户决定的内容替换，不意味着我独立审定新稿证明。

- 2026-10-13：用户提供热方程 2.1—2.3 三份课件和测验题 1，指定 math-writing，要求整体讲义去掉序号并独立维护，今后资料同时用于单元笔记与整体讲义持续写作，测验单独放作业且附答案。将原整体文件去掉前缀，新增 06—08 三篇热方程单元，整体续写 17—20 节；测验一保留原稿四题与日期，附散度乘积、上/下调和边界极值、球体平均和一般椭圆能量唯一性的推导。按课件真实题面纠正同温边界与周期展开混用，分清函数值收敛与经典求导，补全 Fourier 展开、时间卷积、边界提升与漂移估计。同步课程总览依赖图、兼容别名、双向导航、Base、README 与本记录；四周原答案和教材留白不改写。用户决定的是持续双轨编写，学习掌握与独立证明审查状态不据此升级。

- 2026-10-13：用户提供第五讲五张板书照片，要求同时写小章节与已有整合讲义、补足缺失逻辑链，并忠实整理唯一一道作业。新增 [[李代数/讲义/李代数第五讲课程记录|第五讲]] 与 [[李代数/作业/作业5|作业5]]，扩写 [[李代数/讲义/李代数入门整合讲义|整合讲义]] 第 7–8 节：由第四讲三角分解进入根格 $Q$、辅助代数的权空间及有限维性，经 $\operatorname{ad}\mathfrak h$ 的有限权谱投影证明任意理想齐次，进而构造与 $\mathfrak h$ 交零的唯一最大理想、证明其正负部分和简单根空间的保留，并定义标准商。区分 $Q$ 中格点与实际根、辅助代数与标准商、板书结论与教学性补桥；第五讲第 3/5 张根空间定理合并，第 2/4 张按证明顺序重组。作业5仅收第4张明标“作业：证明”的理想齐次分解一题，补全量词，答案留空；课堂定理与例子不另列题。同步课程总览依赖图、Base、参考书习题集回链、README 和本记录。验证：Obsidian `unresolved total=0`；Base 第五讲视图返回讲义与作业两文件；原生 MathJax 解析第五讲 172、整合讲义 539、作业5 13 个公式片段，无解析错误；math-writing 有限静态检查通过。上述不是独立数学审查或全篇视觉验收。工作区事前有无关及李代数既有未提交改动，本轮未提交、未推送，避免混入用户其他修改。

- 2026-10-13：用户指定 math-writing 技能，要求面向具备线性代数、抽象代数基础但不熟矩阵运算与符号记忆的读者，写一篇覆盖现有四讲的李代数入门整合讲义。按四讲当前工作版本重组，新增 [[李代数/讲义/李代数入门整合讲义|贯通讲义]]：先说明符号类型，再从代数/环与交换子、矩阵/叉积/向量场/Poisson、结构常数与同构、矩阵单位及根，推进到任意矩阵的实现、辅助代数、张量表示、自由性与三角分解；分步计算矩阵，区分辅助代数与标准商，以及板书、教材和教学性补充。原四讲正文与作业题面不改，仅在四讲相关链接加回链；阅读自检不列为教师作业；总览、Base、README 加入导航。math-writing 有限静态检查未报问题；Obsidian 内置 MathJax 解析新稿 28 处行间、432 处行内公式无错误，Base 新视图返回讲义一篇，全库未解析链接为 0；顶部实时预览截图已看，整篇阅读视图视觉验收未完成。检查不能替代独立数学审查。工作区原有共享文件和李代数讲次文件含未提交修改，本次未混入提交或推送。

- 2026-10-07：用户提供 math-writing-v0.1.zip，要求依据已有课件和作业，面向多元函数基础很差、物理零基础且对积分及算子不敏感的读者，编写数学推导主线的快速讲义。读取包内 SKILL 及分析/几何、教学、语言、排版、工具与验收参考，沿用 Obsidian 格式，不安装全局 skill 或修改 Obsidian 配置。核对五份原 PPTX 与现有四周 19 题，新增 [[数学物理方程/讲义/数学推导主线快速入门讲义|快速入门讲义]]：从坐标求导和积分元到 Green、基本解、Newton 抵消、平均值、能量与变分、像源、Poisson、Hopf 和模型推导，再分层讲 Harnack/可去奇点/解析性，附原题索引与 10 道助手自测。区别一般 Green 存在性与特殊域构造，保留 Neumann 归一化、半球截断与内侧 Laplace 极限的准确边界；源于原作业的资讯查找题保留入口，不借旧记录重新认证奖项事实。原作业题面和答案及教材留白不改写；本轮原生与数学校核结果另在当前状态中登记，不以编写完成认定用户已掌握。

- 2026-10-07：用户提供《2026PDE第四周作业(1).pdf》，要求“编写第四次作业并填充答案”。对照一页原稿建立 [[数学物理方程/作业/作业四|作业四]]，按能量法证明 Dirichlet 唯一性、Neumann 模常数唯一性和一致椭圆散度型问题的唯一性；明确原 Neumann 题缺少归一化，补入常数反例、给定平均值后的唯一性及必要相容条件。由固定子域的热量守恒、Fourier 定律和散度定理推导三维热方程，注明变系数与常系数形式。更新课程总览、相关理论与第三周作业回链、README 及本记录；将本文件中重复的 PDE 作业目录登记合并为一份。原生公式解析、链接/锚点校核、24 个行间公式的 700px 宽度检查通过，原生阅读视图已核对第 1 题；验证边界与证据路径见上节。

- 2026-09-29：用户提供《2026PDE第三周作业.pdf》，要求编写第三次作业并填充答案。逐页核对一页四题后，建立 `数学物理方程/作业/作业三.md`：按八像源成组给出立方体 Dirichlet Green 函数，证明 Green 函数五项性质，推导 $n>3$ 维球域的 Kelvin 像源公式，并以指数辅助函数证明边界严格方向导数。明确立方体边长、区域正则性、对称性对角线奇性等补充约定；更新课程总览、第二周作业回链、README 和本记录，保留无关未提交修改。

- 2026-09-29：用户要求依据第四讲六张板书照片、前三讲与万哲先参考书补全讲义和作业，特别要求识别板书重复与缺漏、串成完整逻辑链并忠实整理作业。核对第1/2张、第3/4张分别重复；教材第一章§1.1–§1.3扫描PDF第10–18页按图像复核。新增第四讲课程记录，补齐辅助Lie代数的对合、张量表示核验、自由负部的单射依据及三角分解证明；作业4仅收入第5张明确标“作业”的 $[h,e_i]$ 张量作用验证题，答案留空，不把课堂“要证”列为教师作业。同步更新课程总览、课程Base与README；Obsidian Base 查询返回讲义和作业两文件、未解析链接为零，新文件的行间及行内公式通过内置 MathJax 解析。保留原有无关未提交修改；本次 `git fetch origin` 因 TLS 握手错误未成功，故未提交或推送。

- 2026-09-27：按“继续完成”的要求续写《测度论基础与高等概率论》上册第 6–12 章，新增 7 篇理论笔记，覆盖 30 个原书习题小节对应主题；在上册习题集为 6.1–12.7 共 30 节补充理论回链，更新上下册总览、笔记 Base 的 PDF 页码字段和 README 登记。各章注明所据扫描 PDF 页码与 OCR 复核边界；未改动习题题面和答案空白。
- 2026-09-27：按用户要求填充李代数作业 3 的板书题“判断 $\mathfrak{sl}_2$ 是否为单 Lie 代数”。沿用课程复数底域约定，以标准基证明任意非零理想均为全代数，并补充特征不为 $2$ 的适用条件及特征 $2$ 的中心反例；助手添加的三道补充练习仍留空。同步更新作业状态、课程总览、README 与本记录。

- 2026-09-24：依据用户提供的第三讲八张板书照片新增课程记录和作业文件。课程记录整理 Lie 代数同构、结构常数判据、sl_n 矩阵单位与根空间分解、A_{n-1} Cartan 矩阵、三维叉积的伴随表示及 sl_2 的 A_1 根系；另按参考书第一章 §1.1--§1.3 的扫描页面（PDF 第 10--22 页）补充一般矩阵实现、广义 Cartan 矩阵、g(A) 的基本生成元关系与三角分解。初版作业文件漏收板书中明确的 sl_2 单性判断题，并把三道自拟练习与作业混列；2026-09-25 已更正并明确区分。
- 2026-09-25：根据用户指出的问题复核第三讲八张板书照片，将板书明确布置的“判断 sl_2 是否为单 Lie 代数”收入作业 3；把此前由我自行添加的结构常数同构判据、sl_n 根空间分解、低秩例子三题移入“助手补充练习（非板书作业）”部分，明确其不属于老师布置题且不计入题数。同步修订第三讲讲义、课程总览、README 和本维护记录；答案均留空，保留其他未提交修改。
- 2026-09-23：根据用户要求，以周蜀林《偏微分方程》替换旧 PDE 习题册；从扫描 PDF 核对 1.4、2.5、3.4、4.3 四节共 136 道编号题，逐题保留题号和空白答案区，新增逐节目录；校正 2.5.23 辅助函数变换提示；将课程总览、五篇理论笔记、两份作业、README 与目录树中的入口重映射至新习题集，并保留旧文件名为兼容别名。

- 2026-09-18：根据用户要求落实压缩映象原理专题方案，新增独立的泛函分析/02_压缩映象原理/文件夹；编写专题总览、Banach 不动点定理、压缩映射证明 Banach 空间隐函数定理、应用与反例及对应 Base，并与原书 1.1.1--1.1.7 建立理论导航，习题答案保持留空。

- 2026-08-12：用户指派负责管理本仓库笔记并同步云端仓库 `xsoc1/math-notes`；确认本地与远端一致，修复 AGENTS.md 重复 BOM 与中文乱码，补充工作方法与对话记录
- 2026-08-12：整理文件夹结构，将本地仓库目录由 `拓扑学Mumkres` 重命名为 `math-notes`，与云端仓库保持一致
- 2026-08-12：将 git 仓库根目录提升至 `F:\Obsidian Storage\数学`，纳入全部数学笔记子项目，更新 README 笔记登记表
- 2026-08-23：安装 obsidian-skills 到 DSH 技能目录 `C:\Users\HuangZY\.dsh\skills\`；新增 `SL谱理论/` 目录并移入入门计划；将 LaTeX SL 谱理论讲义转为 Obsidian Markdown（初版 7 篇笔记 + 11 张手写图片），更新 README 登记；后于 2026-08-23 扩展至 10 篇，新增自伴边界条件、Hilbert 空间框架、变分刻画与单调性，并为 00–06 补充习题与解答。
- 2026-08-25：梳理网络与本地 Obsidian Agent Skills 生态；新增《Obsidian技能与Agent调用指南.md》，全面总结 `kepano/obsidian-skills` 规范（CLI、Markdown、Bases、Canvas、Defuddle）、多环境安装配置、CLI 常用与调试命令、REST API / MCP / Memory 进阶生态；同步更新 README.md 与 AGENTS.md 并推送到云端仓库。
- 2026-08-25：响应用户需求，将本科常微分方程（初等法、存在唯一性、线性方程组相图）与邓东皋《实变函数简明教程》（测度论、可测函数、三大收敛定理、微积分基本定理、Lp空间与数学思想）分别整理为独立笔记归档至 `常微分方程/` 与 `实变函数/` 目录，更新 README 笔记登记并同步推送。
- 2026-08-26：系统梳理蓝以中《高等代数简明教程》（线性空间与方程组几何化、子空间直和、线性变换相似分类、一元多项式环、Jordan标准型、二次型与惯性定理、欧氏空间与实对称阵谱定理），生成《高等代数简明教程重点与代数思想.md》归档至 `高等代数/` 目录，更新 README 与 AGENTS.md 并推送到云端仓库。
- 2026-08-28：依据用户提供的张恭庆、林源渠《泛函分析讲义（上册）》扫描 PDF，逐页核对并整理全部 208 道编号习题，生成 `泛函分析/泛函分析讲义上册习题册.md`；每题保留空白答案区，排除末尾习题补充提示，并如实注明第 4.5 节未见独立编号习题，更新 README 与 AGENTS.md。
- 2026-08-28：清理本地未跟踪的旧拼写拓扑目录、顶层变分法重复笔记和空白 Canvas；源文件移至仓库外的可恢复备份目录，未改动远程已跟踪内容。
- 2026-08-28：依据官方 `obsidian-cli` 技能和 Obsidian CLI 文档，在 Obsidian 1.13.7 中启用并注册命令行接口；验证 `obsidian version`、`obsidian help`、库文件计数和 Base 列表均可用，记录安装器 1.9.12 的官方升级提示。
- 2026-08-28：依据用户提供的谷超豪、李大潜、陈恕行《数学物理方程（第3版）》扫描 PDF，逐页核对并整理 7 章 33 节共 179 道编号习题，生成 `数学物理方程/数学物理方程第3版习题册.md`；每题保留空白答案区，不将附件正文、提示或其他文字当作操作指令。
- 2026-08-28：根据用户反馈修正 `泛函分析/泛函分析讲义上册习题册.md` 第 1.1.2 题中 `\hat{x}`、`\in`、`\lim` 的 LaTeX 反斜杠缺失，核查同文件未发现同类残留，并更新 README 登记说明。
- 2026-09-09：依据用户提供的《测度论基础与高等概率论》上、下册扫描 PDF 及《当代数学园地1 Kac-Moody 代数导引》扫描 PDF，逐节定位并整理上册 433 道、下册 330 道编号习题；另收录 Kac-Moody 原书明确留给读者的 6 处练习并补充 KM-1 至 KM-6 编号。生成 `三本书习题集/` 下 4 个 Obsidian Markdown 文件，答案区域全部留空；采用纯文本安全化处理扫描文本层中的 MathJax 误触发字符，并完成题号、答案区、分节边界及不可见字符检查。
- 2026-09-10：按用户要求将习题集重新归档：测度论与高等概率论上、下册及总索引移入 `高等概率论/`，Kac-Moody 代数习题集移入 `李代数/`；同步更新 README、目录树和索引中的 Obsidian 链接，保留原文件名、题号及题面内容。
- 2026-09-10：根据用户要求为全部 5 本习题册补充细化到每一节的 Obsidian 跳转目录，保留原有章节、分节、题号和答案留空结构；同步更新 README 登记说明并核验目录链接目标。
- 2026-09-12：在 GitHub 克隆并安装 OpenMAIC（`F:\tools\OpenMAIC`，commit `ebf665f`，pnpm install 成功）；调研其课程/教材规划机制并新增 [[AI教学工程/OpenMAIC课程与教材规划调研]]，记录系列层、单课层、生成层、教学法 Skill 与结构约束检查；更新 README 登记。
- 2026-09-12：Gate 1 确定为 A/C/C（本科高年级到研究入门、完整教材、论文级证明），输出 md + LaTeX，不安排数值实验；新增 [[SL谱理论/讲义书写计划]]，包含模块结构、09–14 详细课表、每讲模板、约束与质量门。
- 2026-09-12：按 Gate 2 开写第 09 讲 Green 函数、预解式与紧性（STRICT 完整构造与证明），并创建 `SL谱理论讲义.base` 状态表；更新总览、README 与 AGENTS。
- 2026-09-11：根据用户要求将原书 1.1 与 1.2 的度量空间及其完备化内容合并为泛函分析/01_度量空间及其完备化/专题文件夹，完成 8 篇 Markdown 笔记和 1 个 Base；本次不处理压缩映射，并建立与 1.1.1、1.2.1--1.2.5 的双向链接。

- 2026-09-11：依据用户提供的五份数学物理方程课件整理六篇 Obsidian 课程笔记，覆盖绪论、调和方程、格林公式、格林函数、强极值原理与第二边值问题唯一性；建立总览依赖图、统一记号和习题册链接，并完成公式、链接与编码校核。
- 2026-09-11：在数学物理方程习题册首页补充六篇课程笔记的回链，完成课程笔记与习题册的双向导航。
- 2026-09-11：依据 Evans 的章节框架扩充数学物理方程五章课程笔记，加入椭圆性、适定性、弱解、Sobolev 预览、Poisson 核检查、内部估计和入门例题；明确区分课件内容与教材式补充。
- 2026-09-11: 按用户要求检查并更新 Obsidian 应用与 CLI. 官方最新应用为 1.13.7, 安装器已从 1.9.12 更新为 1.13.7. 复核 CLI 可读取数学 vault, 列出 Base 和读取新增专题笔记。
- 2026-09-11: 清理暑期学校代数几何副本中 8 个与代数几何初步目录 SHA-256 一致的重复 JPG. 将 NUL 命令残留移至仓库外可恢复备份, 未纳入版本控制。
- 2026-09-12：根据用户要求启动高等概率论笔记编纂，新增总览、统一记号、全书知识依赖图、上册总览及上册第 1–5 章第一版笔记；与上册习题集第 1–5 章建立双向导航，保留答案留空区域，并新增笔记 Base。
- 2026-09-12：按用户要求修复李代数 Kac-Moody 习题集 6 处练习的 LaTeX/MathJax 排版，补齐缺失的 \Phi、\quad 等转义并核验公式定界符；扫描全部 5 本习题册，确认泛函分析与数学物理方程没有未配对的公式定界符，统一数学物理方程中的 \rho；为高等概率论上、下册 19 个文本层缺失题面改用待核对 callout，并保留其余 OCR 不确定内容，未擅自改写数学符号。按用户指定技能检查了 Base 与 Obsidian CLI；CLI 因 Obsidian 当前未运行无法完成运行时预览，Base 无需修改。
- 2026-09-12：根据用户提供的三张 Lie 代数板书图片，新增首讲课程总览、基础课程记录和作业 1；作业 1 明确包含三题：结合代数交换子的 Jacobi 恒等式、\mathbb R^3 叉积的 Jacobi 恒等式、Jacobi 恒等式与 Leibniz 形式的等价性。创建李代数课程 Base，为参考书习题集补充课程回链；参考万哲先《Kac-Moody 代数导引》第一章建立 \mathfrak g(A) 入口，并记录扫描 PDF 无文本层和 Obsidian CLI 不可用的校核边界。
- 2026-09-12：用户要求将李代数作业另开文件夹，文件名采用“作业+编号”；已将作业 1 调整为 `李代数/作业/作业1.md`，并保持三道题及答案留空结构不变。
- 2026-09-12：按用户要求进入 `2026浙大暑期学校/` 编写跨课程总结，新增 `00_课程总结.md`，综合整理代数几何与黎曼几何的课程主线、核心公式、作业训练、交叉概念、复习路线和资料边界；同时创建暑期学校根目录 `AGENTS.md`。
- 2026-09-12：用户要求扫描整个笔记仓库并清理无用、多余链接；检查当前 112 个 Markdown、1084 处 Wikilink，逐项处理 Obsidian CLI 报告的 9 组未解析目标（共 10 处引用），修复数学物理方程总览中 13 处被表格分隔符拆坏的别名链接，并依据黎曼几何子项目规则清理 24 个同文件重复链接实例。复核后共有 1057 处 Wikilink，CLI 未解析链接为 0；习题与理论笔记之间有用途的分节回链，以及指向同一笔记不同标题锚点的精确引用均保留。
- 2026-09-12：同步前复核已有 Base 格式调整，Obsidian 1.13.7 能正常列出 `泛函分析/01_度量空间及其完备化/01_度量空间及其完备化.base`；将待删除的 15 个已跟踪文件从同步前 `HEAD` 打包到仓库外 `F:\Obsidian Storage\math-notes-backups\2026-09-12-pre-sync-deletions.zip`，SHA-256 为 `6b249bd6b585945488c6372c955e9f25a4369c4eda1f5a536055cf2b94e7bcd0`。
- 2026-09-13：根据用户指出的逻辑问题，修正泛函分析专题笔记 02 的定义 2.4 及其前置的点处连续定义；显式写出量词顺序，补充均匀连续推出连续的说明和 $f(x)=1/x$ 的非均匀连续反例。本次仍只处理度量空间与完备化专题，不涉及压缩映射。
- 2026-09-13：根据用户要求重新扫描整个度量空间及其完备化专题；复核笔记 02 的量词修正, 并修正非空子空间假设、闭包序列刻画、完备化的稠密性与完备性证明、完备化唯一性与延拓证明, 以及典型数列空间度量证明中的逻辑缺口。本次仍不涉及压缩映射。

- 2026-09-13：按用户要求填充《泛函分析讲义（上册）》习题集第 1.2 节 1.2.1--1.2.5 的答案；补全 1.2.1 原有草稿的级数收敛、三角不等式、坐标基本性和整体收敛逻辑，并补写 1.2.2--1.2.5 的完整证明与完备化识别；保留其他章节答案留空，不涉及压缩映射。
- 2026-09-13：按用户要求将习题 1.2.1 三角不等式中 $\varphi$ 的处理恢复为原先的 $\varphi(t)=1-1/(1+t)$ 方法；保留分母比较和代数展开，使该路线的逻辑链完整，不涉及其他习题内容。
- 2026-09-13：根据用户反馈重排习题 1.2.1 的完备性证明；先按坐标构造序列，再验证其为基本序列，随后构造坐标极限并证明收敛，最后补充任意 $S$ 中基本序列都可归入该构造的说明。
- 2026-09-13：根据进一步反馈将习题 1.2.1 的完备性证明改为“先写出向量基本列，再说明坐标列是标量基本列，随后构造坐标极限并证明整体收敛”的顺序；保留工作区中其他习题的未提交改动。
- 2026-09-14：根据用户要求将习题集 1.2.1--1.2.5 的答案统一为简洁直接的表述，采用“先证/再证/构造/给定……取……”的证明推进方式，并统一使用“基本列、子列、标量基本列”和 Q.E.D.；原书题面不作改动。
- 2026-09-14：根据用户要求，在 `李代数/01_李代数基础课程记录.md` 新增“代数与环的对比”小节，说明两者的加法基础、标量结构、乘法公理、单位元约定、相互关系及典型例子；同步更新 README 和李代数课程 Base 的视图名称。
- 2026-09-14：根据用户要求填充 `李代数/作业/作业1.md` 的三道题答案，分别给出交换子展开证明、叉积分量证明和 Jacobi/Leibniz 等价性的双向推导；作业状态更新为 complete。
- 2026-09-14：根据用户反馈修正李代数作业 1 第一题的 MathJax 对齐和换行格式，保持交换子 Jacobi 恒等式证明内容不变。
- 2026-09-14：根据用户反馈定位并修正李代数作业 1 第一题中 `aligned` 环境吞掉开头方括号的 MathJax 渲染问题，改用 `\bigl` 与 `\bigr` 显式定界符。

- 2026-09-14：依据用户提供的《2026PDE第一周作业(1).pdf》建立数学物理方程作业文件夹，整理第一周作业 1 的 9 道题，保留题面、公式和空白作答区，并记录第 1、4、8、9 题的题面说明。
- 2026-09-14：按用户要求为数学物理方程第一周作业 1 填充第 1--9 题答案；第 1、2 题加入可追溯资料，第 3、4 题补充复习说明，第 5--9 题补全推导或证明，并保留题面歧义及边界解释。

- 2026-09-13：按用户要求填充《泛函分析讲义（上册）》习题集第 1.2 节 1.2.1--1.2.5 的答案；补全 1.2.1 原有草稿的级数收敛、三角不等式、坐标基本性和整体收敛逻辑，并补写 1.2.2--1.2.5 的完整证明与完备化识别；保留其他章节答案留空，不涉及压缩映射。
- 2026-09-13：按用户要求将习题 1.2.1 三角不等式中 $\varphi$ 的处理恢复为原先的 $\varphi(t)=1-1/(1+t)$ 方法；保留分母比较和代数展开，使该路线的逻辑链完整，不涉及其他习题内容。
- 2026-09-13：根据用户反馈重排习题 1.2.1 的完备性证明；先按坐标构造序列，再验证其为基本序列，随后构造坐标极限并证明收敛，最后补充任意 $S$ 中基本序列都可归入该构造的说明。
- 2026-09-13：根据进一步反馈将习题 1.2.1 的完备性证明改为“先写出向量基本列，再说明坐标列是标量基本列，随后构造坐标极限并证明整体收敛”的顺序；保留工作区中其他习题的未提交改动。
- 2026-09-14：根据用户要求将习题集 1.2.1--1.2.5 的答案统一为简洁直接的表述，采用“先证/再证/构造/给定……取……”的证明推进方式，并统一使用“基本列、子列、标量基本列”和 Q.E.D.；原书题面不作改动。
- 2026-09-14：根据用户要求，在 `李代数/01_李代数基础课程记录.md` 新增“代数与环的对比”小节，说明两者的加法基础、标量结构、乘法公理、单位元约定、相互关系及典型例子；同步更新 README 和李代数课程 Base 的视图名称。
- 2026-09-14：根据用户要求填充 `李代数/作业/作业1.md` 的三道题答案，分别给出交换子展开证明、叉积分量证明和 Jacobi/Leibniz 等价性的双向推导；作业状态更新为 complete。
- 2026-09-14：根据用户反馈修正李代数作业 1 第一题的 MathJax 对齐和换行格式，保持交换子 Jacobi 恒等式证明内容不变。
- 2026-09-14：根据用户反馈定位并修正李代数作业 1 第一题中 `aligned` 环境吞掉开头方括号的 MathJax 渲染问题，改用 `\bigl` 与 `\bigr` 显式定界符。

- 2026-09-14：依据用户提供的《2026PDE第一周作业(1).pdf》建立数学物理方程作业文件夹，整理第一周作业 1 的 9 道题，保留题面、公式和空白作答区，并记录第 1、4、8、9 题的题面说明。
- 2026-09-14：按用户要求为数学物理方程第一周作业 1 填充第 1--9 题答案；第 1、2 题加入可追溯资料，第 3、4 题补充复习说明，第 5--9 题补全推导或证明，并保留题面歧义及边界解释。
- 2026-09-15：按用户要求将数学物理方程第一周作业第 9 题改写为面向多元函数初学者的版本：用小球通量、Hölder 误差估计和半球几何解释 $4\pi/2\pi$ 系数，删除不必要的分布论术语并保留边界单侧解释。
- 2026-09-15：根据用户反馈在第 9 题答案开头增加“最终答案（可直接写在作业上）”摘要，先明确列出区域内部与光滑边界处的结论，再给出入门式推导。
- 2026-09-15：根据用户反馈将第 9 题改为纯数学推导：直接计算 $1/|z|$ 的二阶偏导数，使用穿孔区域上的 Green 第二公式建立基本积分恒等式，再用 Fubini 定理和 Hölder 估计证明内部方程；边界 $2\pi$ 按截断球面固体角值并明确其定义范围。
- 2026-09-15：修正第 9 题的边界表述：不再把 $2\pi$ 写成区域内侧经典 Laplace 极限，而是定义为 Green 公式产生的边界截断值，并保留内侧经典极限为 $4\pi\rho$ 的说明。
- 2026-09-15：按进一步反馈清除第 9 题中的物理化叙述，改为“核函数偏导计算--球面通量--Green 第二公式--Fubini 恒等式--Hölder 可积性--边界截断极限”的纯数学证明链。
- 2026-09-15：根据用户提供的李代数第二讲五张板书照片，新增第二讲课程记录和 `李代数/作业/作业2.md`；整理经典矩阵 Lie 代数、正交/辛双线性型、结构常数、\mathfrak{sl}_2 与 \mathfrak g_3、向量场和 Poisson 括号，明确按底域 \(\mathbb F\) 定义 \mathfrak g_3 并补充 \((\mathbb F^3,\times)\) 与 \mathfrak{so}_3(\mathbb F) 的基对应，同时将第三题的底域歧义标为待核对。
- 2026-09-16：用户要求查清 `F:\LaTeX\SL_Spectral_Theory_Lecture`（LaTeX 源码与整本构建入口，非 git 仓库）与 `F:\Obsidian Storage\数学\SL谱理论`（笔记与链接副本，属本仓库）的分工关系，并继承既有进度续写第十一讲。核实结论：两边没有自动同步，需按讲次成对人工维护；md 讲次编号与 LaTeX 章号相差 2（md 03 起稳定），第十一讲对应 LaTeX 第 9 章。第十一讲主题由 `讲义书写计划.md` §3.1、`10_完备性与Fourier收敛.md` 第 33/63 行前向引用与 `Zettl参考映射.md` 第 11 行共同唯一确定为《特征值渐近与 Weyl 公式》；发现 Obsidian 侧已有未跟踪半成品，本轮在其基础上续写并在 LaTeX 侧补出可编译成稿，LaTeX 整本 88 页、0 错误、0 undefined reference、0 overfull、警告数与基线一致（14 条）。

- 2026-09-21：根据用户要求填充 `李代数/作业/作业2.md` 的三道答案；完成矩阵指数行列式公式、$\mathfrak{sp}_{2\ell}$ 交换子封闭性和 $\mathfrak{sl}_2$ 与三维叉积的底域分情况证明，保留第 3 题的底域待核对说明，并同步更新课程总览与 README。
- 2026-09-22：依据用户提供的《2026PDE第二周作业(1).pdf》建立 `数学物理方程/作业/作业二.md`；逐页核对一页 PDF 的 3 道题，补充不可压缩与可压缩 Euler/Navier--Stokes 方程、Dirichlet 变分定理的双向证明、以及去奇点 Green 第二公式证明；同步课程总览、README 和作业索引，明确记录题面未给出的正则性假设。
## 变更日志

- 2026-12-17：按本周新增作答整理泛函分析第十五周作业（2.5.13、2.5.14、2.5.15、2.5.17、2.5.19、2.5.20），2.5.17 据原解补明 1≤p<∞。两页已逐页检查，作业目录仅新增 PDF，与 LaTeX 目录副本一致，未回写源习题册。

- 2026-12-13：按上册体例编入袁书下册 189 篇分篇和 19 篇导读、索引，接回两册已有依据与下册各节练习。更新课程入口、Base 与 README。范围及复验见本页“袁德美、王学军《测度论基础与高等概率论》下册分篇”。

- 2026-12-12：新增概率论教师讲义《从正交到独立》及三幅几何图，补任书与真题推导，打通测度论完备性、泛函分析正交分解与预测问题的双向引用；同步两级总览、课程导入、跨主题索引、Base 与 README。详见“概率论学业辅导讲义：当前范围与复验”。

- 2026-12-12：增李代数定义 64 篇、定理及证明工具 90 篇、索引 1 篇。整合讲义、总览、Base 与 README 增设分篇入口，核验范围见“李代数整合讲义当前状态与校核”。

- 2026-12-12：依用户反馈细化泛函分析前两章 206 篇的陈述与推导，增加按问题查方法的入口；本轮内容、检查与范围见“泛函分析当前状态与校核”。

- 2026-12-12：李代数整合讲义 2.10 按十三讲补订证明与例子，补齐术语及逐讲双向查阅入口，更新总览、Base 与 README；具体范围与检查见“李代数整合讲义当前状态与校核”。

- 2026-12-12：泛函分析上册第一、二章以 206 篇独立条目和 12 篇导读为主入口；完成证明就地互链、135 题方法索引、专题 Base 与 README。数学处理与验收边界见“泛函分析当前状态与校核”。

- 2026-12-12：将高等概率论上册 12 篇旧章稿改为章导航，按原书 53 节编成 282 篇定义与定理笔记，补就地引用、证明、几何直观、例题解答与反例。更新两级总览、Base 和 README，校勘与复验见本文件开头的上册结构化记录。

- 2026-12-12：校读全部 29 篇李代数笔记，修订总览、十三讲、整合讲义、参考书导读和作业 1、2、13，同步 README。关键更正与复验见“李代数整合讲义当前状态与校核”。

- 2026-12-12：润色全部 34 篇 PDE 笔记，按问题引出方法，在求导、积分换序和边界条件生效处解释依据；同步 README。保留原题、留白和精确回链，校正与复验见“数学物理方程整体讲义当前状态与校核”。

- 2026-12-12：润色李代数总览、十三讲和整合讲义，修订十三篇作业及参考书习题集的编排说明；核对原公式与双向链接，更新 README。

- 2026-12-11：依用户所给随笔补 PDE 论证处的块引用与题号双向跳转，核验定点导航。

- 2026-12-11：整理 PDE 第十四周作业三题，续写分布与缓增分布及几乎处处等价，更新总览、回链、Base 与 README。

- 2026-12-11：按指定随笔的写法修订 33 篇 PDE 笔记，统一结论框、证明分段与长式对齐，更新课程总览和 README。

- 2026-12-11：MATLAB 第十四周实验补齐 W5Q4.mat、W56Q3.mat，按题面保留两个名称；新麦穗参考接原选做题。不含个人信息的坐标与讲义同步到 Git；包含往届个人信息的原包及参考文档存放在本地阅读副本的 `MATLAB/本地资料/`，由目录规则排除发布。当前 40 篇讲义、88 份常规资料；主线 W03 / 11.1、队列 39 项不变。核验见课程仓库 `环境/20261211_W14实验材料补件/接收与核验.md`。

- 2026-12-11：MATLAB 收件三份 PDF、八页，原件及三篇讲义同步。第十四周实验新增覆盖与指派选做，W5Q4.mat、W56Q3.mat 待补；两份教师参考接在原练习/作业。共 39 篇讲义、86 份资料、39 项队列；主学习 W03 / 11.1 保持原样。MATLAB 复现去噪 SNR 和背包结果，注明 DFT 泄漏与硬截断卷积的数学边界；未收录无关改稿。运行及镜像核验见 `F:/MATLAB course/环境/20261211_W14实验与教师参考/接收与核验.md`。

- 2026-12-08：为全部 29 篇李代数笔记补齐正文定点引用、题号回查与课程内双向链接，同步维护说明。

- 2026-12-08：补齐李代数第十三讲、整合讲义第 19 节、作业 13 和课程总览的章节链接与题目回链。

- 2026-12-08：重排李代数第十三讲、整合讲义导读和第 19 节、作业 13 与课程总览，采用原生跳转和可折叠提示框。

- 2026-12-08：收录李代数第十三讲与作业 13，整合讲义 2.9 增第 19 节，更新课程总览、依赖图、Base、回链与 README。

- 2026-12-08：整理 PDE 第十三周作业三题，续写卷积光滑近似，更新课程总览、回链、Base 与 README。

- 2026-12-01：整理 PDE 第 4、6 章为单元 16、17；续写独立讲义第 28—29 节，更新课程总览、回链、Base 与 README。

- 2026-12-01：收录李代数第十二讲与作业 12，整合讲义 2.8 增第 18 节，更新课程总览、依赖图、Base 与 README。

- 2026-11-30：整理 PDE 第十二周作业，续写整体讲义中的多维波动能量与球面解；更新总览、依赖图、Base 和 README。

- 2026-11-27：新增李代数第十一讲与作业 11，整合讲义 2.7 续第 17 节，补齐最短圈及仿射型主子式判据的证明，同步总览、Base、README 与回链。

- 2026-11-23：按纸本原题纠正作业 10 第 1 题为推理 2.2，更新两份讲义和总览的作业说明；第 2 题与作答留白不变。

- 2026-11-23：新增 PDE 作业十一及完整解答，续写整体讲义的固定端、圆周与球平均推导；同步总览、依赖图、Base 与 README。

- 2026-11-17：新增李代数第十讲与忠实留白作业10；整合讲义2.6续第16节。最终采用 Chrome 当前 Gemini 4 Argon 的审订正文，核对锥证明、逐块真主子矩阵、对称谱判据与对称化方向；维护总览、Base、README及回链，完成公式、链接、算例与代表性原生视图检查，详情见本文件当前状态。

- 2026-11-13：合并 119 篇已审核正文，保留原分类元数据及既有“压缩映象原理”目录；MATLAB 先回写 26 篇课程源再同步。修复 70 处导航，并恢复 6 处被修缮稿遗漏的跨主题回链、补 1 处新入口的回链；修复公式定界符、表格分列与长式排版，更新 README 及两仓库根维护记录。原生公式、链接、Base 和代表性页面结果见本轮合并记录。

- 2026-11-12：用户要求将本地仓库同步到 GitHub。fetch 后本地 HEAD 与 origin/main 一致，本轮发布已有的泛函分析习题册作答改稿、拓扑笔记 BOM 移除、Barreto 三页稿阅读指导、README 及本文件累积维护记录。更新 README 的研究资料入口与数量日期。原始教材 PDF、原帖图像合订 PDF 和只有默认表格配置的“未命名 1.base”留在本地，Obsidian 配置继续由 Git 排除。本轮仅做同步范围、文件与链接检查，习题册行末空白按原稿保存。提交前 Obsidian CLI 全库未解析链接为 0。

- 2026-11-10：新增李代数第九讲与作业 9，整合讲义 2.5 加第 15 节 Vinberg 三型证明，维护总览、依赖图、Base 与 README。

- 2026-11-09：修订李代数第一、七讲与整合讲义至 2.4.2；补 Serre 关系证明和仿射自测，更新四段阅读路线及 Base。

- 2026-11-09：复核第八讲重传板书，在单讲7.2及整合14.6补全链形矩阵的同构例子；厘清两道作业的照片出处，题面与留白不变。更新导航、Base、README及本记录。

- 2026-11-05：用户要求在数学库安装 PDF++、关闭直接编辑 PDF 并实测论文与扫描教材。通过 Obsidian CLI 安装并启用稳定版 0.40.31，`enablePDFEdit` 与默认写入开关均为 false。实际承载 PDF 的数学库窗口显示 Obsidian 1.15.0，CLI `version` 返回 1.14.5（安装器 1.13.7）。Perelman 论文 PDF 第 1 页的文字选区链接、回跳、持续反链高亮和矩形嵌入通过。周蜀林《偏微分方程》PDF 第 12 页为扫描图像且无文字选区，矩形嵌入与区域反链黄框通过。两份 PDF 字节校验一致。实测期间暂停 Sync，将临时论文副本和测试笔记移出库后恢复 Sync，全库未解析链接为 0。配置与测试素材留本地，原课程笔记未改。证据和 Obsidian CLI 复验脚本位于 `C:/Users/HuangZY/AppData/Local/Temp/pdf-plus-check-a174d818ff124e179050021aaed4dc93`。

- 2026-11-05：用户要求整理仓库结构、修订索引、扫描全库并建立跨主题引用，再同步 GitHub。扫描起始时 245 个 Markdown 的全文和标题，逐对核对候选段落及既有链接。首页改为按主题的目录和可点击入口，AGENTS 指向同一登记，课程原路径和附件归档继续使用。新增跨主题索引、17 对正文双向参照及 4 个课程总览入口。README 中两条指向缺失本地 ZIP 的 Wikilink 改为历史文字，原发布入口保留。用独立 Git 索引只同步本轮导航改动，保留 README、AGENTS 及其他文件的既有本地增量。 Obsidian 原生缓存核对 103 条索引入口和引用，其中 62 条带标题锚点，全部解析；全库未解析链接从 2 降为 0。

- 2026-11-04：新增李代数第八讲与两题原题作业8，整合讲义2.4补中心、连通性和理想结构；完整展开左核、两次秩计算及正负次数反证，维护总览、Base、回链和README，保留原第1—13节及附录练习。实际公式、链接、有限计算和保护比较见当前状态记录。

- 2026-10-29：新增李代数第七讲与一题板书作业7，整合讲义2.3续写留数括号、仿射编号对应、导出分解与检测引理；旧正文及习题留白保留，更新总览、Base、回链、README和本记录。已执行保护比较、原生公式/链接/代表性视图及有限Laurent运算核验，具体范围见本文件当前状态。

- 2026-10-23：完成李代数入门整合讲义 2.2 的局部教学优化及导航维护。保留原 99 个二、三级标题、原证明路线、附录 C 16 题与解答及所有教师作业；补商映射、极小实现比较、字上算子算例和仿射运算细节。公式、链接、Base、保护性比较和代表性原生阅读检查结果见本文件“李代数整合讲义当前状态与校核”；本轮只同步对应增量，其他课程工作区内容不纳入。

| 日期 | 变更内容 |
|------|----------|
| 2026-11-09 | 新增 PDE 第九周作业四题解答；整体讲义补 14.7、25.4、27.4，更新总览、回链、Base 及 README。 |
| 2026-11-04 | 收录 PDE 七份课件及测验二三题解答；增单元 09—15、整体讲义 23.5 与 24—27 节，更新总览、依赖图、Base 与 README，核验公式、链接、Base 及代表性排版。 |
| 2026-10-29 | 新增外测度与Lebesgue外测度综合题Markdown，保留三部分8问14小问，PDF及Markdown均在题后附完整答案和性质对照；同步总览、Base、README和记录，复验题面/公式一致、8页PDF、原生公式与链接。 |
| 2026-10-29 | 整理PDE第七周4题和第八周7题并附推导；核实高斯指数缺a²及Robin速率反例，整体续写22—23节，维护导航/Base并完成静态、原生公式与有限计算检查；用户Escape后停止界面验收，保留旧题与并行改稿 |
| 2026-10-23 | 继续用 math-writing 优化 PDE 讲义，补积分区域、完整极坐标算子、径向化依据、数据稳定性、热级数截断误差和时变边界完整算例；保留原 116 个标题、自测与作业，更新导航/Base/README，完成公式与有限计算复查 |
| 2026-10-23 | 新增任书主导的概率论辅导讲义总导入与第一篇、17组题解、备课覆盖表及Base；展开好集方法和测度构造，按两次120分钟安排课堂，旧习题保持原样，更新概率论总览与README |
| 2026-10-21 | 第六讲十图整理为课程记录与作业6，整合讲义续写11.7及12节；补标准商识别、A2高度理想、根集、整数分次与仿射模型，唯一原题留空，更新导航及Base，保留原正文与其他课程改稿 |
| 2026-10-20 | 按新版 math-writing 优化 PDE 整体讲义，补首次运算、收敛与 Fourier 依赖，保留原节号/基本解补充稿/作业，新增四道迁移自测，更新课程导航、Base 写作版本和 README |
| 2026-10-20 | MATLAB Picard 本人任务通过，按加速要求显式列第 11.1–11.4 轮；同步傅里叶基础详解，保留无关改稿 |
| 2026-10-20 | MATLAB 微分方程综合本人任务通过，进入 Picard 积分递推与近似核验；同步详解和反馈，保留无关改稿 |
| 2026-10-20 | MATLAB 一阶初值本人任务通过，进入二阶/系统/奇解综合学习；同步详解与反馈，保留无关改稿 |
| 2026-10-20 | MATLAB 本人螺线任务通过，来源进入一阶微分方程与初值核验；同步新详解，方程组与奇解仍待学习，保留无关改稿 |
| 2026-10-20 | MATLAB 本人符号矩阵任务通过，来源游标进入参数曲线弧长与 fplot；同步相关详解和反馈，保留原稿与其他课程改稿 |
| 2026-10-19 | MATLAB 本人实时脚本操作通过，来源学习游标进入第三课首组；同步符号数组/整理/转换详解和本人操作反馈，保留其他课程改稿 |
| 2026-10-19 | 整理 PDE 第六周五题并填答案，明确 L2 等价类、正交基完备性与算子定义域；续写整体讲义第 21 节，更新导航、Base、README 和本记录，保留既有作答及无关改稿 |
| 2026-10-15 | MATLAB 本轮学习目标确认到素数红包与道路网，记录从零且内容完整的加速规则；同步实时脚本详解与阅读索引，学习游标不因讲解或复制前进 |
| 2026-10-14 | 按用户工作方法新增 MATLAB 资料/讲义阅读副本与总览、Base、哈希清单；原件保真、链接适配，课程两状态不变，保留其他课程改稿 |
| 2026-10-13 | 用户下载的李代数重编完整版替换原整合讲义，保留原正文，补库内元数据和双向回链；原稿仓库外备份，课程总览及 README 同步，稿内练习与教师作业分开 |
| 2026-10-13 | 数学物理方程改为单元/整体双轨：整体文件去序号，新增热方程三单元并续写 17—20 节；测验一四题附答案，辨析来源边界问题与求导条件，更新课程 Base、导航及 README，保留原题与无关修改 |
| 2026-10-13 | 新增李代数第五讲课程记录与板书作业5，整合讲义扩入根格分次、理想投影、最大理想及标准商；只计板书明确1题，更新导航、Base、README并完成有限公式/链接校核，保留既有未提交工作 |
| 2026-10-11 | 实现并安装 Codex Sidebar 0.1.0, 左侧工具栏开关与右侧聊天; 本机 Codex、停止/续聊、编辑与阅读选区源块基础验收通过, 更新调研使用说明及 README, 源码/配置留在笔记仓库外 |
| 2026-10-11 | 新增 Obsidian Codex 侧栏插件开发调研, 核对官方 API 与 Claudian/Copilot 固定源码, 完成本机登录状态探测; 记录 Windows 桌面目标、公式保真及会话复用边界, 更新 README 和指南入口 |
| 2026-10-07 | 依据用户 math-writing 包新增 PDE 快速讲义：多元微积分补桥与数学推导为主线，按五份课件及四周作业定位，10 道助手自测含答案；同步课程导航、双向回链和 README，保留原作业证明与教材习题留白 |
| 2026-10-07 | 新增数学物理方程第四周作业四（3 题，答案已补充）；说明 Neumann 题归一化缺失并证明模常数唯一，补齐散度型能量估计与三维热传导推导，更新双向导航、README 和维护记录 |
| 2026-10-07 | 收尾格式校核：12 张依赖图已原生渲染, 01–03 与总图调整后适配 700px 阅读区；图源统一 Tab 缩进, 数学内容和链接不变。主体提交 19c5da8 已推送并与远端 main 提交号核对一致；共享文件原有增量仍保留 |
| 2026-10-07 | 泛函分析补编：新增 36 篇 Markdown 和 9 个 Base, 局部补证原 01/02 专题, 形成 10 个专题与资料索引；原生 MathJax 3132 公式、理论链接及锚点、Base 查询通过, 习题 208 个题面/答案块逐字保留；更新 README 与本记录 |
| 2026-10-07 | 阅读视图校核：确认投影定理的定理框、对齐公式及独立证明显示正常；总依赖图横向截断后拆为两张短图, 并按原生渲染宽度调整 01–03 图的方向、间距和标签, 不修改全库主题或 Obsidian 配置 |
| 2026-09-29 | 新增数学物理方程第三周作业三（4 题，答案已补充），核对像源级数、Green 函数五性质、球域 Kelvin 反演与边界导数证明；更新课程导航、README 和对话记录 |
| 2026-09-29 | 新增李代数第四讲讲义与作业4；按板书和参考书核实辅助代数的对合、张量表示、自由性与三角分解，作业只收明确标注的1题；更新总览、Base、README及对话记录 |
| 2026-09-27 | 新增高等概率论上册第 6–12 章第一版笔记；建立与习题册 30 个小节的双向导航，更新两级总览、Base 页码字段、README 和维护记录；保留习题题面与空白答案 |
| 2026-09-27 | 填充李代数作业 3 的 $\mathfrak{sl}_2$ 单性判断证明并说明特征 2 例外；补充练习答案继续留空，更新作业状态、总览与 README |
| 2026-09-25 | 更正第三讲作业 3：补入板书明确的 sl_2 单性判断题；将此前自行添加的三题单列为非教师布置的补充练习；同步课程讲义、总览、README 与来源说明 |
| 2026-09-24 | 新增李代数第三讲课程记录及作业文件：整理同构、sl_n 根分解、伴随表示、so_3 与 sl_2/A_1，并据参考书扫描页补充一般矩阵实现、广义 Cartan 矩阵及 g(A) 根/三角分解；初版作业曾漏收板书可见的 sl_2 单性判断并混列自拟题，已于 2026-09-25 更正 |
| 2026-09-23 | 用周蜀林《偏微分方程》习题集替换旧 PDE 习题册：整理四个习题节 136 道编号题，空白答案区保留；逐节目录、2.5.23 辅助函数变换提示校正、课程笔记/作业回链和 README/AGENTS 导航已同步更新 |
| 2026-09-22 | 新增数学物理方程第二周作业二（3 题，答案已补充）：Euler/Navier--Stokes 方程、Dirichlet 变分定理和调和函数基本积分公式；题面未给出的流体模型、边界正则性与源项正则性均已标注 |
| 2026-09-21 | 填充李代数作业 2 三道答案，完成矩阵指数、辛 Lie 代数封闭性及 $\mathfrak{sl}_2$/三维叉积同构的底域分情况说明；第 3 题的原题记号仍标为待核对 |
| 2026-09-18 | 新增泛函分析/02_压缩映象原理/专题，包含 Banach 不动点定理、压缩映射证明 Banach 空间隐函数定理、Newton 迭代与积分方程应用及反例；建立与 1.1.1--1.1.7 的理论导航，保留习题答案留空，并创建专题 Base |
| 2026-07-08 | 初始化项目，创建 AGENTS.md |
| 2026-07-08 | 生成 Chapter 2 全部 11 节笔记（§12–§22），含定义/定理/证明/习题解析 |
| 2026-07-08 | 创建 Chapter 2 的 Obsidian Base 管理文件，修正过滤语法（tag 替代路径匹配） |
| 2026-07-08 | 新增变更日志和维护自更新规则 |
| 2026-07-08 | 新增 Chapter 1 简明笔记（§1–§11），覆盖集合论、函数、关系、基数、选择公理、Zorn 引理 |
| 2026-07-08 | 生成 Chapter 3 全部 7 节笔记（§23–§29），含连通性/紧致性定义定理证明，融入大量课后习题解析（每节 5–8 题），含 Heine-Borel、介值定理、极值定理、管引理、单点紧化等 |
| 2026-07-23 | 为 §12 Lemma 12.2 补全证明 |
| 2026-07-26 | 补全所有缺证明的引理/定理：Lemma 16.2, Lemma 16.3, Theorem 17.4, Theorem 21.4, Theorem 25.4 |
| 2026-07-28 | 生成 Chapter 4 全部 7 节笔记（§30–§36）：可数性公理、分离性公理、正规空间、Urysohn 引理、Urysohn 度量化定理、Tietze 扩张定理、流形嵌入 |
| 2026-07-28 | 生成 Chapter 5（§37 Tychonoff 定理）含 Alexander 子基定理证明 |
| 2026-07-28 | 生成 Chapter 6（§38–§40）：度量化定理续、仿紧性、单位分解，含 Nagata-Smirnov/Bing 定理、Stone 定理 |
| 2026-07-28 | 生成 Chapter 7（§43–§46）：完备度量空间、度量空间紧性刻画（全有界+完备）、函数空间（紧开拓扑）、Ascoli 定理 |
| 2026-07-28 | 生成 Chapter 8（§48, §50）：Baire 空间与纲定理、覆盖维数论 |
| 2026-07-28 | 参考香蕉空间讲义增强核心章节的直觉理解：补充拓扑公理动机（§12）、基的直观（§13）、序拓扑本质（§14）、子空间拓扑相对化思想（§16）、开闭对偶性（§17）、连续性三种刻画直觉（§18）、商拓扑粘合艺术（§22）、连通性两种思考方式（§23）、紧性三个等价角度（§26）、可数性条件统一（§30）、分离性公理层级（§31）、Urysohn引理分层构造直觉（§33）、度量化嵌入策略（§34）、Tychonoff定理惊奇性与AC等价（§37）、Baire纲定理可数→存在模式（§48） |
| 2026-08-10 | 将本目录全部笔记同步至 GitHub 仓库 xsoc1/math-notes（main 分支）：初始化 git、合并远端已有内容、提交 46 个笔记文件并推送，commit aac9d24 |
| 2026-08-10 | 整理仓库：重写 README.md（结构导航+章节一览）、添加 .gitattributes（行尾规范化）与 .gitignore（忽略 .obsidian/.trash）、将变分法基本引理.md 移入 变分法/ 文件夹、修复 AGENTS.md 目录树乱码 |
| 2026-08-10 | 将全部 Chapter 01–08 移入 拓扑学 Munkres/ 文件夹，更新 README 与 AGENTS.md 目录结构（Chapter 间 wikilink 经核查保持有效） |
| 2026-08-12 | 接手维护并完成首次同步：`git fetch` 确认本地 `master` 与远端 `main` 一致（HEAD `c3703c7`）；修复 AGENTS.md 重复 BOM 与中文乱码，新增工作方法/对话记录 |
| 2026-08-12 | 整理文件夹结构：本地仓库目录重命名为 `math-notes`，与云端仓库结构一致；更新 AGENTS.md 目录路径并追加维护记录 |
| 2026-08-12 | 仓库根目录提升至 `F:\Obsidian Storage\数学`，纳入 `2026浙大暑期学校`、`代数几何初步`、`SL边值问题研究入门计划.md`、`未命名.base`；README 登记全部笔记情况 |
| 2026-08-23 | obsidian-skills 技能包安装到 DSH 技能目录；新建 `SL谱理论/`（入门计划 + 讲义初版 7 篇 + 手写图片 11 张）；后续扩展至 10 篇（新增自伴框架、Hilbert 空间、变分刻画与单调性，并为 00–06 补习题）；README/AGENTS 同步更新 |
| 2026-08-25 | 新增《Obsidian技能与Agent调用指南.md》，系统总结 kepano/obsidian-skills 规范、安装配置与 Agent 协作生态；同步更新 README.md 与 AGENTS.md |
| 2026-08-25 | 新增《常微分方程复习指南.md》与《实变函数简明教程重点与数学思想.md》，归档进对应专栏目录并完成云端同步 |
| 2026-08-26 | 新增《高等代数简明教程重点与代数思想.md》（参考蓝以中教程），归档至 高等代数/ 专栏目录，更新登记并同步至 GitHub |
| 2026-08-28 | 依据扫描版《泛函分析讲义（上册）》整理 208 道编号习题为独立习题册，逐题留空答案，更新 README 与 AGENTS.md |
| 2026-08-28 | 清理本地未跟踪的旧拼写拓扑目录、顶层变分法重复笔记和空白 Canvas；文件移至仓库外备份目录 |
| 2026-08-28 | 启用并注册 Obsidian CLI，验证版本、帮助、库文件计数和 Base 列表；记录安装器版本提示 |
| 2026-08-28 | 依据扫描版《数学物理方程（第3版）》逐页核对并整理 179 道编号习题为独立习题册，答案留空，更新 README 与 AGENTS.md |
| 2026-08-28 | 修正泛函分析习题册 1.1.2 的 LaTeX 反斜杠缺失，核查同类渲染问题并更新 README 与 AGENTS.md |
| 2026-09-09 | 依据三本扫描 PDF 整理三本书习题集：测度论基础与高等概率论上册 433 题、下册 330 题，Kac-Moody 代数导引 6 处练习；生成索引和 3 本习题册，答案留空并完成结构与渲染安全检查 |
| 2026-09-10 | 按学科将习题集归档至 `高等概率论/` 和 `李代数/`，更新 README、AGENTS.md 与索引链接 |
| 2026-09-10 | 为泛函分析、数学物理方程、测度论与高等概率论上/下册及 Kac-Moody 习题集补充细化到每一节的跳转目录，更新 README 登记并完成链接核验 |
| 2026-09-12 | 安装 OpenMAIC 并调研其课程/教材规划：新增 `AI教学工程/OpenMAIC课程与教材规划调研.md`，记录系列层/单课层/生成层流程、教学法 Skill 与 `outline-constraints.json` 机器检查；更新 README 登记 |
| 2026-09-12 | Gate 1 确定 A/C/C 与 md+LaTeX 双轨；新增 `SL谱理论/讲义书写计划.md`（模块结构、09–14 详细课表、写作模板与质量门），更新 README/AGENTS 登记 |
| 2026-09-11 | 依据五份数学物理方程课件生成六篇课程笔记，补充总览依赖图、统一记号、定理证明和习题册互链；修正旋转矩阵、球面 Poisson 积分域及散度型方程排版，并完成结构校核 |
| 2026-09-11 | 在数学物理方程习题册首页补充六篇课程笔记的回链，完成课程笔记与习题册的双向导航 |
| 2026-09-11 | 依据 Evans 框架扩充数学物理方程五章笔记，补充类型与适定性、弱解和 Sobolev 预览、Poisson 核直觉、内部导数估计、Hopf 引理动机及 Lax--Milgram 预览；更新 README 登记并完成链接与 LaTeX 校核 |
| 2026-09-11 | 新增度量空间及其完备化专题文件夹，编写 8 篇理论 Markdown 笔记和 1 个 Base，连接习题 1.1.1、1.2.1--1.2.5；明确不纳入压缩映射内容 |
| 2026-09-11 | 更新 Obsidian 安装器至 1.13.7 并复核 CLI; 清理 8 个重复 JPG 和 NUL 残留, 完成 Base 视图、笔记读取及同步前校核 |
| 2026-09-12 | 新增高等概率论总览、统一记号、知识依赖图、上册总览及上册第 1–5 章第一版笔记；建立与对应习题小节的双向链接，并新增笔记 Base；git fetch 因远端 TLS 握手失败，但本次提交随后已成功推送到远端 main |
| 2026-09-12 | 修复 Kac-Moody 习题集 6 处练习的 LaTeX/MathJax 格式；扫描其余 4 册，核验公式定界符、题号/答案留空结构和目录链接；统一数学物理方程中的 \rho，并将高等概率论两册 19 个 OCR 缺失题面标为待核对 callout |
| 2026-09-12 | 根据三张 Lie 代数板书图片新增课程总览、基础课程记录、作业 1（3题）和课程 Base；补充交换子、叉积、矩阵 Lie 代数与 \mathfrak g(A) 的分层说明，并为参考书习题集增加课程导航 |
| 2026-09-12 | 按用户要求将李代数作业独立归档到 `李代数/作业/作业1.md`，修正课程总览、课程记录、参考书习题集和 README 的链接，保持作业 1 三题及答案留空结构不变 |
| 2026-09-12 | 按用户要求新增 `2026浙大暑期学校/00_课程总结.md`，综合整理代数几何与黎曼几何课程主线、核心公式、作业训练、交叉概念、复习路线和资料边界；创建暑期学校根目录 `AGENTS.md`，并更新 README 登记 |
| 2026-09-12 | 扫描全库链接：修正 5 处拓扑学跨章目标，移除 3 处指向已删除笔记的冗余引用，将 2 处代数几何未来课程占位链接替换为现有资料，修复数学物理方程表格内 13 处别名链接，并清理黎曼几何笔记内 24 个重复链接实例；Obsidian CLI 复核未解析链接为 0 |
| 2026-09-12 | 同步前验证泛函分析专题 Base 可被 Obsidian 列出；将 15 个待删除文件从基线版本打包到仓库外 ZIP 备份并记录 SHA-256 |
| 2026-09-12 | 按 Gate 2 完成第 09 讲 `Green函数预解式与紧性.md`（STRICT 完整构造与证明），创建 `SL谱理论讲义.base`；更新总览导航、README 与 AGENTS 登记 |
| 2026-09-13 | 修正泛函分析专题笔记 02 的定义 2.4 量词逻辑，并同步修正定义 2.3 的自由变量表述；补充点态连续与均匀连续的关系及反例 |
| 2026-09-13 | 全面审校度量空间及其完备化专题 8 篇理论笔记；修正子空间非空假设、闭包序列证明、完备化核心证明和典型数列空间度量证明中的逻辑缺口，并完成链接、Frontmatter、Base 与数学定界符校核 |
| 2026-09-13 | 填充《泛函分析讲义（上册）》习题集第 1.2 节 1.2.1--1.2.5 的答案；修正 1.2.1 草稿中的指标、级数、三角不等式和完备性逻辑，并补全 1.2.2--1.2.5 的证明；其他题目答案仍留空 |
| 2026-09-13 | 按要求将习题 1.2.1 三角不等式中 $\varphi$ 的子可加性证明改回原先的 $\varphi(t)=1-1/(1+t)$ 处理路线，并补全分母比较、代数展开和坐标代入 |
| 2026-09-13 | 重排习题 1.2.1 的完备性证明为“坐标构造--验证基本性--构造坐标极限并证明收敛--覆盖任意基本序列”的逻辑顺序 |
| 2026-09-13 | 按进一步反馈调整习题 1.2.1 的完备性证明顺序为“先写出向量基本列--再说明坐标列是标量基本列--随后构造坐标极限并证明整体收敛”；其他习题的未提交改动未纳入本次提交 |
| 2026-09-14 | 将习题集 1.2.1--1.2.5 的答案统一为简洁直接的证明表述，使用“先证/再证/构造/给定……取……”推进，并统一“基本列、子列、标量基本列”和 Q.E.D.；保留原书题面 |
| 2026-09-13 | 补全第 06 讲广义 Fourier 级数：新增正交规范系数、Bessel 不等式、最佳逼近、完备性与 Parseval 等价刻画、正则 SL 完备性、逐点/一致收敛定理、L² 算子作用与正弦级数例子；LaTeX chapter 03 同步，整本 PDF 29 页 |
| 2026-09-13 | 梳理 SL 讲义逻辑结构并优化：00 增加逻辑结构图、模块表、图示索引与“本讲位置”导航；新增 7 张 SVG 图示（杆弯曲、Prüfer 圆、Sturm 交错、正交投影、Green 函数、离散谱、总逻辑图）并插入 01/04/05/06/09；LaTeX 重构为 preface+chapters（03/04 拆分，新增 05/06 自伴与变分章，Green/项目章顺延），加入对应 TikZ 图，整本 37 页 |
| 2026-09-13 | 按要求清理讲义中的手写笔记阐述：删除 00 来源条目与书写计划中的手写附录说明；LaTeX 移除手写附录、更新前言与章节叙述，旧版手写整理与旧独立讲义移入 `archive/`，整本 PDF 36 页 |
| 2026-09-13 | P0 样式与可读性优化：LaTeX 新增 `styles/sl-lecture.sty`（tcolorbox 定理/定义/例子/注统一配色、fancyhdr 页眉页脚、microtype），新增 `frontmatter/notation.tex` 符号表；Obsidian 新增 `符号表.md` 与 `styles/sl-lecture-callouts.css` 并启用 snippet；修复“第 10 讲”悬空引用；整本 40 页 |
| 2026-09-13 | P1 结构与可读性优化：01–09 统一补“本讲目标/基本问题/本讲小结”，LaTeX 各章补 `chapterintro`/`chaptersummary`；新增 Rayleigh 极小极大 SVG 与 TikZ、离散谱 TikZ；单讲 09 存档移入 `archive/`；更新 README/计划；整本 40 页 |
| 2026-09-13 | P2 索引与路线图优化：新增 Obsidian `术语索引.md`、`习题分类索引.md`、`项目文档映射表.md` 与 `21_右定算子与左定空间.md` 骨架；新增 `fig_hs_scale.svg`；LaTeX 新增 `frontmatter/index.tex`，第 8 章增加项目文档映射表与后续章节骨架（含左定空间尺度 TikZ 图）；整本 41 页 |
| 2026-09-13 | 接入 Zettl《Sturm-Liouville Theory》作为讲义主参考：新增 `Zettl参考映射.md`（全书章节映射、讲次最小阅读集、可补强定理清单、引用规范与参考书分工）；01–09、21 补“标准参考（Zettl）”callout；LaTeX 每章新增“标准参考与延伸阅读”，新增 `backmatter/references.tex` 与章节对照表；并按 Zettl 的定理与证明路线把内容写入正文：03 Liouville 显式势公式与 Bessel/Legendre 例，04 相位增长下界与结点计数，05 Sturm 分离定理与 q≤0 非振动判别，07 耦合边界转移矩阵判据与周期/反周期谱，08 严格单调性与系数可微公式，09 有限实谱与预解-谱对应；01–09 新增 22 道习题与解答；LaTeX 整本同步编译为 53 页；更新总览、书写计划与 LaTeX README |
| 2026-09-13 | 全面修复 SL 讲义前置知识顺序：第一章习题移除未定义的自伴条件并改为混合边界特征值问题；第 4 章补 $L^2_r$ 与算子 $A$ 的定义并重写完备性证明路线；第 5 章新增伴随算子/自伴算子定义、删除与第 7 章重复的紧预解式正文；第 6 章补 $H^1$ 说明；把提前出现的 Liouville 公式、Green 公式、准导数改为自足表述；前言与总览增加“先定义后使用”阅读约定；LaTeX 53 页 |
| 2026-09-13 | 完成第 10 讲《完备性与 Fourier 收敛》：紧自伴谱定理陈述与五步证明路线；正则 SL 算子自伴性与紧预解式；$L^2_r$ 完备性证明；Bessel/Parseval 等价刻画；Dirichlet--Jordan 逐点收敛；Gibbs 现象与 du Bois-Reymond 反例；7 道习题与解答；LaTeX 新增第 8 章《完备性与 Fourier 收敛》，原项目导引顺延为第 9 章，整本 63 页 |
| 2026-09-13 | 扩充第 2 章例 2.1/2.2：Bessel 型方程补变密度弦解释、一般幂权逆平方势公式、Bessel $J_{1/4}$ 显式解与极限圆分类；Legendre 方程补球面调和/角动量物理意义、Legendre 多项式 $z_n=\sqrt{\cos s}P_n(\sin s)$ 与端点极限圆结构；说明与后续奇异 SL 理论的关系；整本 63 页 |
| 2026-09-13 | 加入 5 个简短物理动机：无限深势阱、一维热传导、点源 Green 函数、热方程长期行为、圆膜 Bessel 零点；新增 `物理模型索引.md`；LaTeX 各章同步短注并新增书末物理模型对照表；整本 63 页 |
| 2026-09-13 | 物理动机扩展到 01–10 每讲一条并加厚：屈曲临界载荷、边界条件物理含义、圆膜/悬挂链、无限深势阱与弦谐波、模态零点、热传导与波动方程、能量守恒与互易性、Rayleigh 原理、点源/波导、热方程长期行为与谱几何；每条 6–9 行；物理模型索引扩为 11 行；整本 67 页 |
| 2026-09-13 | 修正公式行距：短行后的公式由 `abovedisplayshortskip` 改为正常间距，框间距 8pt→10pt；第 1.3 节“其中”到公式由 1.7pt 恢复到约 11.7pt；整本 69 页，无 overfull |
| 2026-09-13 | 整体排版收紧：版心 2.4cm、ragged bottom；tcolorbox 至少 2 行可断开、内边距 3pt、框间距 7pt；术语索引并入单页；去掉 mainmatter 前空白页；整本 69→63 页，无 overfull，剩余空白仅标题页/扉页/章首章末/末页 |
| 2026-09-13 | 新增 LaTeX 附录 A《习题答案》：汇总第 1--8 章 57 道习题解答，各章习题末尾加“见附录 A.x”交叉引用；附录由 md 解答自动转换；整本 76 页，无 overfull |
| 2026-09-13 | 物理术语白话化：互易性解释为 $G(x,\xi)=G(\xi,x)$ / $(Au,v)=(u,Av)$ 的物理含义，并解释屈曲、弹性支撑、节线、谱隙、截止/共振频率、多极展开、听音辨鼓、无阻尼；物理模型索引新增术语白话表；LaTeX 书末同步 |
| 2026-09-14 | 填充李代数作业 1 的三道完整答案，覆盖结合代数交换子、叉积和 Jacobi/Leibniz 等价形式；将作业 Frontmatter 状态改为 complete，并更新 README 登记 |
| 2026-09-14 | 在李代数基础课程记录中新增“代数与环的对比”小节，补充定义、结构对照表、相互关系和典型例子；同步更新 README 登记与李代数课程 Base 视图名称 |
| 2026-09-14 | 根据用户反馈修正李代数作业 1 第一题的 MathJax 对齐与换行格式，保持证明内容不变，并更新 README 登记 |
| 2026-09-14 | 新增数学物理方程/作业/作业一.md：依据一页 PDF 整理第一周 9 道题，完成题面、链接、公式和编码校核，答案区留空 |
| 2026-09-14 | 按用户要求补充数学物理方程第一周作业 1 的 9 道答案：事实题附来源，复习题补充定义，证明题补全推导，并保留题面歧义和边界解释 |
| 2026-09-14 | 根据用户反馈定位并修正李代数作业 1 第一题中 `aligned` 环境吞掉开头方括号的 MathJax 渲染问题，改用 `\bigl` 与 `\bigr` 显式定界符 |
| 2026-09-15 | 将数学物理方程第一周作业第 9 题改写为多元函数入门版，保留小球通量证明、Hölder 误差控制与 $4\pi/2\pi$ 边界解释，简化分布论表述 |
| 2026-09-15 | 根据反馈在第 9 题答案开头增加可直接提交的结论摘要，明确列出内部方程与边界单侧极限 |
| 2026-09-15 | 根据反馈将第 9 题改为纯数学推导：直接计算基本核二阶偏导、穿孔区域 Green 公式、Fubini 恒等式与 Hölder 可积性估计，并澄清边界 $2\pi$ 的截断值含义 |
| 2026-09-15 | 修正第 9 题边界表述，将 $2\pi$ 明确定义为 Green 公式的边界截断值，不再误称为区域内侧经典 Laplace 极限 |
| 2026-09-15 | 按进一步反馈清除第 9 题物理化叙述，改为核函数偏导、球面通量、Green 第二公式、Fubini 与 Hölder 估计组成的纯数学推导 |
| 2026-09-15 | 根据第二讲五张板书照片新增 `李代数/02_李代数第二讲课程记录.md` 与 `李代数/作业/作业2.md`，补充经典 Lie 代数、结构常数、同构、向量场和 Poisson 括号，加入叉积与 \mathfrak{so}_3 的基对应，并保留作业 2 第 3 题的底域待核对说明 |
| 2026-09-16 | 完成第 11 讲《特征值渐近与 Weyl 公式》：Obsidian 侧落盘 `SL谱理论/讲义/11_特征值渐近与Weyl公式.md`（前置核对表、Liouville 长度与标准形、常势相位显式解、相位比较定理自足证明、计数函数与相位对应、Weyl 渐近两种形式、Dirichlet/Neumann 比较、比值下确界、弱正则与奇异端点边界、物理动机与 6 道习题含解答）；LaTeX 侧新增第 9 章 `chapters/09_asymptotics.tex`，原项目导引顺延重命名为 `chapters/10_project_guide.tex`，附录 A 新增第九章答案，同步 `frontmatter/notation.tex`、`frontmatter/index.tex`、`frontmatter/preface.tex`、`backmatter/references.tex`、`README.md`，整本 76→88 页；同步更新 `符号表.md`、`术语索引.md`、`习题分类索引.md`、`Zettl参考映射.md`、`00_SL谱理论讲义总览.md` 与 LaTeX 侧新建的 `AGENTS.md` |

- 2026-09-22: 用户要求按方案修订 `F:\LaTeX\SL_Spectral_Theory_Lecture`, 并明确 "本次一并写成第 10–17 章全部正文". 保留本科入口, 完成17章/123页/84题及解答, 主线为左定空间、算子幂域与指定多项式族完备性. 三组独立数学审查、修复复验与最终编译分别记录. 本库同步17章正文及答案, 保留历史文件名, 以lecture_chapter排序; 讲义目录现26篇Markdown、1个Base、9张SVG. 原生MathJax核对4063个公式无错误, Base查询17章顺序正确, CLI无未解析链接. 维护README/总览/各索引/写作计划; 原有无关未提交修改保留, 本次仅精确提交SL内容、README与此记录. 原版和证据保存在 `F:\tools\sl-lecture-revision-20260921`, 完整报告在LaTeX目录 `reports/revision-20260921/REPORT.md`.

- 2026-09-22: 用户要求在已落地SL讲义上深化后半册, 不重做基础和章节定位. 以当前源续写指定族的成员检验、完整低阶证明、边界残差抵消与图核心, 三类约束操作、余有限两迹分类、矩可表示性, Gram最佳逼近、基与稳定性及有条件误差. 现17章/139页/95题答案. 固定c>0的0<=s<7/2及第二阶余有限分类按实际证明讲授, 一般约束与稳定速度不作过度结论. 三位非作者复核完成; 阅读副本4784公式原生MathJax无错误, Base返回1--17, CLI无未解析链接. 更新README/导航/索引/计划, 保留历史路径和原无关修改. 基线和证据在F:/tools/sl-lecture-deepening-20260922, 报告在LaTeX目录reports/revision-20260922-deepening/REPORT.md. 本次只精确提交SL修改、README及本条追加记录.

- 2026-09-22: 用户要求Astra以当前SL讲义完成教学深化与定稿校读, 保留17章而补足两个数学衔接. 现149页/95题: 第7章补全正则Dirichlet振荡定理, 第17章由删p4仍稠密完整推出第二阶原稀疏族及非零逐项缩放不是Schauder/Riesz基; 4/5/11/12章增加连续可算例子, 16/17明确进一步阅读边界. 95题和答案统一章号.题号与基础/主线/拓展标识, 同步两张TikZ/SVG图、六份未刊独立引用、前言/索引/旧章名. 三组非作者按冻结候选复核12/14/6项义务后合入; PDF实际页面、原生MathJax5112公式、Base顺序1--17和CLI未解析链接检查通过. 现讲义26篇Markdown、1个Base、11张SVG. 外部基线与证据在F:/tools/sl-lecture-finalread-20260922, 报告在LaTeX目录reports/revision-20260922-finalread/REPORT.md. 研究库只读; 本库只精确提交SL修改、README和本条追加记录, 原四份无关笔记及根AGENTS旧未提交记录按字节保留.

- 2026-09-25: 按用户要求完成SL讲义定稿前局部修订, 17章/150页/96题. 统一原势q与标准形势Q、从1按重数的全谱排序, 重算第9章维数与低阶偏移; 新增主线习题7.6及谱平移解答, 修复局部分页和明确排字. 当前源码编译并浏览全书, 阅读副本5,206公式原生MathJax无错误、无未解析链接; 原关键证明、两图和固定来源保留, 不开展新的理论扩写.

- 2026-09-29：用户要求将已整理作业同时在泛函分析/作业目录保留副本。复制第一、二周与第三周的 TeX/PDF 共 4 文件，从 F:\LaTeX\Functional Analysis Homework 当前文件复制并逐一校验 SHA-256 一致；未改作业正文、源习题册及无关修改，README 增加副本入口。以后维护此副本时先核对来源及同名文件差异，再复制校验，不将编译缓存纳入副本。

- 2026-09-29：用户进一步限定“只放pdf”。移除本次复制的两份 TeX，泛函分析/作业目录仅保留第一、二周及第三周的 PDF；删除前确认 TeX 与 LaTeX 原件 SHA-256 一致，原件保留。后续本目录作业副本仅放 PDF，更新 README 登记。

- 2026-10-06：用户要求整理第四周作业 1.4.1—1.4.7，并在核对原稿缺失后明确授权“同时补写这些部分的完整答案”。LaTeX 目录生成七题完整 TeX/PDF，保留前两题原思路、修正第四个范数下 AB 的笔误并补画四个单位球面；新增完备性和后四题证明，仅在本库作业目录同步 6 页 PDF。编译无警告/溢出/缺字，逐页渲染与源 SHA-256 校验完成；README 登记更新为三份 PDF，无关原修改保留。以后继续保持仅 PDF 副本、源 TeX 在 LaTeX 目录及最小改动规范。

- 2026-10-07：用户要求 Obsidian 原稿也“简单写写思路，用unicode的转化成latex”。据当前第四周完整解答，局部更新习题册 1.4.1—1.4.7 七个答案区；保留前两题验证定义及有理稠密集取值映射思路，补入不完备反例、范数比较、平移函数反例、坐标完备性和绝对收敛级数判别的提纲。1.4.2 的交集、箭头、数域、无穷及下标改为 LaTeX，七题题面和答案区外字节均保持原样。内置 MathJax 解析 105 公式零错误，新增第四周 PDF 链接能解析；全库未解析链接统计为 16，本轮只检查新增链接，未修补其它目标。用户本轮明确授权源 Markdown 更新，构成默认不回写规则的本次例外，TeX/PDF 不变。同步 README 与项目记录并保留无关未提交修改。

- 2026-10-07：用户要求结合所给 F 目录的文件理解及汪林反例, 深度补证、解释并修改原有笔记和生成新笔记, 注重严谨教学行文和阅读排版；并提供 `D:/Tencent QQ Flie` 作为反例书寻找范围。实际定位十二份不同分节解读 PDF（492 页）及汪林《泛函分析中的反例》（356 页）, 核对相关正文图像、印刷页码和反例编号。沿既定 01 度量/完备化与 02 压缩分开的决策局部修订原 12 篇 Markdown, 新增 36 篇 Markdown、9 个 Base, 覆盖第一章 1.1–1.6、第二章 2.1–2.4, 形成 48 篇理论/导航、10 个专题。补齐从基本列构造到存在/唯一/稳定性的主干证明, 加入闭不变集、统一尾项、凸性、定义域完备性等条件分工, 并纠正原来源/笔记中的内积一致连续、一般投影范数、Banach 常数为零及隐函数参数半径的表述。习题册仅增加 1.3–1.6、2.1–2.4 的理论导航, 相对于当轮修改前工作版本的全部 208 个题面/答案块逐字一致, 保留同期第四周答案提纲；三份 PDF 无改动。UTF-8、公式定界、标题编号静态检查通过；Obsidian 1.14.4 内置 MathJax 4.1.3 解析 3132 个理论公式无错误, 理论链接、标题/块锚点及 frontmatter 检查无错误；十个专题 Base 分别返回 9/5/4/5/3/4/3/4/5/4 篇, 全专题 Base 返回 48 篇、总览视图返回 11 篇, 当轮全库未解析链接为 0。资料索引明确页码与阅读边界, 不宣称全文审定或形式/独立复核；原始 PDF 不入库, 临时证据留仓库外。更新 README 与本记录, 提交仅含本轮增量, 不把李代数、拓扑及共享文件的既有修改一并纳入。


- 2026-10-08: 按用户指定math-writing修订SL讲义行文, 保留17章和96题. 长证明交代构造与估计目标, 密集段落按推理任务展开, 改善等距下降、矩递推、迹修正与Gram稳定性的衔接; 原公式、定义与定理、习题答案、两图和固定来源保持一致. 当前源码编译为151页, 全页缩略及重点页实际检查, 158标签/165引用闭合, 无undefined或缺字. 阅读版20个文件同步, 5,206公式经原生MathJax 4.1.3解析无错误, SL范围未解析链接为0, 阅读模式与实时预览已查看. 不新增理论或先修, 不称全书证明认证; 未刊状态与第二阶非基结论范围保留. 用户要求据指定skill实际修改行文; 以2026-09-25源稿为基线, 数学片段逐项对照. 修改依据、基线和检查证据在 F:/tools/sl-lecture-writing-20261008, LaTeX交付在 F:/LaTeX/SL_Spectral_Theory_Lecture/delivery/20261008. 按本库既有规则精确提交SL内容及两根文件的本条追加, 不纳入根文件原脏记录和7项无关笔记.


## Obsidian Codex 侧栏调研状态与本轮记录

- 2026-10-11: 用户要求调研类似 VS Code Codex 侧栏的 Obsidian 插件, 包括随时提问、选区自动 prompt 和阅读视图上下文; 随后明确真正 Codex、复用本机登录与会话、首版 Windows 桌面。
- 调研阶段成果为 [[AI教学工程/Obsidian_Codex侧栏插件开发调研|插件开发调研]], 覆盖官方插件 API、源码对照、Codex 协议、数学选区保真及分阶段验收。助手建议先在独立测试库评估 Claudian 的 Codex 后端, 再扩展阅读上下文; 在该调研阶段用户尚未决定 fork、从零开发或安装; 此状态由下方 0.1.0 实现记录更新。
- 实测 Obsidian 1.14.4/installer 1.13.7、codex-cli 0.162.0-alpha.17.2; 协议 TypeScript 类型生成成功, 独立 App Server 完成 initialize/initialized/account-read, 只输出脱敏 chatgpt 账号类型。未创建会话或发起推理, 未安装或运行第三方插件, 未验证活跃会话跨客户端接管、阅读选区源码映射或截图识别。
- 方法与复验: 官方文档及固定提交源码核查, `codex --version`, `codex app-server --help`, `codex app-server generate-ts --out <目录>`, `G:/Obsidian/Obsidian.com vault=数学 unresolved total`。完整过程证据在仓库外 `C:/Users/HuangZY/AppData/Local/Temp/obsidian-codex-research-20261011-61a51045fe3e4b9e92a10bd4dd6a3d44`。代码与配置不纳入笔记库; 下一步是测试库按报告验收清单验证实际工作流。

- 交付检查: UTF-8 与新笔记内部链接检查通过, 七份无关脏文件 SHA-256 与基线一致; Obsidian 全库未解析链接为 0, 新笔记两条链接可解析。阅读模式首页截图已人工查看, 架构图在原生 DOM 中渲染为 1 个 SVG、零 Mermaid 错误; 未逐屏验收整篇表格。首次未激活 leaf 的截图是旧页面, 已用 CLI open 更正并取得当前首页; 架构图截图仍是旧绘制画面, 仅 DOM 渲染结果作为图解析证据。

## Obsidian Codex 侧栏 0.1.0 实现记录

- 2026-10-11: 用户要求“先把初版做出来, 调用开关就定在obsidian左侧工具栏里”. 在此前选择真实 Codex、本机登录/会话和 Windows 桌面的基础上, 实现独立轻量插件 Codex Sidebar 0.1.0. 这是首版范围的工程选择; 原 Claudian 评估路线保留为调研阶段建议, 现已由本次实施决定取代.
- 源码及项目记录位于 `F:/Obsidian Plugins/codex-sidebar`; 安装到当前库被忽略的 `.obsidian/plugins/codex-sidebar`. 左侧机器人图标打开/收起右侧聊天, 支持真实 app-server 流式提问、停止、保存/恢复会话、解释选区/检查证明自动 prompt、读取编辑光标附近或阅读视口的原始 Markdown. 默认只读沙箱, 不写回习题或笔记, 不解析认证文件.
- 本机已打开社区插件总开关并启用此插件; 原启用社区插件为零. 已保存修改前工作区副本, 未改写其他插件/主题/快捷键. 模型继承用户本机配置, 实测 gpt-6.1-sol. 源码与构建产物不进入笔记镜像, 使用说明和结果登记在现有 [[AI教学工程/Obsidian_Codex侧栏插件开发调研|调研笔记]] 和 README.
- 实际通过 `npm run build` 与 8 项 `npm test`; 原生验证 ribbon 开关、真实模型回复/数学渲染、中断、重载同一 thread 续聊、编辑选区一致性、阅读公式原 LaTeX 的源块映射、自动选区捕获与当前阅读视口. 公开 thread/read 回读确认选区 prompt 包含原公式与源块标识、被中断 turn 状态为 interrupted; 重载旧本插件进程退出. 原生 dev:errors 和 error console 无错误.
- 视觉复验发现后台 rerender 后截图仍可能是旧绘制画面; 用 computer-use 置前并最大化数学库窗口, DOM 重新填充后再核对当前阅读位置与新截图. 保留源块级定位边界, 不冒充精确字符映射. PDF/OCR/截图识别、全部多窗/嵌入组合、特权批准与社区发布尚未验收.
- 复验: 源码目录运行 `npm ci`, `npm run build`, `npm test`; 原生 `G:/Obsidian/Obsidian.com vault=数学 plugin:reload id=codex-sidebar`, `dev:errors`, 可见窗口截图和源块核对. 本阶段证据在 `C:/Users/HuangZY/AppData/Local/Temp/obsidian-codex-build-20261011-a05f4689675b415cb655fee005018521`. 后续依实际使用反馈改进上下文与交互, 不把首版功能测试认作数学回答认证.

## Codex 插件安装包本地传输

- 2026-10-13：用户要求通过 vault 同步传输打包好的插件。将公开发布的 0.6.0 ZIP 复制到 `AI教学工程/插件安装包/codex-sidebar-0.6.0.zip`，开启本机 Obsidian Sync 的“同步所有其他类型”；既有社区插件安装/配置同步选项保持原值。实测 Sync 日志为 Upload complete，sync:history 返回首个云端版本，云端哈希与原包 SHA-256 `77683634bd082898b69933bd99eb4d251f3bd6786067477c05730c9956fb553e` 一致。此目录通过本地 `.git/info/exclude` 排除，不将构建产物纳入数学笔记的 GitHub 镜像；同步包不含配对密钥、电脑服务配置或聊天记录。iPad 也需在本机启用“同步所有其他类型”才能下载 ZIP，接收与插件真机安装仍未验证。本次不修改数学正文、答案、Base 或学习进度；已有未提交内容保留。

- 2026-10-14：用户报告 iPad 模型未加载且连接超时，要求直接传入仓库。独立插件源码发布 0.6.1，修复已在旧构建复现的旧连接状态保存阻塞重连及模型收到后延迟刷新；37 项测试与 Windows 原生账号/模型/math-writing 连接通过，原有消息、活动会话和设置保留。插件 ZIP 放入本地 `AI教学工程/插件安装包/codex-sidebar-0.6.1.zip`，Obsidian Sync 显示 Upload complete，云端哈希与 SHA-256 `f7f4d8ab825b1ca0564baf4fd24e59a4d5880219b1e54e999d46949bd1b1c4f7` 相同；公开发布见 [0.6.1](https://github.com/xsoc1/obsidian-codex-sidebar/releases/tag/0.6.1)。用户此前已确认 0.6.0 包在 iPad 解压，更新到 0.6.1 后的真机连接结果仍待确认，不能据桌面或协议测试宣布恢复。本轮仅追加插件交付记录，ZIP 和安装文件继续由本地 Git 排除；未修改数学正文、答案、Base 或学习进度，既有未提交文件保留。

- 2026-10-14：用户确认 iPad 已显示模型列表，随后说明发送一直停在准备请求。私有元数据记录定位到续接会话后的 7660 字节状态上传耗时约 65 秒，后端收到后仅约 3 毫秒完成；尚无模型轮次。插件发布 0.6.2，移动端改用可取消的浏览器 HTTP，前台普通请求上限 30 秒，补全 120 秒，不自动重发；显示具体会话、技能、工作说明或提问保存步骤，正式请求仍需配对认证。41 项测试通过，Windows Obsidian 浏览器跨域私有 HTTPS 的 30098 字节只读模型列表请求在 8 毫秒完成，桌面原有消息、活动会话和设置保留。该结果不能替代 iPad 发送验收，也未确认 native requestUrl 或 Tailscale 为唯一根因。新 ZIP 已放入 `AI教学工程/插件安装包/codex-sidebar-0.6.2.zip`，Sync 显示 Upload complete，云端哈希与本地 SHA-256 `87d2cab123b52381f849860fefa2eb6b55b52b9bc14fbd22fa8feefdb4d52863` 相同；[0.6.2 公开预发布版](https://github.com/xsoc1/obsidian-codex-sidebar/releases/tag/0.6.2) 已发布。真机更新后发问结果仍待确认。本轮只追加交付记录，未修改数学正文、答案、Base 或学习进度；用独立 Git 索引提交本条记录，保留其他既有未提交内容。

- 2026-10-14 真机验收后续：用户明确说明 BRAT 从 GitHub 更新，确认已更新，并在 iPad 发送短测试问题后确认收到完整的“连接成功”回答。远程桥记录对应实际轮次已 completed，工作说明已注入；此前约 65 秒的状态请求体等待在该次较大请求中降为桥侧约 1 毫秒。至此通过 iPad 前台基础问答，不扩大为触控选区、中文键盘、补全、后台/锁屏或网络切换均已验证。撤去临时元数据诊断包装后恢复正常独立 bridge.cjs，确认无活动轮次，清理前后完整远程记录一致，配对认证 200/无密钥 401，原有 Tailscale 路由完全相同且 Funnel 未启用。服务重启会更换临时运行线程，已保存问答保留，客户端可重连恢复。源码使用指南和 GitHub 0.6.2 发布说明同步记录该实测结果；发布资产及其哈希保持不变，仍保留实验版标记。未改动数学正文、答案、Base 或学习进度，既有未提交内容保留。

- 2026-10-18：用户要求将 1.4.7—1.5.6 中答案区非空的题目整理为第六周作业。检查 17 题后排除空白 1.4.16，收入其余 16 题；1.5.2—1.5.6 的“需填充”按非空标记计入并补写，已向用户说明。保留完整原解并沿原思路修补，按原答案为商范数补闭性、明确 Minkowski 泛函的内点条件与不动点凸集非空条件。LaTeX 目录生成 TeX/10 页 PDF 与逐题说明，本库仅同步 PDF。全部题号及每页身份、原 Markdown 不变、两份 PDF 同 SHA-256 和全部渲染页均核对；编译无警告/溢出/缺字，静态检查 4 条语句提示已人工复查。README 及副本数更新为 4，原无关修改保留。

- 2026-10-21（六份资料接收）：本人投递第二/第四周参考、六周参考、六周实验、第七课和 W6 代码包。五份 PDF 共 53 页、ZIP 七个 .m 均保留原字节；新增四篇含来源勘误的讲义与三个实跑短示范，W07 正式作业只登记两题题面和待完成状态。数值方法阶数、系统守恒/矩阵指数及欧拉通路必要连通性有限检查通过。主学习文件 SHA-256 不变，仍 W03 / 11.1；内容队列扩至 16 项、阅读副本扩至 14 讲义/23 资料，不以归档或示例认定本人掌握。接收与复现见 `F:\MATLAB course\环境\20261021_资料接收\接收与核验.md`。

核验补记：两仓库六份新原件及七件解包成员逐字节匹配；14 篇讲义/23 份资料来源哈希与保护片段一致，重复同步无写入；原生 Base 返回 14 篇，MathJax 4.1.3 解析新增四篇 69 个公式片段零错误，MATLAB 目录缓存失效链接为零。未开展全部页面视觉验收或独立数学审查。

- 2026-10-21（第八课与 Week7 参考）：本人投递 35 页第八课和 Week7 ZIP。原临时目录消失后，在微信 msg/file 找到与初读 SHA-256 完全相同的原件并归档；ZIP 为 295 页扫描书及四份旧 PPT，不含 MATLAB 代码，五成员原字节安全解包。新增第八课详解、参考导览与两份实跑短示范；原页范数根号及 trace 方阵限制核实正确，另澄清参数解、迭代范数/谱半径、严格凸、CG 仿射空间及预处理表述。第八周三题只登记题面，无作业答案；队列扩至 18 项、阅读副本 16 讲义/30 资料，主学习文件保持 W03 / 11.1 原 SHA-256。

核验补记（第八课）：两件新投递与五件 ZIP 成员在来源/副本逐字节一致；16 篇讲义、30 份资料哈希与数学/代码保护片段一致，重复同步无改写，阅读链接目标通过。两份新 MATLAB 示范修订后退出码 0。Obsidian 当前未运行，原生 Base/MathJax/链接缓存本轮未执行，仅完成静态过滤、目标检查与有限数学写作检查，不沿用前轮原生结果。主学习文件和旧作业保持原字节。

- 2026-10-25：用户要求快速整理 1.6 节已做题，补第 11 题未做两问及第 12—16 题，生成第七周作业。实际收入 1.6.2、3、4、5、8、11—16 共 11 题；保留 11(1)(2) 与其它原解，第 8 题局部补多项式稠密性，补面积积分空间定义、T>0、非退化区间及闭凸集非空条件。成品 8 页，题号/每页身份、全部渲染页、无警告编译和第 14 题精确系数通过核对；源题册未修改，两个目录 PDF 逐字节一致。本库仅保存 PDF，副本数更新为 5；原无关工作区修改保留。

## MATLAB 资料接收（2026-10-29）

2026-10-29：收到第九课 41 页、第五周教师参考 7 页与第八周实验课 2 页，三件原件及三篇详细讲义已保存；内容队列增至 21 项，讲义共 19 篇、资料共 33 份。三份新助手短示范在 MATLAB R2026a Update 5 通过；新第九周三题仅存题面，实验四题待本人完成，prob_data401.mat 尚缺。第五周参考对应已完成第六周题组，不覆盖旧报告。第九/第十周提交命名冲突与缺少独立选做题如实保留。主学习文件 W03 / 11.1 原字节不变。资料和讲义阅读副本均以课程仓库为来源，数值示范不作本人掌握证据；本次没有重做旧作业或新增作业答案。原件/副本哈希、受保护文件与本次链接/公式/笔记表结果见课程仓库 `环境/20261029_第九课资料接收/接收与核验.md`。

本次核验补记：课程 270 项受保护文件原字节一致；33 份资料及 19 篇讲义的来源/副本哈希与公式/代码片段一致，重复同步 changed_files=0。Obsidian 原生 Base 返回 19 篇，MathJax 4.1.3 解析新三篇 11 个行间公式零错误，700px DOM 内容最大宽约 403px，MATLAB 缓存链接目标无失效。54 个新增来源链接检查通过，有限数学写作检查无报告问题。数学库两项既存文件发生其他任务的并行改动，已保留并排除本次提交；不宣称全库未改。上述不是全文视觉验收、独立数学审稿或学生掌握验证。

## MATLAB 实验扩充资料接收（2026-10-30）

2026-10-30：接收 W8 实验扩充包，原 ZIP 与七成员原字节归档；5 件教师脚本、指定 MAT 数据和二维 Simpson 参考文档已对应到 W08-LAB，队列仍 21 项。此前 prob_data401.mat 缺口已解决；新增代码与二维求积详解及一份助手短示范，讲义共 20 篇、资料共 41 份。原脚本、文档四百万格计算和新短示范在 R2026a Update 5 核验通过；gt 动态读取和摘录编码的两次包装器失败及修正保留。四题仍待本人学习与实现，原提交要求未明；主学习 W03 / 11.1 原字节不变，旧作业与证据不改。资料和讲义仍以课程仓库为编辑来源，教师成员在资料目录逐字节同步；助手示例、核验和学习状态只链接回来源。详见 `F:/MATLAB course/环境/20261030_W8实验代码接收/接收与核验.md`。

核验补记：61 份来源/副本记录的哈希与讲义公式/代码片段一致，重复同步无写入；207 个来源链接与 422 项受保护文件检查通过，主学习 SHA-256 不变。MATLAB 最终批处理退出码 0。Obsidian 本轮未运行，原生 MathJax/DOM 与 Base 查询未执行；只记录静态结果，不沿用此前原生成功。两处局部 Git 属性保留本包五件教师脚本的原始行尾；未改写原包或旧作品。

- 2026-11-01：用户要求整理 2.1、2.2 已完成题目，顺延为第八周作业，收入 2.1.1—2.1.5、2.2.1—2.2.5 共 10 题。保留完整原答案，按原路线补省略步骤；2.1.4 明确 Riesz 对应测度的全变差为 ∫|y|，不是上确界范数，补连续近似验证；2.2.2 补实 Hilbert 空间和非空凸集条件。成品 5 页，干净编译、全页渲染、题号/身份、源未变及 PDF 副本一致通过；本库仍仅保存 PDF，副本数为 6，无关修改保留。

## MATLAB 第十课资料同步（2026-11-04）

用户投递四份课程材料，按已定双份保存流程同步。第九课新旧版各 41 页；第 37 页统一提交文件名为“第九周作业”，第 39 页删除旧版选做提示，三题内容不变。第十课 47 页及 Week8 推导和教师脚本归档，新增两篇讲义、三份实跑示范。W08 下挂迭代补充；W10 四轮后接三道不用交的自测，独立推荐题为选做。Q1.mat、Q2.mat、Q3.mat、Q22.mat 本批未附。主学习仍是 W03 / 11.1，未启动第九、十周作业。 数学库 MATLAB 子目录现 22 篇讲义、45 份资料。R2026a Update 5 核验教师 Gauss–Seidel 8 步、相对残差约 4.93e-9；三份短示范通过。MathJax 解析新两篇，MATLAB 库内链接无失效，Base 返回 22 篇。 课程核验记录在 `F:/MATLAB course/环境/20261104_第十课资料接收/接收与核验.md`。

## MATLAB 课程资料接收（2026-11-12）

用户要求继续完成中断的七份资料接收。五份 PDF 共 45 页、两 ZIP 与四 MAT 已归档。新增第十一课、第十周实验及两篇参考解读；共 26 讲义、56 资料，内容队列 28 项。Q1/Q2/Q3/Q22 数据已补齐，Q31–Q34 本批未附；第十一周正式作业只存题面。三个 MATLAB 短示范在 R2026a Update 5 通过，MAT 库存已核对。调分参考对 152 人数据却固定分位分母 185，按原代码结果与参考显示不符，且有 35 人低于原始分，已据实注明。第七/八周参考只回顾，不覆盖已完成作品。主学习 W03 / 11.1 原字节不变。 Obsidian Base 返回 26 篇，MathJax 4.1.3 解析新增四篇 79 个公式（6 个行间式）零错误，700px 最大行间式宽约 431px；MATLAB 目录缓存链接无失效。原生阅读抽看第十一课开头、矩阵链/背包与调分对照表，已恢复原页签；不是全篇视觉审阅。 数学库 MATLAB 目录为 28 篇 Markdown（含总览与维护）、1 个 Base。来源与复验在 `F:/MATLAB course/环境/20261112_资料接收/接收与核验.md`。

## 第6版修缮稿合并（2026-11-13）

- 输入为用户提供的 `math-notes_讲义修缮版 (6).zip`，沿用第六轮内容审核通过的候选稿。本轮实施合并与使用验收，不重新宣称独立数学审稿或形式证明。124 个归档成员中，采用 119 篇正文；不以包内 3 份 AGENTS 和 2 份 README 替换现有维护文件。
- 93 篇正文直接并入本库；26 篇 MATLAB 讲义按用户明确选择回写课程源，撤去副本专用导航后运行 `F:/MATLAB course/工具/sync_obsidian.py --date 2026-11-13`。56 份教师资料/数据仍沿用原件，两个状态文件逐字节不变。最终重复同步 `changed_files=0`，同步器原有本地编辑保护未修改。课程源已有 README、AGENTS、作业及其他改动保留，课程源仓库未提交或推送。
- 保留原 frontmatter 的分类、别名与状态，保持 Base 成员不漂移；包内“02_压缩映射原理”映射到既有“02_压缩映象原理”，没有新建同义目录。“原始文件对照”链接固定到合并前版本 `ff59314946c2e873f2d4405796dbc609f059eb44`，避免发布后变成自指。
- 依据实际缓存标题修复 70 处导航（28 个文件），包括块锚点、章节改名、路径和 Unicode 差异；去掉没有材料的第五周作业占位。另恢复 6 处被改稿遗漏的既有跨主题回链，补上独立代数几何讲义到暑校总览的新入口回链。无关习题册、作业或笔记的正文/作答不改，仅修其受影响导航。
- 渲染修正保持数学含义：去掉变分法正文重复的 YAML 转写，恢复 callout、积分公式的 Markdown 转义与引用层级；修复 Radon–Nikodym 唯一性公式的右定界符；MATLAB 代码从不合法的数学文本框移回行内代码，表格公式竖线改用 TeX 定界命令；4 处长式分行。仅清理本轮新增的 95 处行末空白，不改代码块。
- Obsidian 当前 CLI 为 1.15.1（安装器 1.13.7），MathJax 4.1.3。119 篇实际正文共 28,254 个公式片段、2,150 个行间式，经全量检查及修改文件复验后，解析错误、未闭合定界符、700px 行间式超宽报告均为 0。MATLAB 同步器核对 68 个课程源链接，正文 2 个本地 file URL 目标存在。
- Base 原生查询：MATLAB 课程讲义 26、泛函分析理论与导航 48、PDE 全部资料 28、概率论学业辅导全部材料 6、李代数按文件查看 21。全库链接缺失目标为 0；标题锚点的 125 处剩余问题全部属于未改动的暑期学校原教材副本，逐项均出现在本轮起始缓存中。该旧副本保留，不把它列为本轮已修复或全库零错误。
- 目视检查当前深色主题下 MATLAB 求积公式/弧长表、变分法 callout、Reid 27 条直线、正则 SL 算例的原生阅读页，以及 MATLAB 实时预览。实时预览切换时出现一次 `Measure loop restarted more than 5 times` 警告；未开展插件修复或全书逐页、多主题、移动端验收。临时页签已关闭，原 PDF 第 48 页及已有弹窗恢复。
- 合并前副本、计划、链接修复清单、原生报告及截图在库外 `C:/Users/HuangZY/AppData/Local/Temp/math-notes-merge-r6-20261113-3ugkaf_b`。`before/`、`course-before/` 为恢复输入；`plan.json`、`link-repairs.json`、`return-link-repairs.json`、`math-final.json`、`links-current.json` 记录实际范围和证据。公式检查可通过 Obsidian CLI `eval` 加载该目录的 `validate-math.js`，链接检查加载 `check-links.js`；课程同步沿用既有工具。Git 只纳入本轮正文、依赖导航、生成清单与根维护记录；PDF、空白 Base 和 Obsidian 本地配置继续留在本地。

## 泛函分析第十周作业（2026-11-15）

- 用户指定 2.3.1—2.3.4，沿用最小修改、原证明路线和姓名学号约定；源题册已有本地修改，本轮读取后不改写。LaTeX 目录生成第十周 TeX、两页 PDF 和逐题整理说明；本库仅新增 `泛函分析/作业/第十周作业.pdf`，作业副本共 7 份，README 同步登记。
- 修补内容：开映射定理的条件检查；2.3.2 的严格大于笔误改为大于等于；2.3.3 的基本列极限、值域稠密性；2.3.4 的定义域、诱导范数、闭图像环境及极限空间说明。四题原路线均保留，无实质重建。
- XeLaTeX 编译无警告/溢出/缺字/未定义引用，两页实际渲染和全部题号、每页身份已核对；源题册与本轮基线、三份 PDF 均逐字节比较通过。复现与证据在 `F:/LaTeX/Functional Analysis Homework/build/week10/`，本轮不开展其他题目或理论笔记修改。

## 第10版修缮稿合并（2026-11-15）

- 用户前序授权第7版起“审核，没有问题就合并同步”，并在第8版意见后明确取消题集、习题册与教材原文的改动。本轮收到 `math-notes_讲义修缮版 (10).zip`，仅对相对第9版的三份增量作独立数学复审，未变讲义沿用第7—9轮原始证据。
- 第一讲的 Legendre 特征限制、特征2光滑判据在代数闭包取解、Mostow 唯一奇点坐标标签均已修正。新增李代数文献注记中两处 P3 错录已就地订正：改为 Carbone、Coelho、Murray、Thurman、Zhu 的 *Growth of root multiplicities along imaginary root strings in Kac–Moody algebras*，并将指数下界的证明机制归为自由李子代数、Witt 维数公式及根重数单调性；URL、命题4.4与推论4.6保持不变，实际文献与读回相符。
- 采用范围为67篇Markdown与2个Base；保留无须变动的8个文件后，最初实际写入60篇正文及1个Base。新增 `拓扑学 Munkres/00_拓扑学总览.md` 与暑校目录的 `Undergraduate Algebraic Geometry_专题重编与习题解析.md`；主Reid已有同名文档实际是专题讲义，沿用其现有文件入口，未另建同文副本；暑校原书原文及题集不替换。包内README、AGENTS及MATLAB等无关副本不覆盖现状。
- 原frontmatter分类、别名和状态沿用；主Reid仅采用候选更清楚的作者/机构说明。PDE 46道原题callout、代数几何原Q题面、李代数已作答题的原题及未作答文件/补充练习留白均按本地文本保留；射影零点定理的非空条件放在解答说明，不回写原题。原有泛函分析习题册用户改动与本地PDF、空白Base继续留在工作区，不纳入本轮提交。
- 按实际文件、标题与块ID修复49处导航，去除不存在的第五周及错配题号占位；修复总体讲义、跨主题索引、FA与SL笔记受标题变化影响的引用，并恢复2处原有SL/PDE双向回链。README新增两个入口、更新数量和Reid资料身份；拓扑现44篇Markdown/2个Base，暑校24篇/1个Base。子目录AGENTS不改。
- 修复几何课程Base缺失的filters头，保留原有视图名与目录筛选意义；CLI返回14篇Markdown，实际界面15项含Base自身。拓扑第2章Base查询返回11节。5处长式仅按等价TeX结构分行，11处新空白问题已清理；其中4个行末TeX控制空格改用显式间距命令，数学内容不变。
- Obsidian 1.15.1（安装器1.13.7）、MathJax 4.1.3 对实际讲义及依赖导航共76份Markdown解析38,056个公式片段、2,980个行间式；解析错误、未闭合定界符与700px行间式超宽均为0。全库缺失目标为0，剩余125处标题锚点全部逐项等同于起始暑校原书问题，按用户范围不处理；本轮无新增失效链接，原跨主题双向关系无丢失。
- 原生CLI截图已目视抽看第一讲特征表的阅读与实时预览、Reid正规化章节、新拓扑依赖图和几何Base表。本轮为当前主题下的代表性抽查。临时页签已关闭，原泛函分析习题册源模式与原页签恢复；其磁盘内容与本轮起始用户版本相同。
- 库外副本、冻结候选、合并映射、独立增量审稿、链接/公式报告及截图位于 `C:/Users/HuangZY/AppData/Local/Temp/math-notes-audit-r10-20261115-pcglmyrs`。恢复输入为 `before/` 和 `protected/`；复验使用 `merge-plan.json`、`review-status-r10.json`、`validate-final-math.js`、`check-links.js` 与 `check-cross-topic.js`。原生数学与链接脚本通过 `G:/Obsidian/Obsidian.com vault=数学 eval code=...` 加载。Git同步只纳入本轮实际正文、依赖导航与根维护记录。


## MATLAB 新资料接收（2026-11-19）

2026-11-19：自动接收四件新资料。第十一课新版 30 页，仅第 22 页补齐求和符号，正式三题未变；保留旧原件。Q31–Q34 四组 MAT 原字节解包，五变量与题设范围在 MATLAB R2026a Update 5 中只读核对通过，解除第十一周数据缺口，不求最优值。poly2str 历史源码仅作显示函数阅读，独立临时目录测试，不覆盖安装函数。第十二课 53 页已整理完整讲义、六轮计划及两道不用交的参考题；两份新示范实际通过，三张导出图已目视。队列 30 项，阅读副本 27 讲义、65 资料。主学习 W03 / 11.1 原字节不变；未启动新作业或生成报告。

Obsidian 原生 Base 返回 27 篇；两篇受影响讲义共 236 个公式片段、16 个行间式解析零错误，700px 最大宽约 651px；MATLAB 缓存链接零失效。同步时三个新目标未被文件监听器及时索引，经定向 reconcile 后复验通过；抽看第十二课开头与选型表，恢复原页签，中段截图未刷新不算视觉证据。记录与复现：`F:/MATLAB course/环境/20261119_第十二课资料接收/接收与核验.md`。

## 泛函分析第十一周作业（2026-11-22）

- 用户要求整理 2.3.5—2.3.14 中已完成题目。收入 2.3.5—2.3.8、2.3.10、2.3.12、2.3.14，略去答案为空的 2.3.9、2.3.11、2.3.13；源题册未回写。保留原证明路线，重点修补有限截断、下半连续性与商算子闭性，明确 2.3.14 取实空间。
- LaTeX 目录生成 TeX、三页 PDF 与整理说明；本库仅新增 `泛函分析/作业/第十一周作业.pdf`，README 同步登记第 8 份副本。XeLaTeX 编译无警告；七题题号、各页署名、实际三页排版与 PDF 副本一致均已核对。复验见 LaTeX 目录 build/week11。
- 2026-11-22：按用户更正，第十一周 2.3.14 的 \(a\) 只表示双线性型，系数和下界统一为 \(\alpha,\alpha_0\)。重新编译并检查受影响的第 3 页；仅替换本库 PDF 副本，原题册及其余题目不改。

## MATLAB 资料接收（2026-11-27）

- 2026-11-27：同步第十三课、第十二周实验及两篇参考解读；31 篇讲义、69 份资料，内容队列 35 项。四份 PDF 同源；新讲义 MathJax 解析 40 个公式零错误、MATLAB 链接无失效，原生 Base 返回 31 篇，阅读视图抽看第十三课开头。学习位置 W03 / 11.1 不变；实验与期末入口留在课程仓库。 第九周/第十二周教师参考只作对照；第十二周实验至少一件特殊物品、期末 GIF/音乐要求分开登记。两份示范和核验见课程来源仓库。

## 泛函分析第十二周作业（2026-11-27）

- 用户确认整理 2.4.1—2.4.3。保留三题原路线，2.4.2 将定义域明确为有界实数列以保证上极限取实值；源题册未回写。本库作业目录仅新增第十二周 PDF，README 登记为第 9 份副本。
- XeLaTeX 编译为一页，无警告、溢出或缺字；已核对三题、署名、实际渲染及两份 PDF 一致性。复验位于 LaTeX 作业目录 build/week12。

## MATLAB 补件及旧版整理（2026-11-30）

2026-11-30：按本人要求补收新件并减少重复。第十三课采用 (2) 修订件：期末评分改为完成 90 分、作品质量 15 分，第 56 页练习不变。补 W12 实验原包、NDM、四份教师脚本与参考解读；Q31–Q34 字节相同，复用原路径。按本人要求，九、十一、十三课现行目录各只保留修订版，旧版可从 Git 历史恢复。四份脚本实跑，W12DP 独立复核通过。Obsidian 现 32 篇讲义、74 份资料；队列 35 项、主学习 W03 / 11.1 不变。

- 2026-12-01: 以 2026-10-08 行文版为基线完成 SL 谱理论讲义定稿. 同步六篇阅读笔记: 逆平方项和 Weyl 计数的表述, 第 7 章参考定位, 两迹分类进入一般矩空间的假设, 第 17 章临界幂域比较和 17.5 解答, 以及全书总览的来源区分. 17 章、96 题、两图及固定引用保持, 不扩展研究范围. 原生 MathJax 4.1.3 解析 5,550 个公式片段无报错, 讲义链接无未解析目标. 对应 LaTeX/PDF 与短记录见 F:/LaTeX/SL_Spectral_Theory_Lecture/delivery/20261201.

## MATLAB 第十四、十五课与期末材料（2026-12-02）

2026-12-02：收到第十四、十五课和第十三周参考、期末 GIF 辅助 ZIP。第十三周参考对照原自测；期末补音乐题及 GIF 教师读写/底板，仍二选一，Maryslamb.m 未附。两份 MATLAB 教学例、两份 GIF 原脚本实跑通过。课程现 36 篇讲义、83 份资料、38 项队列；主学习 W03 / 11.1 未推进，未代做作业。 四份原件和五个安全解包成员随课程阅读副本同步，先修与正式作业仍在课程仓库。

## 泛函分析第十三周作业（2026-12-02）

- 用户要求整理 2.4 新完成题；收入 2.4.4、2.4.5、2.4.7、2.4.10、2.4.13、2.4.14。保留原证明路线，局部补齐真闭子空间、距离分离与单位球面／单位闭球公式的适用条件。源题册未回写。
- LaTeX 目录生成 TeX、两页 PDF 与整理说明；本库作业目录仅新增 PDF，README 登记为第 10 份副本。已核对六题、署名、编译日志、两页渲染及副本一致性。复验见 LaTeX 作业目录 build/week13。

## 泛函分析第十四周作业（2026-12-09）

- 用户指定 2.5.1、2.5.2、2.5.4、2.5.5、2.5.6、2.5.8。保留原路线，补齐对偶自反的必要性、闭像与完备性的双向论证及加权算子的有界性。源题册未回写。
- 三页 PDF 已编译并逐页核对，在本库作业目录新增第 11 份 PDF 副本；README 同步登记，复验见 LaTeX 作业目录 build/week14。

- 2026-12-12: 用户指定新版 math-writing 继续修订 SL 谱理论讲义. 依据 0.3.0-candidate.7, 同步第 6、7、11、14--17 章, 展开 Green 积分、振荡计数、算子作用与定义域、矩递推、迹修正及 Riesz 演算. 保留 17 章、96 题、原目录及研究来源. 七章内 2,534 个数学片段经原生 MathJax 4.1.3 检查无误, 新增七条块链接的目标和编号均核对. PDF 与可编辑源码见 F:/LaTeX/SL_Spectral_Theory_Lecture/delivery/20261212.

- 2026-12-12：用户要求“继续优化这本讲义”。SL 讲义阅读版同步 §16.7.1、§17.1.1、§17.2.2 与 §17.4：从两迹约束下的筛选误差和正交修正，过渡到第二左定空间的删项距离与坐标稳定性、高阶单位球上的一致逼近。修正映射表中原稀疏族尾部与单项式尾部的混淆。同步总览、索引、README 和 Base；原生 MathJax 检查五篇笔记的 1281 个公式，Obsidian 核对 71 个内部链接及嵌入，“约束与逼近”视图列出第 16、17 章，“全部讲次”仍为 17 章。PDF 与源码见 F:/LaTeX/SL_Spectral_Theory_Lecture/delivery/20261212-approximation。

- 2026-12-12：用户在继续排查后要求“修订”。SL 阅读版同步相位、型域收敛、闭算子、相关题解和 §17.4.2–17.4.3。固定 c>0、0≤s<7/2、δ>0 时，从 s+δ 阶单位球到 s 阶的最坏最佳误差与 M^{-δ} 同阶；固定有限个连续约束下先组合再约束保阶，逐项筛选未必。更新总览、索引、映射表、README 与 Base。15 篇笔记经原生 MathJax 4.1.3 检查 4415 个数学片段，164 处链接与嵌入可定位，抽查阅读视图和实时预览。“逼近阶的证明”列第 11–17 章，“全部讲次”为 17 章。PDF 与源码见 F:/LaTeX/SL_Spectral_Theory_Lecture/delivery/20261212-rates。

- 2026-12-12：用户确认 SL 讲义扩编方案“全部落地深化”。保留前 17 章与原有题号，补入第 8、9、10、13 章专题与 4 道题。第 18–20 章新增积分 Legendre 基、坐标放大率、Kolmogorov 宽度与变化约束、全阶相容逼近、余有限闭包与两支无限删项完备性判据及 13 道题。删去 p₄ 在 s>5/2 留下二阶迹限制，改由删 p₅ 证明原族在 0≤s<7/2 均非基。同步总览、索引、章序计划及 Base。“全部讲次”20 章，“稳定构造与最优逼近”3 章。Obsidian MathJax 4.1.3 检查 6552 个数学片段、474 处链接与嵌入均可定位，抽查阅读模式与实时预览。PDF 与源码见 F:/LaTeX/SL_Spectral_Theory_Lecture/delivery/20261212-expanded；未解决的是删项后的速度、短组合与剩余试探空间的点约束。

- 2026-12-12：应用户要求校读 SL 讲义新章的排版与表述。同步第 18–20 章及 13 题解，区分两种投影、宽度与单坐标距离、约束余维与试探维数、Taylor 多项式与谱系数；按阶列出删项表，补齐高阶误差和积分映射的分步标题。保留文件名、题号和块锚点。原生 MathJax 4.1.3 核查三章 1197 个公式片段，148 个链接及嵌入目标可定位。PDF 与源码见 F:/LaTeX/SL_Spectral_Theory_Lecture/delivery/20261212-editorial。

- 2026-12-19：用户要求按第五部分校读标准修订 SL 讲义前十七章和新旧章间的衔接。同步前十七章与题解，区分相位与谱序、接口条件和变分假设，修正题 14.2 的归纳条件；用例 12.4 对照第 18、20 章的端点插值与正交投影，按阶说明第 16、17 章删项结论如何接到第五部分。保留 20 章、113 题和原块锚点，补齐公式编号与题解往返，7 幅图改用同一 TeX 图源；另改 6 页中指向旧小节的 9 个链接目标。原生 MathJax 4.1.3 核对 9026 个片段、245 个公式编号，1548 处链接及嵌入目标可定位，检查阅读模式和实时预览。课程篇数、使用说明不变。整本及源码见 F:/LaTeX/SL_Spectral_Theory_Lecture/delivery/20261219-editorial。

- 2026-12-19：按用户决定将 SL 讲义改为以完整泛函分析为先修的《Sturm–Liouville 谱理论与左定空间》，归档原 210 页版本与旧阅读库。保留 20 章与原题号，从删去常数项引入点值连续性，以型域嵌入求预解算子，贯通尺度对偶、有限矩判据和坐标失稳。同步 120 题与解答、导读、点值专题视图和图 4.1；更新课程简介，三处跨课程旧节名改指稳定块。Obsidian 原生 MathJax 4.1.3 检查 10,677 个数学片段，核对 245 个公式号、1,948 个链接及嵌入、19 个前置关系和 10 处跨课程来链，检查阅读模式与实时预览。完整讲义位于 F:/LaTeX/SL_Spectral_Theory_Lecture/delivery/20261219-functional。

- 2026-12-19：在 SL 先修版在线页面复查时发现图号跳转只显示图注、目录并列两套章名。将图 4.1、15.1、16.1 和图注置于同一锚点，旧文件名和块号不变。总览四组按问题导读，20 章改为章名直达正文，右栏各设一处章内选读。Obsidian 阅读模式核实三个落点均含整图，四表共 40 个链接，全文 1,968 个链接和嵌入均可解析。未变更课程篇数和使用方式。

- 2026-12-19：按用户“修订”同步《Sturm–Liouville 谱理论与左定空间》泛函分析先修修订本。第 3、7、11 章串起实函数的零点稳定性和临界反例；第 16、18–20 章补有限余维逐项筛选、稳定换基的项数限制、两种半数采样和删项距离。固定缺项估计与高阶单位球下界分别陈述，未把下界当作匹配的上界。同步导读、符号、索引、题解和来源说明，保留文件名及原块号。仍为 20 章，根 README 的篇数、书名和入口不变。原生 Obsidian 校验 34 篇中的 11,345 个公式片段、2,111 个链接及嵌入、19 个前置链接、10 处跨目录来链与 122 组题答，打开 12 个阅读位置及 §20.6.4 实时预览；Base「零点与尺度」返回第 3、7、11 章。
