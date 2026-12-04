"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* Adds "is-in" once the element scrolls into view, so CSS can run its
 * entrance (line draws, chart strokes). Visible straight away when reduced
 * motion is on or IntersectionObserver is missing. */
export function InView({ as: Tag = "div", className = "", children, threshold = 0.3 }: {
  as?: "div" | "section" | "ul";
  className?: string;
  children: ReactNode;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  const T = Tag as "div";
  return <T ref={ref} className={`${className}${inView ? " is-in" : ""}`}>{children}</T>;
}
