import { useEffect, useState } from "react";

const LINKS = [["home", "Home"], ["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["contact", "Contact"]];

export default function Header({ name, current }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [current]); // close the phone menu after navigating

  return (
    <header className="top">
      <div className="wrap">
        <a className="brand" href="#home"><span className="mark">YX</span><span>{name}</span><span className="brand-role">UI/UX Designer</span></a>
        <button className="menu-btn" type="button" aria-expanded={open} aria-controls="mainNav" onClick={() => setOpen(!open)}>Menu</button>
        <nav className={"main" + (open ? " open" : "")} id="mainNav" aria-label="Main">
          {LINKS.map(([id, label]) => (
            <a key={id} href={"#" + id} aria-current={current === id ? "page" : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
