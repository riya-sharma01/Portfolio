import { LINKS, SKILLS, METRICS } from "../data.js";
import { useCountUp } from "../hooks.js";
export const Skills = () => <section className="alt" id="skills"><div className="wrap"><h2>Technical Skills</h2><div className="head"><p className="sub">Technologies I work with</p><ul className="strip6">{["Java", "Python", "C++", "React", "Spring Boot", "GitHub"].map((x) => <li key={x}>{x}</li>)}</ul></div>
  <div className="skills">{SKILLS.map(([h, xs]) => <div key={h}><h3>{h}</h3>{xs.map((x) => <span key={x}>{x}</span>)}</div>)}</div></div></section>;
const Job = ({ img, role, org, when, pts }) => <article className="xp2"><header>{img && <img src={img} alt="" />}<div><h3>{role}</h3><p>{org}</p></div><small>{when}</small></header><ul>{pts.map((p) => <li key={p}>{p}</li>)}</ul></article>;
export const Experience = () => <section id="experience"><div className="wrap"><h2>Experience</h2><p className="sub">My journey in software engineering</p>
  <div className="xp-wrap"><div className="xp-grid">
    <Job img="/siemens_logo.png" role="Software Engineering Intern" org="Siemens EDA · Aprisa regression testing" when="May – Jul 2026" pts={["Automated regression workflows across 66 benchmark and daily testcases", "Built reusable scripts for configuration, execution, result collection and validation", "Analyzed logs to troubleshoot failures and improve test reliability"]} />
    <Job role="Core Member" org="Qubit Coding Club · NIT Manipur" when="Sep 2023 – Present" pts={["Ran six sessions on recursion, trees and greedy algorithms for 50+ students", "Mentored 50+ juniors by reviewing their Java solutions"]} />
  </div></div></div></section>;
function Big({ m }) { const [ref, v] = useCountUp(m.n, m.dec || 0); return <div><b ref={ref}>{m.prefix}{v}{m.suffix}</b><small>{m.label}</small></div>; }
export const Achievements = () => <section id="achievements" className="band"><div className="wrap"><h2>Achievements</h2><p className="sub">Milestones that keep me going</p>
  <div className="ach"><div className="dark"><b>LeetCode Guardian</b><small>Top-tier badge</small></div>{METRICS.map((m, i) => <Big key={i} m={m} />)}<div><b>Top 500</b><small>Amazon Future Engineer Bootcamp, Phase 2</small></div></div></div></section>;
export const About = () => <section id="about" className="alt"><div className="wrap two">
  <div><h2>A little about me.</h2><p className="sub">I'm a Computer Science student who enjoys solving challenging problems and building software that people can actually use. I love exploring backend engineering, full-stack development, and turning ideas into functional products.</p>
    <div className="edu"><b>National Institute of Technology Manipur</b><span>B.Tech — Computer Science and Engineering</span><small>2023–2027 · CGPA 7.87/10</small></div></div>
  <ul className="ints">{["Backend Engineering", "Full-Stack Development", "Problem Solving", "Building Useful Products"].map((x) => <li key={x}>{x}</li>)}</ul></div></section>;
export const Contact = () => <section id="contact"><div className="wrap"><div className="end"><h2>Have an interesting problem to solve?</h2>
  <p>I'm always open to connecting, learning, and exploring opportunities in software engineering.</p>
  <div className="row"><a className="btn solid" href={LINKS.email}>Get in Touch</a><a className="btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a className="btn" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a><a className="btn" href={LINKS.email}>{LINKS.email.replace("mailto:", "")}</a></div></div></div></section>;
export const Footer = () => <footer><div className="wrap"><span>© Riya Sharma</span><span>Class of 2027</span></div></footer>;
