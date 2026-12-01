import { useEffect, useRef, useState } from "react";
export function useInView(opts = { threshold: 0.2 }) {
  const ref = useRef(null); const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, opts);
    if (ref.current) io.observe(ref.current); return () => io.disconnect();
  }, []);
  return [ref, seen];
}
export function useCountUp(target, dec = 0, ms = 1200) {
  const [ref, seen] = useInView(); const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setV(target);
    let raf, t0;
    const f = (t) => { t0 ??= t; const k = Math.min(1, (t - t0) / ms); setV(target * (1 - (1 - k) ** 3)); if (k < 1) raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf);
  }, [seen]);
  return [ref, v.toFixed(dec)];
}
export function useActiveSection(ids) {
  const [a, setA] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setA(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach((id) => { const el = document.getElementById(id); el && io.observe(el); }); return () => io.disconnect();
  }, []);
  return a;
}
