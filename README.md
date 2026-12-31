# 谈笑专升本学习室 · Apple Glass 审查版

本仓库是独立专升本学习室。36 个专题（22 个高数、14 个英语）使用原学习资料的稳定 ID，教学内容为整理后的公开版，原创练习并非历史原题。不包含用户个人聊天、私密附件、账号凭据或个人错题记录。

## 使用方法
下载本分支完整目录，打开 index.html。应用使用原生 HTML/CSS/JavaScript，无需构建、外部 CDN 或密钥。可搜索知识、展开例题解析、收藏错题、标记掌握、复习词汇、制定每日计划、手动录题及备份。

个人数据存于浏览器 localStorage，采用旧版 zhixu-v1 的 notes/done/wrong/pending/daily/words 数据结构。旧资料优先保留，缺少的内置 ID 自动补齐。增量导入接受 {"notes":[{"id":"稳定ID","subject":"数学","title":"标题","note":"笔记","q":"练习","a":"解析"}]}。完整恢复前须确认。跨设备或域名迁移请先导出旧版个人备份，再在本应用导入；不要公开个人备份。

## 文件
- index.html：入口与导航框架
- style.css 和 flow.svg：Apple 风格浅色玻璃主题、深色主题及移动导航
- study-data.js：公开版 36 专题、例题、解析
- app.js：学习交互及本地数据保护
- manifest.webmanifest / sw.js / icons：PWA 安装与离线缓存

## 发布（需用户确认）
此分支仅供审查。确认后将 PR 合并到 main，再在 Settings → Pages 选择 Deploy from a branch / main / (root)。预计访问地址为 https://kyrie110821.github.io/xuexi/，须实际发布并核验后才能视为可用。
iPhone/iPad Safari 打开 HTTPS 网站后，分享 → 添加到主屏幕。首次成功加载缓存后才可离线使用。此版不是 App Store 原生应用；尚未连接 AI OCR、账号登录和云端同步。

## 与原离线版关系
这是为 GitHub 文本上传重新组织的轻量独立审查版，保留原专题 ID 和核心知识，不是 V5.1 原始压缩包的逐字副本。完整原离线版应独立备份。正式合并前需验证浏览器导航、手机布局、导入导出与 Safari 安装。
