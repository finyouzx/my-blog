# 小胖的博客

一个用 Astro 搭建的极简博客，文章用 Markdown 写，交互部分用 Vue。

## 本地开发

需要 Node.js >= 22.23.4。当前机器默认的 Node 22.22.1 版本不够，先切换：

```sh
nvm use 24.18.0
```

然后：

```sh
pnpm install
pnpm dev
```

打开 <http://localhost:4321>。

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `pnpm dev` | 启动开发服务器 |
| `pnpm build` | 构建到 `dist/` |
| `pnpm preview` | 本地预览构建结果 |

## 写文章

在 `src/content/blog/` 新建 `.md` 或 `.mdx` 文件，开头写好 frontmatter：

```md
---
title: '文章标题'
description: '一句话摘要'
pubDate: '2026-12-01'
---

正文从这里开始。
```

`heroImage` 可选，填了就会在文章页顶部显示配图。

文章里的二级、三级标题会自动生成目录：桌面端显示在右侧并跟随滚动高亮，移动端折叠在正文开头。

文章列表默认显示当年的文章，顶部可以切换「全部」或其它年份；首页也只展示今年的文章。

## 改站点信息

- 站点名称和描述：`src/consts.ts`
- 导航、页头页脚：`src/components/Header.astro`、`Footer.astro`
- 颜色和排版：`src/styles/global.css`
- 部署域名（影响 canonical、sitemap、RSS）：`astro.config.mjs` 里的 `site`

## 结构

```text
src/
├─ components/     # 页头、页脚、文章列表、主题切换
├─ content/blog/   # Markdown / MDX 文章
├─ layouts/        # 文章页布局
├─ pages/          # 路由页面
└─ styles/         # 全局样式
```
