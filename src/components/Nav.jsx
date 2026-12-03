import { useEffect, useState } from "react";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";
import { LINKS, NAV } from "../data.js";
import { useActiveSection } from "../hooks.js";
import "../nav.css";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(NAV.map((n) => n.toLowerCase()));

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="hn">
      <div className="wrap hn-bar">
        <a className="hn-logo" href="#home"><span aria-hidden="true">R</span>Riya Sharma</a>
        <button className="hn-burger" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
        <nav id="menu" className={"hn-menu" + (open ? " open" : "")} aria-label="Primary">
          {NAV.map((n) => {
            const id = n.toLowerCase();
            return <a key={n} href={"#" + id} className={active === id ? "on" : ""} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>{n}</a>;
          })}
          <a className="hn-resume" href={LINKS.resume} download onClick={() => setOpen(false)}>Download Resume <FiDownload aria-hidden="true" /></a>
        </nav>
      </div>
    </header>
  );
}
