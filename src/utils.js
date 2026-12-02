/* Small helpers shared by every component. */

/* Wrap any text in ph("...") inside the data files to mark it as a placeholder you still need to replace. */
export const ph = (text) => ({ ph: text });

/* Turn the draft markers on (true) to see every placeholder underlined, or off (false) for the public site. */
export const SHOW_DRAFT_MARKERS = false;

/* Render a value that may be a placeholder. */
export function T({ v }) {
  if (v && typeof v === "object" && "ph" in v) return <span className="ph">{v.ph}</span>;
  return v ?? null;
}

/* Plain text of a value (for alt text, aria labels and buttons). */
export const txt = (v) => (v && typeof v === "object" && "ph" in v ? v.ph : v);

/* Files in /public are served from the site's base path (set in vite.config.js). */
export const asset = (path) => import.meta.env.BASE_URL + path;
