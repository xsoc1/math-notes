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
- 预览栏或图谱中已经选定的笔记使用 `{hash: link.hash}`，其中链接须为本站的 `#note/…`。这只解析引用位置，不读取链接目标的正文。
- 定位字段为库内路径 `path`、正文版本 `version`、站点发布号 `edition`、定位符 `at` 和本站链接 `href`。定位符为空表示整篇。不要把当前目录中的数字编号作为永久引用。
- 只有传入非空选区才附带 `selection`。正文中的「〔公式 1〕」对应 `selection.formulas[0]`。其中 `ordinal` 从零起，按原文次序计数，排除嵌入笔记；`display` 区分独立公式和行内公式。已有原式时 `source` 保留 LaTeX。若为 `null`，须按路径、版本和序号另取原式，勿用排版后的字形推断。
- 未打开的栏位、跨栏选区、嵌入内容或无法核对版本的旧副本返回 `null`。此时请读者重新选择来源。

调用返回普通数据，不写入笔记，也不发送请求。将来接入[答疑插件](../../AI教学工程/数学笔记阅读站%20AI%20答疑插件设计方案.md)时，由调用方在读者确认材料并点发送后再调用其个人网关。
