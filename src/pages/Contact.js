import { useState } from "react";
import { SITE } from "../data/site.js";

function Channel({ label, value }) {
  const [copied, setCopied] = useState(false);
  const isUrl = /^https:\/\//.test(value);
  const shown = isUrl ? value.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "") : value;
  const copy = () => navigator.clipboard?.writeText(value).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); });
  return (
    <div className="channel"><span className="label">{label}</span>
      <div className="val">{isUrl ? <a href={value} target="_blank" rel="noopener">{shown} ↗</a> : <span>{shown}</span>}
        <button type="button" onClick={copy}>{copied ? "Copied" : "Copy"}</button></div>
    </div>
  );
}

export default function Contact() {
  const [status, setStatus] = useState("");
  const submit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) { setStatus("Please fill in your name, a valid email and a message."); return; }
    setStatus("Thanks! The form isn't connected yet, so please use the email address on the left for now.");
  };
  return (
    <section className="view">
      <div className="view-head"><span className="label">Contact</span><h1>Let's talk</h1>
        <p>I'm happy to hear about internships, projects or feedback on my work.</p></div>
      <div className="contact">
        <div className="channels"><Channel label="Email" value={SITE.email} /><Channel label="LinkedIn" value={SITE.linkedin} /><Channel label="GitHub" value={SITE.github} /></div>
        <form className="msg" noValidate onSubmit={submit}>
          <label htmlFor="f-name">Your name<input id="f-name" name="name" autoComplete="name" required /></label>
          <label htmlFor="f-email">Your email<input id="f-email" name="email" type="email" autoComplete="email" required /></label>
          <label htmlFor="f-msg">Message<textarea id="f-msg" name="message" required /></label>
          <button className="btn primary" type="submit" style={{ justifySelf: "start" }}>Send message</button>
          <p className="form-status" role="status">{status}</p>
        </form>
      </div>
    </section>
  );
}
