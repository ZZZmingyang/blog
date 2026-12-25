"use client";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Flower,
  AudioLines,
  Sun,
  Menu,
  X,
} from "lucide-react";
import { useState, useRef } from "react";
const projects = [
  [
    "Flowday",
    "效率工具",
    "用日历安排一天的工作。把待办事项拖入时间段，用不同颜色区分专注、会议和休息。",
  ],
  [
    "Sonic",
    "音乐应用",
    "为独立音乐爱好者设计的播放器。封面配色随曲目切换，播放队列和收藏操作都放在单手可触及的位置。",
  ],
  [
    "小满 Notes",
    "生活记录",
    "一个轻量的日记空间。通过天气、心情和一句话记录每天的小事，月底可以按时间浏览。",
  ],
];
const mail = "hello@example.com";
export default function Page() {
  const [open, toggle] = useState(false),
    [item, select] = useState(null);
  const dialog = useRef(null);
  return (
    <div id="top">
      <header>
        <div className="wrap bar">
          <a className="logo" href="#top">
            <Flower size={33} fill="#486aff" color="#486aff" />
            Lin Yi<span>.</span>
          </a>
          <nav
            id="navigation"
            className={open ? "show" : ""}
            onClick={() => toggle(false)}
          >
            <a href="#top">首页</a>
            <a href="#works">作品</a>
            <a href="#about">关于我</a>
          </nav>
          <a className="contact" href={"mailto:" + mail}>
            联系我 <ArrowUpRight size={17} />
          </a>
          <button
            className="menu"
            aria-label="导航菜单"
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main className="wrap">
        <section className="hero">
          <div>
            <small>
              <i />
              开放合作中
            </small>
            <h1>
              嗨，我是<em>林一</em>
            </h1>
            <h2>独立开发者 & UI 设计师</h2>
            <p>
              住在杭州，喜欢把有趣的想法做成好用的产品。
              <br />
              这里收藏了我的作品和生活片段。
            </p>
            <div className="actions">
              <a className="blue" href="#works">
                看看作品 <ArrowDown size={18} />
              </a>
              <a href={"mailto:" + mail}>
                <Mail size={18} />
                给我写信
              </a>
            </div>
          </div>
          <img
            width="510"
            height="390"
            src="/cat.svg"
            alt="戴着蓝色耳机、用橙色电脑工作的猫咪"
          />
        </section>
        <section id="works">
          <h2>
            <span>✳</span> 精选作品
          </h2>
          <div className="cards">
            {projects.map(([name, type, desc], n) => (
              <button
                key={name}
                onClick={() => {
                  select([name, type, desc]);
                  dialog.current.showModal();
                }}
              >
                <div className={"cover c" + n}>
                  {n === 0 ? (
                    <div className="window">
                      ● ● ●<hr /> <strong>My week</strong>
                      <div className="calendar" />
                    </div>
                  ) : n === 1 ? (
                    <div className="phone">
                      <AudioLines size={76} />
                      <br />
                      Sonic
                    </div>
                  ) : (
                    <div className="note">
                      <Sun size={54} />
                      小满
                      <br />
                      Notes
                    </div>
                  )}
                </div>
                <b>
                  {name}
                  <ArrowUpRight />
                </b>
                {type}
              </button>
            ))}
          </div>
        </section>
        <section id="about">
          <h2>
            <span>✳</span> 关于我
          </h2>
          <p>
            我叫林一，在杭州做产品设计和前端开发，常用 Figma、React 和 Next.js。
            <br />
            关掉电脑后，我喜欢沿着运河散步，拍街景，陪猫晒太阳。
          </p>
          <a href={"mailto:" + mail}>{mail} ↗</a>
        </section>
        <footer>
          © Lin Yi<a href="#top">回到顶部 ↑</a>
        </footer>
      </main>
      <dialog ref={dialog} aria-labelledby="project-title">
        <form method="dialog">
          <button aria-label="关闭">
            <X />
          </button>
        </form>
        <h2 id="project-title">{item?.[0]}</h2>
        {item?.[1]}
        <p>{item?.[2]}</p>
      </dialog>
    </div>
  );
}
