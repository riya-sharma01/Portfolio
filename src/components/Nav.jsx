import { useState } from "react";
import { LINKS, NAV } from "../data.js";
import { useActiveSection } from "../hooks.js";
export default function Nav() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(NAV.map((n) => n.toLowerCase()));
  return (
    <header className="nav"><div className="wrap bar">
      <a className="logo" href="#home"><code>R</code> RIYA SHARMA</a>
      <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <nav id="menu" className={"links" + (open ? " open" : "")} aria-label="Primary">
        {NAV.map((n) => <a key={n} href={"#" + n.toLowerCase()} className={active === n.toLowerCase() ? "on" : ""} onClick={() => setOpen(false)}>{n}</a>)}
        <a className="btn solid" href={LINKS.resume} download>Download Resume</a>
      </nav>
    </div></header>
  );
}
