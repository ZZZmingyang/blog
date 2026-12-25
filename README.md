# 个人主页

使用 Next.js App Router 构建的响应式静态主页，包含作品详情弹窗和移动端导航。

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
- 在 `app/style.css` 修改样式，`public/cat.svg` 是首页插画。

## 静态部署

运行 `npm run build`，然后把 `out/` 的内容发布到静态站点根目录。部署到子路径时需要同时配置 Next.js 的 basePath 和插画路径。
