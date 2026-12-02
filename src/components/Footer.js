import { SITE } from "../data/site.js";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© 2026 {SITE.name}. Designed and built by hand. <a href={SITE.linkedin} target="_blank" rel="noopener">LinkedIn</a> · <a href={SITE.github} target="_blank" rel="noopener">GitHub</a></span>
        <span className="mono">UI/UX design portfolio · C390 Milestone 2 build</span>
      </div>
    </footer>
  );
}
