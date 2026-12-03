import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowRight, FiDownload, FiMail } from "react-icons/fi";
import { LINKS } from "../data.js";
import DevScene from "./DevScene.jsx";
import "../hero.css";

const SOCIAL = [
  { label: "GitHub", href: LINKS.github, Icon: FaGithub, external: true },
  { label: "LinkedIn", href: LINKS.linkedin, Icon: FaLinkedin, external: true },
  { label: "Email", href: LINKS.email, Icon: FiMail },
];

export default function Hero() {
  return (
    <section id="home" className="hx" aria-labelledby="hx-name">
      <div className="hx-bg" aria-hidden="true"><i /><i /><i /></div>
      <div className="wrap hx-grid">
        <div className="hx-copy">
          <p className="hx-status hx-in"><span aria-hidden="true" />Open to software engineering opportunities</p>
          <h1 id="hx-name" className="hx-in">Riya Sharma</h1>
          <p className="hx-role hx-in">Software Developer <em>Backend &amp; Full-Stack</em></p>
          <p className="hx-lead hx-in">
            I interned at <strong>Siemens EDA</strong>, automating regression testing, and I&rsquo;m a{" "}
            <strong>LeetCode Guardian</strong> (rating 2395).
          </p>
          <p className="hx-edu hx-in">B.Tech CSE · NIT Manipur · 2027</p>
          <div className="hx-cta hx-in">
            <a className="hx-btn primary" href="#projects">Explore My Work <FiArrowRight aria-hidden="true" /></a>
            <a className="hx-btn" href={LINKS.resume} download>Download Resume <FiDownload aria-hidden="true" /></a>
          </div>
          <ul className="hx-social hx-in">
            {SOCIAL.map(({ label, href, Icon, external }) => (
              <li key={label}>
                <a href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
                  <Icon aria-hidden="true" /><span>{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <DevScene />
      </div>
      <svg className="hx-wave" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <path className="back" d="M0 38C260 96 560 92 860 52S1260 6 1440 30V100H0Z" />
        <path className="front" d="M0 62C300 112 640 100 960 68S1300 34 1440 52V100H0Z" />
      </svg>
    </section>
  );
}
