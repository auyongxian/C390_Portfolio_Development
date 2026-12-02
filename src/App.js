import { useEffect, useState } from "react";
import { SITE } from "./data/site.js";
import { byId } from "./data/projects.js";
import { SHOW_DRAFT_MARKERS } from "./utils.js";
import DraftBar from "./components/DraftBar.js";
import Header from "./components/Header.js";
import Footer from "./components/Footer.js";
import Lightbox from "./components/Lightbox.js";
import Home from "./pages/Home.js";
import About from "./pages/About.js";
import Skills from "./pages/Skills.js";
import Projects from "./pages/Projects.js";
import ProjectPage from "./pages/ProjectPage.js";
import Contact from "./pages/Contact.js";

/* Hash routes: #home #about #skills #projects #contact #p-<project id> */
const readHash = () => (window.location.hash || "#home").slice(1);

export default function App() {
  const [route, setRoute] = useState(readHash);
  const [cert, setCert] = useState(null); // certificate shown in the lightbox
  const [draft, setDraft] = useState(SHOW_DRAFT_MARKERS);

  useEffect(() => {
    const onHash = () => { setRoute(readHash()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => { document.body.classList.toggle("final", !draft); }, [draft]);

  let page, navKey = route;
  if (route.startsWith("p-") && byId[route.slice(2)]) { page = <ProjectPage key={route} project={byId[route.slice(2)]} />; navKey = "projects"; }
  else if (route === "about") page = <About onShowCert={setCert} />;
  else if (route === "skills") page = <Skills />;
  else if (route === "projects") page = <Projects />;
  else if (route === "contact") page = <Contact />;
  else { page = <Home />; navKey = "home"; }

  return (
    <>
      {draft && <DraftBar onHide={() => setDraft(false)} />}
      <Header name={SITE.name} current={navKey} />
      <Lightbox cert={cert} onClose={() => setCert(null)} />
      <main id="app" className="wrap" tabIndex={-1}>{page}</main>
      <Footer />
    </>
  );
}
