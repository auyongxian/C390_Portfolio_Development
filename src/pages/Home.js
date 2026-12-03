import { useEffect, useState } from "react";
import { SITE } from "../data/site.js";
import { PROJECTS } from "../data/projects.js";
import { SKILLS } from "../data/skills.js";
import { T } from "../utils.js";
import Spotlight from "../components/Spotlight.js";
import ProjectCard, { Tags } from "../components/ProjectCard.js";

export default function Home() {
  const [word, setWord] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setWord((i) => (i + 1) % SITE.heroWords.length), 2200);
    return () => clearInterval(t);
  }, []);
  const toolkit = [...new Set(SKILLS.slice(0, 5).flatMap((s) => s.tools))];

  return (
    <section className="view">
      <div className="spot-intro"><span className="status"><i></i>{SITE.name} · {SITE.role}</span><span className="label">Featured work · tap a card</span></div>
      <Spotlight />
      <div className="hero after-spot">
        <div>
          <span className="status"><i></i><T v={SITE.status} /></span>
          <h1>Hi, I'm {SITE.name}.<br />I design <span className="swap">{SITE.heroWords[word]}</span>.</h1>
          <p className="lede">{SITE.lede}</p>
          <div className="cta">
            <a className="btn primary" href="#projects">See my design work</a>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
        </div>
        <div className="log" aria-label="My journey so far">
          <div className="log-head"><span className="label">My journey so far</span><span className="label">newest first</span></div>
          <ol>{SITE.log.map(([d, t, k], i) => <li key={i}><time><T v={d} /></time><span><em className={"kind k-" + k.toLowerCase()}>{k}</em>{t}</span></li>)}</ol>
        </div>
      </div>
      <div className="home-block">
        <div className="row-head"><h2>Selected work</h2><a className="link-more" href="#projects">All projects →</a></div>
        <div className="cards">{PROJECTS.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
      </div>
      <div className="home-block">
        <div className="row-head"><h2>Design toolkit</h2><a className="link-more" href="#skills">Skills and proof →</a></div>
        <Tags items={toolkit} />
      </div>
    </section>
  );
}