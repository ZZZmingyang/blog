import { CalendarDays, Clock3, Tag, ArrowUp } from "lucide-react";

const github = "https://github.com/ZZZmingyang";
const email = "hello@example.com";
const date = "2026-12-25";
const projects = [
  {
    id: "flowday",
    name: "Flowday",
    title: "怎样把一周的安排放进一张日历？",
    paragraphs: [
      "有一阵子，我每天早上都能列出十几条待办。到了晚上，勾掉的总是回邮件、约会议这些小事，留在清单最上面的那条“画完首页草图”却一连躺了三天。",
      "后来我试着把任务拖进日历。周二上午十点到十一点已经有个会，午饭前只剩一小时，画不完三版草图。把那一小块时间留给找参考图，等周三下午空出两个小时，再坐下来画。",
      "这就是 Flowday 周视图的来历。会议、专注和休息各有一种颜色，没排进日历的事留在左边。现在打开它，我先找一周里最长的那段空白。",
    ],
  },
  {
    id: "sonic",
    name: "Sonic",
    title: "单手也能用的音乐播放器",
    paragraphs: [
      "在公交车上，一只手拉着吊环，另一只手握着手机。这时候想把听到的歌加入收藏，右上角那颗星星就显得特别远。在 Sonic 里，我把收藏和播放队列移到进度条下方，让它们离拇指近一点。",
    ],
  },
  {
    id: "notes",
    name: "小满 Notes",
    title: "每天只写一句话",
    paragraphs: [
      "我给小满设计的第一屏只有日期、天气和一行输入框。写下“下班路上闻到了今年第一阵桂花香”，这篇日记就算写完了。月底翻一遍，才发现自己有好几天特意绕了远路。",
    ],
  },
];

export default function Home() {
  return (
    <div className="site" id="top">
      <header>
        <a className="wordmark" href="#top">
          Lin Yi
        </a>
        <nav aria-label="主导航">
          <a href={github}>GitHub</a>
          <a className="gold" href="#projects">
            作品
          </a>
          <a className="blue" href="#tech">
            技术
          </a>
          <a className="pink" href="#life">
            生活
          </a>
          <a className="contact" href="#contact">
            联系我
          </a>
        </nav>
      </header>
      <main>
        <h1>林一的设计与开发手记</h1>
        <div className="meta">
          <time dateTime={date}>
            <CalendarDays size={15} aria-hidden />
            {date}
          </time>
          <span>
            <Clock3 size={15} aria-hidden />约 3 分钟
          </span>
          <span>个人主页</span>
        </div>
        <nav className="tags" aria-label="文章标签">
          <Tag size={14} fill="currentColor" aria-hidden />
          <a href="#flowday">产品设计</a> · <a href="#tech">前端开发</a> ·{" "}
          <a href="#notes">日记</a> · <a href="#life">杭州</a>
        </nav>
        <aside>
          <a href="#flowday">{projects[0].title}</a>
          <span>推荐阅读</span>
        </aside>
        <article>
          <p>
            你好，我是林一，住在杭州的独立开发者和 UI
            设计师。我喜欢从日常的小麻烦里找灵感，画几张草图，再把它们做成自己愿意每天用的工具。这里记下了三个小项目背后的故事。
          </p>
          <p>想看看这个网站是怎么搭起来的？</p>
          <blockquote>
            <a href={github + "/blog"}>github.com/ZZZmingyang/blog</a>
          </blockquote>
          <section id="projects">
            <h2>作品手记</h2>
            {projects.map(({ id, name, title, paragraphs }) => (
              <section key={id} id={id}>
                <h3>
                  <a href={"#" + id}>
                    {name} · {title}
                  </a>
                </h3>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
          </section>
          <section id="tech">
            <h2>技术笔记</h2>
            <h3>给每一段文字一个地址</h3>
            <p>
              以前，点开一个项目会弹出窗口。想把其中一个故事分享给朋友时，复制的链接却只能打开首页。
            </p>
            <p>
              这次我给每篇手记加了一个固定的锚点。试试点一下{" "}
              <a href="#sonic">Sonic</a>，地址末尾就会多出
              #sonic。把这个地址发给朋友，对方打开后就能直接读到播放器的故事。
            </p>
            <p>
              本站用 Next.js 生成静态页面。正文和导航都写进了 HTML，即使关闭
              JavaScript，也能按标题跳转阅读。
            </p>
          </section>
          <section id="life">
            <h2>生活片段</h2>
            <p>
              傍晚沿着运河散步，我常在同一座桥上停一会儿。夏天走到这里，太阳还挂在楼顶。冬天再来，河里已经有了两排路灯的倒影。
            </p>
          </section>
          <section id="contact">
            <h2>联系我</h2>
            <p>
              如果你也在做自己的小工具，欢迎写信到{" "}
              <a href={"mailto:" + email}>{email}</a>
              ，聊聊你遇到的第一个小麻烦。
            </p>
          </section>
        </article>
      </main>
      <footer>
        © {date.slice(0, 4)} Lin Yi
        <a href="#top">
          回到顶部 <ArrowUp size={15} aria-hidden />
        </a>
      </footer>
    </div>
  );
}
