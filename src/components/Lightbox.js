import { useEffect, useRef } from "react";
import { asset } from "../utils.js";

/* Full-screen certificate viewer. `cert` is { img, title } or null. */
export default function Lightbox({ cert, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    if (!cert) return;
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cert, onClose]);

  return (
    <div className="lightbox" hidden={!cert} role="dialog" aria-modal="true" aria-label="Certificate"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="lb-inner">
        <button type="button" className="lb-close" ref={closeRef} onClick={onClose}>Close</button>
        {cert && <img src={asset(cert.img)} alt={"Certificate: " + cert.title} />}
      </div>
    </div>
  );
}
