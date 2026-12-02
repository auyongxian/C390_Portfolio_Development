import { useState } from "react";
import { PROJECTS } from "../data/projects.js";
import ProjectCard from "../components/ProjectCard.js";

export default function Projects() {
  const types = ["All", ...new Set(PROJECTS.map((p) => p.type))];
  const [filter, setFilter] = useState("All");
  const shown = PROJECTS.filter((p) => filter === "All" || p.type === filter);

  return (
    <section className="view">
      <div className="view-head"><span className="label">Projects · {PROJECTS.length} case files</span><h1>Design work</h1>
        <p>Each project is a UI/UX case study: the users and their problem, my design process, the decisions I made and how it turned out.</p></div>
      <div className="filters" role="group" aria-label="Filter by type">
        {types.map((t) => <button key={t} type="button" aria-pressed={filter === t} onClick={() => setFilter(t)}>{t}</button>)}
      </div>
      <div className="cards">{shown.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
    </section>
  );
}
