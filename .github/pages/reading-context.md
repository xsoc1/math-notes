# 读取当前笔记的引用位置

需要从读者选中的一行证明发起追问时，先在阅读站已加载的模块中取得 `reading_context`。复用页面上的版本地址，避免再次初始化阅读器。

```js
const {reading_context} = await import(document.getElementById("reader-app").src);

// 仅在读者主动选择操作时取选区，随后在本机展示材料供确认。
const selection = window.getSelection();
if (selection?.rangeCount === 1 && !selection.isCollapsed) {
    const source = reading_context({pane: "main", range: selection.getRangeAt(0)});
}
```

- `reading_context()` 返回主栏当前小节。对读栏使用 `{pane: "reference"}`。要比较两篇，分别取得左右来源。
- 浮窗和图谱预览中的选段使用 `{pane: "preview", range}`，选区须在当前可见的 `#peek-body` 内。按已显示的笔记和原段定位，即使另一个预览正在加载，也不取新请求的地址。需要整个链接的位置时用 `{hash: link.hash}`，只解析本站的 `#note/…` 链接。
- 定位字段为库内路径 `path`、正文版本 `version`、站点发布号 `edition`、定位符 `at` 和本站链接 `href`。定位符为空表示整篇。不要把当前目录中的数字编号作为永久引用。
- 只有传入非空选区才附带 `selection`。「〔公式 1〕」对应 `selection.formulas[0]`。`display` 区分独立公式和行内公式，`source` 保留 LaTeX。主栏和对读栏的 `ordinal` 从零起，按原文次序计数，排除嵌入笔记；若 `source` 为 `null`，须按路径、版本和序号另取原式。
- 预览只包含原文的一部分，因此公式直接提供 `source`，不返回全篇序号 `ordinal`。原式缺失时返回 `null`。`selection.links` 只列出选段内的引用候选。加入答疑时直接使用已捕获的内容，不再下载整篇讲义。
- 未打开的栏位、跨栏选区、嵌入内容或无法核对版本的旧副本返回 `null`。此时请读者重新选择来源。

正文和预览共用 `reader-selection.js`。选整段只扩展触及的段落；复制和加入答疑都保留完整公式，略去收藏按钮、折叠的解答和预览末尾的「查看完整内容」。构建时核对 MathJax 根节点保存的原式，若与输入不同则另存原始 LaTeX。复制直接从选段取原文，无需加载答疑模块或请求公式索引。

调用返回普通数据，不写入笔记，也不发送请求。遇到缺少原式的旧内容，[答疑插件](../../AI教学工程/数学笔记阅读站%20AI%20答疑插件设计方案.md)按需从 `tex/<version>.json` 补回原式，按内容版本和公式总数核对。读者确认后，`qa-sources.js` 只组装问题、材料编号与文本、勾选的历史、模型和任务参数。库内路径、内容版本和锚点留在本机。

阅读页的入口是 `qa-host.js`，交互、公式与本地核验分别在读者使用时加载。网关接口见[独立模板](https://github.com/xsoc1/math-notes-gateway)，首次配对后由设备签名换取短会话。答疑请求不进入站点离线缓存。
