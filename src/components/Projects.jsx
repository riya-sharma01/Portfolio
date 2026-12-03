import { PROJECTS } from "../data.js";
const TAG = { mindspace: "Full-Stack", calculon: "Full-Stack", job: "AI Tool", typefight: "Game", focus: "Productivity" };
export default function Projects() {
  return <section id="projects"><div className="wrap"><div className="head"><div><h2>Things I've Built</h2><p className="sub">A collection of projects that showcase my skills in building useful and engaging software.</p></div><a href="https://github.com/riya-sharma01" target="_blank" rel="noopener noreferrer">View All Projects →</a></div>
    <ol className="pipe">{PROJECTS.map((p) => (
      <li key={p.id}>
        <article>
          <img src={`${import.meta.env.BASE_URL}shots/${p.id}.jpg`} alt={`${p.name} screen`} width="800" height="500" loading="lazy" />
          <span>{TAG[p.id] || p.kind}</span><h3>{p.name}</h3><p>{p.blurb}</p><small>{p.stack.join(" · ")}</small>
          <nav aria-label={p.name + " links"}>
            <a href={p.demo} target="_blank" rel="noopener noreferrer">{p.cta} ↗</a>
            {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer">Code ↗</a>}
          </nav>
        </article>
      </li>))}
    </ol></div></section>;
}
