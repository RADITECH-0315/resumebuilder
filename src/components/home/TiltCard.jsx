import { useRef } from "react";

export default function TiltCard({ children, className = "", maxTilt = 10, scale = 1.02 }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;         // mouse x within card
    const y = e.clientY - rect.top;          // mouse y within card
    const px = (x / rect.width) * 2 - 1;     // -1..1
    const py = (y / rect.height) * 2 - 1;    // -1..1

    el.style.transform = `perspective(900px) rotateX(${-py * maxTilt}deg) rotateY(${px * maxTilt}deg) scale(${scale})`;
    // glare
    const glare = el.querySelector(".tilt-glare");
    if (glare) {
      glare.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
      glare.style.setProperty("--my", `${(y / rect.height) * 100}%`);
    }
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = `perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)`;
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={`transition-transform duration-200 will-change-transform ${className}`}
      style={{ transform: "perspective(900px)" }}
    >
      <div className="tilt-glare" />
      {children}
    </div>
  );
}
