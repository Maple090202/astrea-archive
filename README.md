# ASTREA ARCHIVE · 莱茵哈鲁特资料档案

一个纯静态、可部署的《Re:Zero》莱茵哈鲁特资料档案网站。无需数据库、构建工具或安装依赖，下载后即可预览和部署。

## 当前功能

- Re:Zero 深蓝、金色与骑士纹章风格的响应式页面
- 人物档案、视觉资料库、制作资料索引、来源与核验说明
- 关键词搜索、动画季别筛选、资料类型筛选
- 已核验 / 待核验筛选、收藏
- 添加、查看、删除资料记录
- 支持填写图片 URL 与来源链接
- 本地浏览器保存记录（localStorage）

## 本地预览

直接用浏览器打开 `index.html` 即可。若浏览器限制本地文件的部分功能，可使用任意静态文件服务器。

## 部署到 GitHub Pages（手机也可以操作）

1. 在 GitHub 创建一个新仓库，例如 `astrea-archive`。
2. 将本项目所有文件上传到仓库根目录，确保 `index.html` 位于根目录。
3. 打开仓库 **Settings → Pages**。
4. 在 **Build and deployment** 中选择 **Deploy from a branch**。
5. Branch 选择 `main`，目录选择 `/ (root)`，点击 Save。
6. 等待 GitHub Pages 发布，页面地址会显示在 Pages 设置区域。

本项目也附带 `.github/workflows/pages.yml`，可改用 GitHub Actions 发布：Settings → Pages → Source 选择 **GitHub Actions**。

## 重要说明

- 本项目是个人非官方资料整理工具，不代表官方立场，也不隶属于版权方。
- 初始档案只包含官方网页文字资料与待补档占位卡，不擅自搬运动画截图、设定集扫描件或官方插画。
- 上传图片时请确保拥有使用权限，并记录原始来源。来源不明的材料应保持「待核验」。
- 记录和收藏保存在当前浏览器的 `localStorage`，不会自动跨设备同步，也不会写回 GitHub 仓库。
- 若希望多人共享、跨设备同步、上传图片文件或后台审核，需要另接数据库与对象存储；本版本不要求任何账号密码。

## 官方参考来源

- TV动画官方角色介绍：https://re-zero-anime.jp/tv/character/
- 原作官方角色介绍：https://www.re-zero.com/character/
- KADOKAWA Animation 作品资料：https://kadokawa-animation.jp/lineup/re-zero-anime
