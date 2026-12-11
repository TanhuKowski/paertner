"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Sections marked data-reveal fade up once as they come on screen. Without scripts, or with reduced motion, they are
 * simply visible. Anything at or above the screen is shown at once, so a jump down the page never leaves a gap.
 */
export default function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    const items = [...document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])")];
    if (!items.length || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      root.classList.remove("reveal-on");
      return;
    }
    root.classList.add("reveal-on");
    const show = (item: Element) => item.setAttribute("data-revealed", "");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            show(entry.target);
            observer.unobserve(entry.target);
          }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    for (const item of items) {
      if (item.getBoundingClientRect().top < innerHeight) show(item);
      else observer.observe(item);
    }
    const sweep = () => {
      for (const item of items) if (!item.hasAttribute("data-revealed") && item.getBoundingClientRect().top < innerHeight) show(item);
    };
    addEventListener("scrollend", sweep);
    return () => {
      observer.disconnect();
      removeEventListener("scrollend", sweep);
    };
  }, [pathname]);
  return null;
}
