# ASTREA ARCHIVE

**莱茵哈鲁特·梵·阿斯特雷亚个人资料档案**

一个围绕《Re:从零开始的异世界生活》中的莱茵哈鲁特建立的非官方研究档案，收录本人资料，以及能够直接帮助理解其身世、人物关系、能力、剧情经历与视觉形象的相关内容。本项目不是全角色百科。

- **在线网站：** https://maple090202.github.io/astrea-archive/
- **GitHub 仓库：** https://github.com/Maple090202/astrea-archive
- **项目类型：** 纯静态网站（HTML、CSS、原生 JavaScript）
- **界面语言：** 简体中文

> 本项目为非官方个人研究项目，与作品官方及版权方无隶属或授权关系。作品、角色名称及相关素材的权利归原权利人所有。

## 网站分区

| 页面 | 内容 |
| --- | --- |
| `index.html` 首页 | 档案总览、精选台词、馆藏统计与全站搜索 |
| `character.html` 人物档案 | 身份、外貌、剑圣称号、加护、武器与个人经历 |
| `relationships.html` 人物关系 | 阿斯特雷亚家族、人物关系图谱、关系证据与家族时间线 |
| `story.html` 原作记录 | 剧情时间线、作品出场索引、媒介与登场性质筛选 |
| `visuals.html` 视觉资料 | 官方立绘、动画素材、出版物与社区图像来源记录 |
| `library.html` 资料考据 | 官方来源、作者问答、Wiki 索引、证据与资料使用说明 |
| `reader.html` 章节考据室 | 章节索引、关键词检索、关联章节、书签与私人 TXT 阅读 |
| `original-archive.html` 原文阅览 | 原文摘录、来源定位与关联回读 |
| `catalog.html` 内容分类 | 统一分类入口与档案登记状态 |

## 技术结构

项目不依赖前端框架、包管理器或构建步骤。页面通过共享脚本和样式表组合功能；结构化资料与页面逻辑分离保存。

```text
astrea-archive/
├── .github/workflows/quality-check.yml  # 自动化质量检查
├── scripts/check-site.mjs               # HTML、链接、数据与脚本检查
├── reader/index.html                    # 阅读器备用入口
├── index.html                           # 首页
├── character.html                        # 人物档案
├── relationships.html                    # 人物关系
├── story.html                            # 原作记录
├── visuals.html                          # 视觉资料
├── library.html                          # 资料考据
├── reader.html                            # 章节考据室
├── original-archive.html                 # 原文阅览
├── catalog.html                          # 内容分类
├── styles.css / redesign.css             # 基础样式与全站扩展样式
├── reader.css / novel-library.css        # 阅读工具样式
├── archive-filters.js                    # 时间线、出场与视觉素材通用筛选
├── archive-sidebar.js                    # 全站侧边导航
├── archive-folds.js                      # 长篇资料折叠
├── archive-enhancements.js               # 档案页增强组件
├── global-search.js                      # 跨页面搜索
├── relationship-constellation.js         # 关系图谱交互
├── reader.js / archive.js                # 阅读器与章节索引逻辑
├── app.js / catalog.js / motion.js        # 页面交互、分类与动效
├── *.json                                # 分类、视觉、证据与摘录数据
├── CHANGELOG.md / PROJECT_STATUS.md      # 变更日志与项目状态
├── ROADMAP.md / SOURCES.md / TODO.md     # 路线图、来源与待办
└── README.md                             # 项目说明
```

## 主要维护原则

- **页面各司其职：** 人物、关系、剧情、视觉、来源与阅读工具保持独立页面。
- **公共功能复用：** 导航、全站搜索、折叠面板、动效和通用筛选由共享脚本维护。
- **数据与展示分离：** 分类、视觉来源、证据和摘录等结构化信息优先保存在 JSON 文件中。
- **证据分层：** 官方原始资料、原作正文、作者问答、Wiki 转录／翻译与社区编辑者分析分别标注。
- **版本分开：** WEB 版、文库版、动画、游戏、外传与特典分别记录，不默认章节编号或内容完全一致。
- **不以推测补空白：** 未核实的信息明确标记为待核验，并保留原始出处与上下文。

## 本地运行

1. 下载或克隆仓库。
2. 使用浏览器打开根目录的 `index.html`。
3. 无需安装依赖或运行构建命令。

如需测试跨页面搜索、TXT 导入或浏览器本地数据功能，建议通过静态文件服务器打开项目，以获得更一致的浏览器行为。

## GitHub Pages 部署

网站从 `main` 分支根目录发布：

1. 打开仓库 **Settings → Pages**。
2. 将 Source 设为 **Deploy from a branch**。
3. 选择 `main` 分支与 `/(root)` 目录并保存。
4. 等待 GitHub Pages 部署完成。
5. 访问 https://maple090202.github.io/astrea-archive/。

根目录的页面、样式、脚本与数据文件共同构成发布内容。修改后可在仓库 **Actions** 中查看质量检查和 Pages 部署结果。

## 自动化检查

`.github/workflows/quality-check.yml` 会在推送到 `main` 或发起 Pull Request 时运行 `scripts/check-site.mjs`。检查范围包括关键文件、JavaScript 语法、HTML ID 与锚点、本地资源引用，以及已登记结构化数据的基本一致性。

质量检查用于发现常见维护问题，不等同于完整浏览器端到端测试，也不会替代真机视觉与交互验收。

## 私人阅读与隐私

- 私人 TXT 由使用者在浏览器中自行导入。
- 小说解析、搜索、章节识别与阅读在当前设备浏览器内完成。
- 私人正文文件与设定集扫描件不上传到公开仓库。
- 书签、阅读进度及个人记录可能保存在浏览器 `localStorage` 中，不会自动同步到其他设备。
- 清理浏览器网站数据可能导致本地记录丢失，重要内容请自行备份。
- 网站没有账号系统、服务器数据库或后台管理接口。

## 资料来源与版权

官方角色页、动画官网、作者公开问答与原作公开 WEB 页面优先作为核验入口。中文 Wiki 与社区资料可用于发现线索、定位版本和整理目录，但具体条目仍需判断其属于官方内容转录、翻译、索引还是编辑者分析。

本站只保留必要的短引、原创梗概、出处定位与研究笔记，不公开转载长篇小说正文、未授权设定集扫描件或整页官方图像。详细来源及核验边界见 [SOURCES.md](SOURCES.md)。

## 项目文档

- [变更日志](CHANGELOG.md)
- [当前项目状态](PROJECT_STATUS.md)
- [路线图](ROADMAP.md)
- [资料来源登记](SOURCES.md)
- [待办事项](TODO.md)

## 自动化维护状态

- 当前仓库可见的 GitHub Actions 工作流为 `.github/workflows/quality-check.yml`，在推送到 `main` 或发起 Pull Request 时运行静态质量检查。
- 当前 main 文件树中未发现独立的来源巡检工作流或 `scripts/source-audit.mjs`；因此本 README 不再声称每日自动巡检已经启用。
- 外部来源与图片 CDN 的逐项可达性检查仍属于待完成维护任务。访问受限、robots 限制、限流和临时网络错误不得直接判为来源失效。
- AI 辅助研究与自动生成更新需要单独配置 API 密钥；密钥必须存放在 GitHub Actions Secrets，不得写入公开源码。自动发布范围应限于来源明确、证据充分、结构检查通过的低风险条目；其余内容进入审核队列。
