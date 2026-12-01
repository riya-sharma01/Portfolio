import { useRef } from "react";
export default function Tilt({ children, max = 8 }) {
  const r = useRef();
  const move = (e) => { const b = r.current.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
    r.current.style.transform = `perspective(1000px) rotateX(${-y * max}deg) rotateY(${x * max * 1.3}deg) scale(1.015)`; };
  return <div ref={r} className="tilt" onPointerMove={move} onPointerLeave={() => (r.current.style.transform = "")}>{children}</div>;
}
