import { LINKS } from "../data.js";
export default function Hero() {
  return (
    <section id="home" className="hero"><div className="wrap">
      <div className="hero-grid">
        <div className="intro">
          <p className="eyebrow">B.Tech CSE · NIT Manipur · 2027</p>
          <h1 className="name">Riya <em>Sharma</em></h1>
          <p className="tagline">Software developer focused on backend and full-stack applications.</p>
          <p className="lead">I interned at Siemens EDA, automating regression testing, and I'm a LeetCode Guardian (rating 2395).</p>
          <div className="row"><a className="btn solid" href="#projects">Explore My Work</a><a className="btn" href={LINKS.resume} download>Download Resume</a></div>
          <div className="row soc"><a href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={LINKS.email}>Email</a></div>
        </div>
        <img className="laptop" src={`${import.meta.env.BASE_URL}art/laptop.svg`} alt="" />
      </div>
    </div></section>
  );
}
