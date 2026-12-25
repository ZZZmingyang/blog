import "./style.css";
export const metadata = {
  title: "林一 · 设计与开发",
  description: "林一的个人主页与精选作品",
};
export default function Layout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
