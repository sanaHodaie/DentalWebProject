import { useEffect } from "react";
export default function useScrollReveal(enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    let o = new IntersectionObserver((es) =>
      es.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      }),
    );
    document.querySelectorAll(".reveal").forEach((e) => o.observe(e));
    return () => o.disconnect();
  }, [enabled]);
}
