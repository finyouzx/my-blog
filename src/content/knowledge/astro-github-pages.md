---
title: 'Astro 部署到 GitHub Pages'
description: '用 GitHub Actions 发布 Astro 站点，并绑定自定义域名。'
category: '部署'
order: 1
pubDate: '2026-12-03'
---

记录 Astro 项目部署到 GitHub Pages 的完整流程，以及自定义域名的配置。

## 一、部署到 GitHub Pages

### 1. 配置 astro.config.mjs

项目页（仓库名不是 `用户名.github.io`）：

```js
export default defineConfig({
  site: 'https://用户名.github.io',
  base: '/仓库名',
});
```

用户主页（仓库名是 `用户名.github.io`）只写 `site`，不写 `base`。

配置了 `base` 之后，站内所有内部链接都要带 `/仓库名` 前缀，否则会 404。

### 2. 添加 workflow

新建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: withastro/action@v5

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

`withastro/action` 会自动识别包管理器和 lockfile，记得把 lockfile 提交到仓库。

### 3. 打开 Pages

仓库 Settings → Pages → Source 选择 **GitHub Actions**，然后推送到 `main` 即可。

## 二、自定义域名

### DNS 解析

- 根域名 `example.com`：添加 4 条 A 记录，指向 `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`
- 子域名 `www.example.com`：添加一条 CNAME，指向 `用户名.github.io`

### 仓库设置

1. 在 `public/CNAME` 写入一行域名，例如 `example.com`
2. Settings → Pages → Custom domain 填同一个域名并保存
3. DNS 校验通过后勾选 **Enforce HTTPS**

### 更新站点配置

绑定自定义域名后，`site` 改成 `https://example.com`，并**删掉 `base`**，同时清理代码里的 `/仓库名` 前缀。

## 常见问题

- **页面 404**：多半是 `base` 和内部链接不一致。
- **证书一直签发中**：先确认 DNS 已生效，再等一段时间。
- **部署后域名丢失**：检查 `public/CNAME` 是否还在，Settings 里的域名是否被清空。
