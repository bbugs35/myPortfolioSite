import { useEffect, useState } from "react";
import { NAV_ITEMS } from "../data/resumeData";

/** Tracks which section is in the primary viewport band. */
export function useActiveSection() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const ids = NAV_ITEMS.map((n) => n.id);
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-35% 0px -55% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return active;
}
