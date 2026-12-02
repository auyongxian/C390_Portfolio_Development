import { useEffect, useRef, useState } from "react";
import { PROJECTS, SPOT, byId } from "../data/projects.js";
import { asset } from "../utils.js";

/* Home page hero: floating project screens around the featured project. Cycles every 5 seconds, click a screen to feature it. */
export default function Spotlight() {
  const order = PROJECTS.map((p) => p.id);
  const [cur, setCur] = useState(0);
  const [animate, setAnimate] = useState(false);
  const [tick, setTick] = useState(0); // restarts the timer after a click
  const spotRef = useRef(null);
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => { setAnimate(true); setCur((c) => (c + 1) % order.length); }, 5000);
    return () => clearInterval(t);
  }, [tick, reduce, order.length]);

  const onMove = (e) => {
    if (reduce) return;
    const el = spotRef.current, r = el.getBoundingClientRect();
    const dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
    el.querySelectorAll(".float").forEach((f) => {
      const d = +f.dataset.depth;
      f.style.setProperty("--px", (-dx * 24 * d).toFixed(1) + "px");
      f.style.setProperty("--py", (-dy * 18 * d).toFixed(1) + "px");
    });
  };

  const p = byId[order[cur]];
  return (
    <section className="spot" id="spot" aria-label="Featured project" ref={spotRef} onPointerMove={onMove}>
      {SPOT.map(([id, img, x, y, w, r, d], i) => (
        <button key={i} type="button" className={"float" + (id === p.id ? " on" : "")} data-depth={d}
          style={{ left: x + "%", top: y + "%", width: w + "%", "--r": r + "deg", "--delay": (i * -1.3).toFixed(1) + "s" }}
          aria-label={"Show " + byId[id].title}
          onClick={() => { setAnimate(true); setCur(order.indexOf(id)); setTick((t) => t + 1); }}>
          <img src={asset(img)} alt="" loading="lazy" /><span>{byId[id].code}</span>
        </button>
      ))}
      <div key={p.id} className={"spot-copy" + (animate ? " swap-in" : "")} aria-live="polite">
        <span className="label" style={{ color: "var(--accent)" }}>Featured · {p.type}</span>
        <h2>{p.title}</h2>
        <p>{p.summary}</p>
        <a className="btn primary" href={"#p-" + p.id}>View project →</a>
      </div>
    </section>
  );
}
