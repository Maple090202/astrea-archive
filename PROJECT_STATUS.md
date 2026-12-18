# ASTREA ARCHIVE｜项目状态

> 最近核验：2026-12-19（Asia/Tokyo）  
> 网站：https://maple090202.github.io/astrea-archive/  
> 仓库：https://github.com/Maple090202/astrea-archive  
> 默认分支：`main`

## 项目定位

莱茵哈鲁特·梵·阿斯特雷亚综合资料档案馆。本站为非官方研究档案，聚焦莱茵哈鲁特本人及其直接相关人物、剧情、家族、能力与视觉资料，不是全角色百科。

## 已核验的仓库结构

- 静态网站：`index.html`、`styles.css`、`app.js`、`archive.css`、`archive.js`、`redesign.css`、`motion.js`
- 剧情阅读器：`reader.html`、`reader.js`、`reader.css`、`reader/index.html`
- 剧情摘录数据：`reinhard-excerpts.json`
- 引文及档案辅助：`public-excerpts.js`、`archive-tools.js`、`original-archive.html`
- 工具页：`tools/wiki-reader.html`
- 质量检查：`.github/workflows/quality-check.yml`、`scripts/check-site.mjs`

仓库使用原生 HTML、CSS、JavaScript，无框架构建步骤。README 说明 GitHub Pages 从 `main` 根目录发布。

## 当前已有能力（依据仓库 README 与文件结构）

- 莱茵哈鲁特人物档案、阿斯特雷亚家族和关系档案
- 剑圣、加护、武器与能力考据入口
- 剧情时间线、作品出场索引和 WEB 版章节导航
- 原文短引、章节定位与关联摘录
- 剧情阅读器：章节索引、关联回指、搜索、阅读进度、书签导入导出
- 私人 TXT 导入阅读流程；README 声明私人正文仅在用户设备浏览器处理，不进入公开仓库
- 浏览器本地记录与资料搜索
- GitHub Actions 质量检查

## 最近一次核验结果

- 仓库可读取，默认分支为 `main`。
- 仓库权限接口确认当前连接具备 push 权限。
- 最近提交：`3bfae8eb2406b466b6595b3335783e2c1d0e098d`（2026-12-18 09:23:16 UTC），内容为扫描参考资料的来源条目样式调整。
- 对应质量检查工作流：成功。
- 对应 GitHub Pages build and deployment：成功。
- 以上为 GitHub Actions 记录，不等同于本次重新执行本地浏览器端完整回归测试。

## 资料可信度规则

- A：官方一手来源。
- B：有可靠来源支持的二手整理。
- C：有出处的个人考据或社区资料。
- D：尚未核实或存在争议。

等级描述来源性质与核验程度，不保证结论绝对正确。Wiki 页面须逐条辨别官方内容转录、翻译、目录整理和编辑者观点。

## 当前限制与注意事项

- 本次检查未读取到五份管理文档的旧版本，故本文件及配套文档作为首次建立的项目管理记录。
- 网站公开内容不得擅自镜像未授权图片、设定集扫描件或长篇小说正文。
- 外部来源可能变更或失效；每次引用应保留核验日期与原始链接。
- 质量检查工作流主要验证关键文件、JS 语法、HTML ID、锚点和本地资源，不代表外部链接、图片 CDN 或所有交互均已端到端验证。


## 2026-12-19 本轮资料复核

- 已将作者活动问答来源从分类列表入口修正为可直接访问的单篇页面：https://www.re-zero.com/news/2666/。
- 已记录 Q1、Q12、Q13 的莱茵哈鲁特相关信息，并保留作者公开回答与原作正文之间的证据边界。
- 关键边界：花坛相关加护名称在官方问答中未完整给出；动力「约一半」是作者对具体场景的感受性比较，不是数值化战力设定；红发说明是作者创作谈，不是角色设定稿。
- 最近已验证的站点工作流仍对应 2026-12-18 的提交；本轮文档提交后的工作流与 Pages 状态须以新提交触发结果为准。
