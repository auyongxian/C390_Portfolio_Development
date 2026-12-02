import { T, txt, asset } from "../utils.js";

export function Thumb({ p }) {
  if (p.media && p.media.cover) {
    return <div className={"thumb shot" + (p.media.wide ? " wide" : "")}><img src={asset(p.media.dir + p.media.cover)} alt={txt(p.title) + " screen"} loading="lazy" /></div>;
  }
  const c1 = `hsl(${p.hue} 80% 62%)`, c2 = `hsl(${(p.hue + 40) % 360} 70% 45%)`;
  return <div className="thumb" style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }} aria-hidden="true"><b>{p.code.slice(-2)}</b><small>{p.code} · screenshot goes here</small></div>;
}

export function Tags({ items }) {
  return <div className="tags">{items.map((t) => <span className="tag" key={t}>{t}</span>)}</div>;
}

export default function ProjectCard({ p }) {
  return (
    <a className="card" href={"#p-" + p.id}>
      <Thumb p={p} />
      <div className="file"><span className="label">{p.code} · {p.type}</span><span className="label"><T v={p.year} /></span></div>
      <div style={{ display: "grid", gap: 8 }}><h3>{p.title}</h3><p>{p.summary}</p></div>
      <Tags items={p.tags} />
    </a>
  );
}
