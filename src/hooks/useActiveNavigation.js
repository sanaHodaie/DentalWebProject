import { useEffect, useState } from "react";
export default function useActiveNavigation() {
  const [active, setActive] = useState(() =>
    typeof window !== "undefined" ? window.location.hash || "#home" : "#home",
  );
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#/")) {
        setActive(hash);
        return;
      }
      const sections = [
        ["home", "#home"],
        ["services", "#services"],
        ["about", "#/about"],
        ["portfolio", "#portfolio"],
        ["testimonials", "#testimonials"],
        ["contact", "#/contact"],
      ];
      let next = "#home";
      for (const [id, href] of sections) {
        const element = document.getElementById(id);
        if (
          element &&
          element.getBoundingClientRect().top <= window.innerHeight * 0.35
        )
          next = href;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      )
        next = "#/contact";
      setActive(next);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return active;
}
