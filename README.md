# 个人文章博客

基于 [Astro](https://astro.build) 构建的静态个人博客，使用 Astro 7 的 Content Layer API 管理文章。

> 当前站点部署在 `/myblogs` 二级目录下，所有内部链接会自动带上该前缀。

## 技术栈

- [Astro](https://astro.build) 7.x
- TypeScript
- Markdown 内容集合
-

## 项目结构

```text
/
├── .github/
│   └── workflows/
│       └── deploy.yml.template   # CI/CD 模板
├── public/                       # 静态资源（图片放 public/images/）
├── src/
│   ├── components/
│   │   └── ThemeToggle.astro     # 读者主题切换组件
│   ├── content/
│   │   └── blog/                 # Markdown 文章
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro           # 首页
│   │   ├── blog/
│   │   │   └── [...id].astro     # 文章详情页
│   │   ├── category/
│   │   │   └── [category].astro  # 分类页
│   │   └── tag/
│   │       └── [tag].astro       # 标签页
│   └── content.config.ts         # 内容集合配置
├── templates/
│   └── post-template.md          # 文章 frontmatter 模板
└── package.json
```

## 开发命令

| Command               | Action                         |
| :-------------------- | :----------------------------- |
| `npm install`         | 安装依赖                       |
| `npm run dev`         | 启动开发服务器`localhost:4321` |
| `npm run build`       | 构建生产站点到`./dist/`        |
| `npm run preview`     | 本地预览生产构建               |
| `npm run astro check` | 运行 Astro 类型检查            |

## 添加文章

在 `src/content/blog/` 下新建 `.md` 文件，frontmatter 格式如下：

```yaml
---
title: 文章标题
description: 文章简介
pubDate: 2026-08-30
category: 技术
tags: ["Astro", "博客"]
draft: false
---
```

也可以直接复制 `templates/post-template.md` 作为起点。

## 主题切换

页面右下角有一个主题切换按钮（小圆点）。鼠标悬停时会展开所有主题选项，点击即可切换；点击 × 可以隐藏，隐藏后留下一条细线，点击可重新展开。

支持五种主题：

| 主题       | 效果             |
| :--------- | :--------------- |
| `light`    | 白底黑字（默认） |
| `warm`     | 淡黄色护眼背景   |
| `dark`     | 黑底荧光绿字     |
| `sakura`   | 樱粉底、深粉字   |
| `midnight` | 午夜蓝底、柔蓝字 |

读者选择会保存在浏览器 `localStorage` 中，下次访问自动恢复。

## 文章图片

把图片放入 `public/images/` 目录，然后在 Markdown 中引用：

```markdown
![图片说明](/images/photo.jpg)
```

由于站点部署在 `/myblogs` 二级目录，构建后该路径会自动解析为 `/myblogs/images/photo.jpg`。

## 部署

### 手动部署

```bash
npm run build
# 将 dist/ 目录上传到你服务器的 /var/www/myblogs 目录
```

访问地址：`https://你的域名/myblogs/`

### CI/CD 自动部署（GitHub Actions）

1. 复制模板为真实工作流文件：

   ```bash
   cp .github/workflows/deploy.yml.template .github/workflows/deploy.yml
   ```

2. 在仓库 Settings → Secrets and variables → Actions 中添加：

   - `REMOTE_HOST`：服务器 IP
   - `REMOTE_USER`：服务器用户名
   - `SSH_PRIVATE_KEY`：SSH 私钥

3. 根据实际情况修改 `.github/workflows/deploy.yml` 中的 `TARGET`。
4. 每次 push 到 `main` 分支时会自动构建并部署。

> 注意：`.github/workflows/deploy.yml` 已加入 `.gitignore`，不会随仓库提交，避免泄露服务器信息。
