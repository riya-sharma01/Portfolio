import { FiArrowUpRight } from "react-icons/fi";
import { PROJECTS } from "../data.js";
import "@fontsource/fraunces/latin-500.css";
import "@fontsource/fraunces/latin-400-italic.css";
import "../projects.css";

const TAG = { mindspace: "Full-Stack", calculon: "Full-Stack", job: "AI Tool", typefight: "Game", focus: "Productivity" };
const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function Projects() {
  return (
    <section id="projects"><div className="wrap">
      <div className="head"><div><h2>Things I've Built</h2><p className="sub">A collection of projects that showcase my skills in building useful and engaging software.</p></div></div>
      <ol className="gallery">
        {PROJECTS.map((p) => (
          <li key={p.id}>
            <article className="work">
              <div className="work-frame" onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--zx", ((e.clientX - r.left) / r.width) * 100 + "%"); e.currentTarget.style.setProperty("--zy", ((e.clientY - r.top) / r.height) * 100 + "%"); }}>
                <img src={`${import.meta.env.BASE_URL}shots/${p.id}.jpg`} alt={`${p.name} screenshot`} width="800" height="500" loading="lazy" />
              </div>
              <div className="work-text">
                <p className="work-meta"><span>{TAG[p.id] || p.kind}</span></p>
                <h3>{p.name}</h3>
                <p className="work-desc">{p.blurb}</p>
                <p className="work-stack">{p.stack.join(" · ")}</p>
                <nav className="work-links" aria-label={`${p.name} links`}>
                  <a href={p.demo} {...ext}>{p.cta} <FiArrowUpRight aria-hidden="true" /></a>
                  {p.repo && <a href={p.repo} {...ext}>Code <FiArrowUpRight aria-hidden="true" /></a>}
                </nav>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </div></section>
  );
}
