"use client";
import { useEffect } from "react";

/* Fades and lifts [data-reveal] elements in as they scroll into view.
 * Content stays visible without JavaScript: the hidden starting state only
 * applies once this component has marked the page as ready. */
export function PageReveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const fold = window.innerHeight * 0.92;
    els.forEach((el) => { if (el.getBoundingClientRect().top > fold) el.classList.add("rv-wait"); });
    root.classList.add("rv-ready");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.remove("rv-wait"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach((el) => el.classList.contains("rv-wait") && io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
