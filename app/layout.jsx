import "lxgw-wenkai-webfont/lxgwwenkai-regular.css";
import "lxgw-wenkai-webfont/lxgwwenkai-bold.css";
import "./style.css";

export const metadata = {
  title: "林一的设计与开发手记",
  description:
    "独立开发者、UI 设计师林一的个人主页，记录产品设计、前端开发和杭州的日常生活。",
};

export default function Layout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
