import { useRef } from "react";
import { PROJECTS } from "../data/projects.js";
import { SKILLS } from "../data/skills.js";
import { T, txt, asset } from "../utils.js";
import { Thumb, Tags } from "../components/ProjectCard.js";

/* One case study page: #p-<id> */
export default function ProjectPage({ project: p }) {
  const i = PROJECTS.indexOf(p);
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length], next = PROJECTS[(i + 1) % PROJECTS.length];
  const skills = SKILLS.filter((s) => s.projects.includes(p.id));
  const gal = useRef(null);
  const step = (dir) => gal.current.scrollBy({ left: dir * gal.current.clientWidth * 0.8, behavior: "smooth" });
  const jump = (id) => (e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  const toc = [["goal", "Problem & users"], ["did", "Design process"], ...(p.media ? [["screens", "Screens"]] : []), ["decisions", "Design decisions"], ["outcome", "Outcome"], ["skills-used", "Skills shown"]];

  return (
    <section className="view">
      <div className="crumbs label"><a href="#projects">Projects</a> / {p.code}</div>
      <div className="case-hero">
        <h1>{p.title}</h1>
        <p className="sum">{p.summary}</p>
        {p.links && <div className="cta" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {p.links.map(([t, u]) => <a key={u} className="btn" href={u} target="_blank" rel="noopener">{t} ↗</a>)}
        </div>}
        <div><span className="label" style={{ display: "block", marginBottom: 8 }}>Built with</span><Tags items={p.tags} /></div>
      </div>
      <dl className="facts">
        <div><dt className="label">Role</dt><dd><T v={p.role} /></dd></div>
        <div><dt className="label">Team</dt><dd><T v={p.team} /></dd></div>
        <div><dt className="label">Duration</dt><dd><T v={p.duration} /></dd></div>
        <div><dt className="label">Year</dt><dd><T v={p.year} /></dd></div>
      </dl>
      {p.media ? (
        <div className="media">
          <video controls playsInline preload="metadata" poster={asset(p.media.dir + p.media.poster)} aria-label={"Demo walkthrough of " + txt(p.title)}>
            <source src={asset(p.media.dir + p.media.video)} type="video/mp4" />
          </video>
          <span className="label">Demo walkthrough · {p.media.length || "35 seconds"}</span>
        </div>
      ) : <Thumb p={p} />}
      <div className="case-body">
        <aside aria-label="On this page"><span className="label">On this page</span>
          {toc.map(([id, label]) => <a key={id} href={"#p-" + p.id} onClick={jump(id)}>{label}</a>)}
        </aside>
        <article>
          <section id="goal"><h2>Problem & users</h2><p><T v={p.goal} /></p></section>
          <section id="did"><h2>Design process</h2><ul>{p.did.map((d, k) => <li key={k}><T v={d} /></li>)}</ul></section>
          {p.media && (
            <section id="screens" className="gallery-wrap">
              <div className="row-head"><h2>Screens</h2>
                <div className="gal-nav"><button type="button" aria-label="Previous screens" onClick={() => step(-1)}>←</button><button type="button" aria-label="Next screens" onClick={() => step(1)}>→</button></div>
              </div>
              <div className={"gallery" + (p.media.wide ? " wide" : "")} ref={gal} tabIndex={0} aria-label="Screens, scroll sideways"
                onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); step(1); } if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); } }}>
                {p.media.screens.map(([f, c]) => <figure key={f}><img src={asset(p.media.dir + f)} alt={c} loading="lazy" /><figcaption>{c}</figcaption></figure>)}
              </div>
            </section>
          )}
          <section id="decisions"><h2>Design decisions</h2>
            {p.decisions.map(([h, b]) => <div className="decision" key={h}><strong>{h}</strong><p><T v={b} /></p></div>)}
          </section>
          {p.tests && (
            <section id="tests"><h2>Test cases I ran</h2>
              <div className="table-wrap"><table className="tests">
                <thead><tr><th>ID</th><th>What it checks</th><th>Customer types</th><th>Result</th></tr></thead>
                <tbody>{p.tests.map(([id, c, q, r]) => <tr key={id}><td className="mono">{id}</td><td>{c}</td><td>“{q}”</td><td><span className="pass">{r}</span></td></tr>)}</tbody>
              </table></div>
            </section>
          )}
          <section id="outcome"><h2>Outcome</h2><p><T v={p.outcome} /></p>
            <p style={{ color: "var(--muted)" }}><strong style={{ color: "var(--fg)" }}>Next time: </strong><T v={p.learned} /></p></section>
          <section id="skills-used"><h2>Skills shown</h2>
            <div className="tags">{skills.map((s) => <a key={s.name} className="tag" href="#skills" style={{ textDecoration: "none" }}>{s.name}</a>)}</div></section>
        </article>
      </div>
      <nav className="case-nav" aria-label="More projects">
        <a className="btn" href={"#p-" + prev.id}>← {prev.title}</a>
        <a className="btn" href={"#p-" + next.id}>{next.title} →</a>
      </nav>
    </section>
  );
}
