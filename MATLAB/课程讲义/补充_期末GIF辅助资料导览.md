---
title: 期末 GIF 辅助资料导览
date: 2026-12-02
tags:
  - matlab/lecture
  - matlab/visualization
  - matlab/reference
matlab_mirror: true
matlab_source: "F:/MATLAB course/课程讲义/补充_期末GIF辅助资料导览.md"
matlab_source_sha256: 19904e5f121e74c34a470d3b0e5f1afb4429d26f5e4187b41bc0160ed15dc8b9
---

# 期末 GIF：先读懂一帧，再谈动画

来源：[教师辅助 ZIP](file:///F:/Obsidian%20Storage/%E6%95%B0%E5%AD%A6/MATLAB/%E8%AF%BE%E7%A8%8B%E8%B5%84%E6%96%99/%E5%8E%9F%E5%A7%8B%E8%AF%BE%E4%BB%B6/%E6%9C%9F%E6%9C%AB%E4%BD%9C%E4%B8%9AGIF%E9%A2%98%E8%BE%85%E5%8A%A9%E8%B5%84%E6%96%99%281%29.zip)。入口：[期末作业](file:///F:/MATLAB%20course/%E4%BD%9C%E4%B8%9A/%E6%9C%9F%E6%9C%AB%E4%BD%9C%E4%B8%9A/README.md) · [[MATLAB/课程讲义/13_MATLAB数据可视化二|第十三课动画与导出]]。下面都是教师素材或读写示例，不是本人作品，不预选期末方向。

| 原成员 | 能学到的事 |
|---|---|
| [makegif.m](file:///F:/Obsidian%20Storage/%E6%95%B0%E5%AD%A6/MATLAB/%E8%AF%BE%E7%A8%8B%E8%B5%84%E6%96%99/%E8%A1%A5%E5%85%85%E8%B5%84%E6%96%99/%E6%9C%9F%E6%9C%AB%E4%BD%9C%E4%B8%9AGIF%E9%A2%98%E8%BE%85%E5%8A%A9%E8%B5%84%E6%96%99/makegif.m) | 第一段逐步添文字、保存四个 `.fig`；第二段重新打开并抓图，用 `rgb2ind` 量化为索引图，再用 `imwrite` 新建/追加 |
| [readgif.m](file:///F:/Obsidian%20Storage/%E6%95%B0%E5%AD%A6/MATLAB/%E8%AF%BE%E7%A8%8B%E8%B5%84%E6%96%99/%E8%A1%A5%E5%85%85%E8%B5%84%E6%96%99/%E6%9C%9F%E6%9C%AB%E4%BD%9C%E4%B8%9AGIF%E9%A2%98%E8%BE%85%E5%8A%A9%E8%B5%84%E6%96%99/readgif.m) | `imread` 读取所有帧后，按第四维访问帧；原脚本用固定 0.05 秒暂停，不是照源文件的延时复播 |
| [[MATLAB/课程资料/补充资料/期末作业GIF题辅助资料/shuxueshiyan.gif\|shuxueshiyan.gif]] | 四帧文字演示，1120×840，每帧 0.5 秒 |
| [[MATLAB/课程资料/补充资料/期末作业GIF题辅助资料/WangJingze.gif\|WangJingze.gif]] · [[MATLAB/课程资料/补充资料/期末作业GIF题辅助资料/Weisuoyuwei.gif\|Weisuoyuwei.gif]] | 两份教师提供的表情素材，分别 51、167 帧；在再制前先核对帧画幅、色表和每帧时长 |

在临时目录运行旧脚本，避免 `clear`、`close all` 或写 `1.fig` 等名称影响当前工作。目录需要匹配脚本的输入文件名；`readgif.m` 中的小写拼写在大小写敏感系统要改为实际名字。复播时按源帧延时，遇到局部更新、透明度或不同帧色表时，先核对解码后的画面再合成。新作业不必把每帧先存成 `.fig`；可以沿[现有 20 帧示范](file:///F:/MATLAB%20course/%E7%A4%BA%E4%BE%8B%E4%BB%A3%E7%A0%81/w13_gif_demo.m)固定画幅、直接更新句柄、抓屏并写入。

本机在隔离目录实跑旧脚本，写回四帧、成功读入 51 帧。正式作品需另做实际回读、动效和可读性检查。

Obsidian 导航：[[MATLAB/README|MATLAB 课程总览]]。
