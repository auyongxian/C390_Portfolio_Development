import { SITE } from "../data/site.js";
import { T, asset } from "../utils.js";
import { Tags } from "../components/ProjectCard.js";

function Roles({ items }) {
  return (
    <ol className="timeline">
      {items.map(([d, t, org, b, img]) => (
        <li key={org + d} className={img ? "has-img" : undefined}>
          <div className="role-text"><time>{d}</time><strong>{t} · <span style={{ fontWeight: 500 }}>{org}</span></strong><p><T v={b} /></p></div>
          {img && <figure className={"role-img" + (img === "vuetech" ? " logo" : "")}><img src={asset(`img/work/${img}.webp`)} alt={org} loading="lazy" /></figure>}
        </li>
      ))}
    </ol>
  );
}

function List({ items }) {
  return <ul className="list">{items.map(([a, b]) => <li key={a}><strong>{a}</strong><span className="meta">{b}</span></li>)}</ul>;
}

export default function About({ onShowCert }) {
  return (
    <section className="view">
      <div className="about-top">
        <figure className="portrait"><img src={asset("img/yong-xian.webp")} alt="Portrait of Au Yong Xian" width="675" height="693" /><figcaption>UI/UX Designer</figcaption></figure>
        <div className="bio">
          <span className="label">About · {SITE.school}</span>
          <h1>{SITE.fullName}</h1>
          {SITE.bio.map((p, i) => <p key={i}><T v={p} /></p>)}
          <div className="row">
            <a className="btn primary" href={asset(SITE.resume)} download="Au-Yong-Xian-Resume.pdf">Download resume (PDF)</a>
            <a className="btn" href="#contact">Contact me</a>
          </div>
        </div>
      </div>
      <div className="timeline-wrap" id="experience"><h2>Work experience</h2><Roles items={SITE.experience} /></div>
      <div className="timeline-wrap" id="certifications"><h2>Certifications · {SITE.certs.length}</h2>
        <ul className="certs">
          {SITE.certs.map(([n, iss, d, sk, url, cid, img]) => (
            <li className="cert" key={n}>
              <div className="cert-main"><strong>{n}</strong>
                <span className="meta">{iss} · Issued {d}{cid && <> · Credential ID <span className="mono">{cid}</span></>}</span>
                <Tags items={sk} />
              </div>
              {url ? <a className="btn" href={url} target="_blank" rel="noopener">Show credential ↗</a>
                : img ? <a className="btn" href={asset(img)} onClick={(e) => { e.preventDefault(); onShowCert({ img, title: n }); }}>Show credential</a> : null}
            </li>
          ))}
        </ul>
      </div>
      <div className="cols">
        <div><h2>Awards</h2><List items={SITE.awards} /></div>
        <div><h2>Languages</h2><List items={SITE.languages} />
          <h2 style={{ marginTop: 28 }}>Soft skills</h2><Tags items={SITE.softSkills} /></div>
      </div>
      <div className="timeline-wrap"><h2>Volunteering</h2><Roles items={SITE.activities} /></div>
      <div className="timeline-wrap"><h2>Education</h2>
        <ol className="timeline">{SITE.timeline.map(([d, t, b], i) => <li key={i}><time><T v={d} /></time><strong><T v={t} /></strong><p><T v={b} /></p></li>)}</ol>
      </div>
    </section>
  );
}
