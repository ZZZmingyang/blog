# 个人主页

使用 Next.js App Router 构建的响应式静态主页，采用单栏文章布局。项目手记、技术笔记和生活片段均可通过锚点直接访问。

## 本地开发

使用 Node.js 22 或 24 和 npm，在仓库根目录执行

```sh
npm ci
npm run dev
```

浏览器打开 http://localhost:3000 。

## 修改内容

- 在 `app/page.jsx` 替换示例姓名、个人介绍、邮箱和作品。
- 在 `app/layout.jsx` 更新页面标题和描述。
- 在 `app/style.css` 修改样式。正文使用霞鹜文楷，由 npm 包 `lxgw-wenkai-webfont` 提供，构建时随站点一起导出。

## 静态部署

运行 `npm run build`，然后把 `out/` 的内容发布到静态站点根目录。部署到子路径时需要配置 Next.js 的 basePath。
