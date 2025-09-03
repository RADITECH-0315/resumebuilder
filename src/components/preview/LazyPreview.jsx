import { useEffect, useRef, useState } from "react";

/** Mounts children only when scrolled into view (performance for 20 live previews). */
export default function LazyPreview({ children, height = 420 }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setShow(true); },
      { rootMargin: "200px" }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ height }}>
      {show ? children : <div className="w-full h-full rounded-xl bg-neutral-100 animate-pulse" />}
    </div>
  );
}
