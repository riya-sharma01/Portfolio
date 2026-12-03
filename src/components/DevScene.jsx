// Decorative 2.5D workspace. Only technologies used in the listed projects.
const TECH = ["Java", "Spring Boot", "React", "JavaScript", "MySQL"];
const STEPS = ["Build", "Learn", "Grow"];

// [class, text] pairs per line of the editor
const CODE = [
  [["a", "@RestController"]],
  [["k", "public class "], ["t", "DeveloperController"], ["", " {"]],
  [],
  [["a", '  @GetMapping'], ["", "("], ["s", '"/riya"'], ["", ")"]],
  [["k", "  public "], ["t", "Developer "], ["f", "profile"], ["", "() {"]],
  [["k", "    return new "], ["t", "Developer"], ["", "("]],
  [["s", '      "Riya Sharma"'], ["", ","]],
  [["s", '      "Backend & Full-Stack"']],
  [["", "    );"]],
  [["", "  }"]],
  [["", "}"]],
];

const tilt = (e) => {
  if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = e.currentTarget, r = el.getBoundingClientRect();
  el.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -6}deg`);
  el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`);
};
const reset = (e) => { e.currentTarget.style.removeProperty("--rx"); e.currentTarget.style.removeProperty("--ry"); };

export default function DevScene() {
  return (
    <div className="hx-scene hx-in" role="img" aria-label="Illustration of a laptop showing Java code" onPointerMove={tilt} onPointerLeave={reset}>
      <div className="hx-glow" />
      <div className="hx-orbit" />
      {Array.from({ length: 12 }, (_, i) => <b key={i} className="hx-dot" style={{ "--i": i, left: `${(i * 37) % 97}%`, top: `${(i * 53) % 91}%` }} />)}
      <div className="hx-laptop">
        <div className="hx-screen">
          <div className="hx-bar"><i /><i /><i /><span>DeveloperController.java</span></div>
          <pre>{CODE.map((line, n) => (
            <div key={n}><u>{n + 1}</u>{line.map(([c, t], j) => <span key={j} className={c}>{t}</span>)}</div>
          ))}</pre>
        </div>
        <div className="hx-deck" />
      </div>
      {TECH.map((t, i) => <span key={t} className={`hx-chip c${i}`}>{t}</span>)}
      <div className="hx-steps">{STEPS.map((s, i) => <span key={s} style={{ "--i": i }}>{s}</span>)}</div>
    </div>
  );
}
