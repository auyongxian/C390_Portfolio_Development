import { SKILLS } from "../data/skills.js";
import { byId } from "../data/projects.js";
import { Tags } from "../components/ProjectCard.js";

/* Work-experience links jump to the About page's Work experience list. */
const toExperience = (e) => {
  e.preventDefault();
  window.location.hash = "about";
  setTimeout(() => document.getElementById("experience")?.scrollIntoView(), 60);
};

export default function Skills() {
  return (
    <section className="view">
      <div className="view-head"><span className="label">Skills · {SKILLS.length} areas</span><h1>What I can do, and where I did it</h1>
        <p>Every skill lists the projects or jobs that show it, so you can check the evidence.</p></div>
      <div className="skills">
        {SKILLS.map((s) => (
          <div className="skill" key={s.name}>
            <div className="skill-top"><h3>{s.name}</h3></div>
            <p>{s.blurb}</p>
            <Tags items={s.tools} />
            <div className="proof"><span className="label">Shown in</span>
              {s.projects.map((id) => byId[id]).filter(Boolean).map((p) => <a key={p.id} href={"#p-" + p.id}>{p.title} <span>{p.code}</span></a>)}
              {s.exp.map((e) => <a key={e} href="#about" onClick={toExperience}>{e} <span>WORK</span></a>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
