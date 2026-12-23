"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Sections marked data-reveal fade up once as they come on screen. Without scripts, or with reduced motion, they are
 * simply visible. Anything at or above the screen is shown at once, so a jump down the page never leaves a gap.
 * It also moves the thin progress line at the top and the soft light that follows the pointer on cards.
 */
export default function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const progress = () => {
      frame = 0;
      const max = root.scrollHeight - innerHeight;
      root.style.setProperty("--progress", max > 0 ? Math.min(1, scrollY / max).toFixed(4) : "0");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(progress);
    };
    const onPointer = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(".service-card, .post-card, .steps li, .why-grid article");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - box.left + "px");
      card.style.setProperty("--my", e.clientY - box.top + "px");
    };
    // A row of cards gets its end fade only when there is more to pull into view.
    const rails = () => {
      for (const rail of document.querySelectorAll<HTMLElement>(".rail")) rail.toggleAttribute("data-scrolls", rail.scrollWidth > rail.clientWidth + 4);
    };
    progress();
    rails();
    addEventListener("resize", rails);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    document.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      removeEventListener("resize", rails);
      document.removeEventListener("pointermove", onPointer);
    };
  }, [pathname]);
  useEffect(() => {
    const root = document.documentElement;
    const items = [...document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])")];
    if (!items.length || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      root.classList.remove("reveal-on");
      return;
    }
    root.classList.add("reveal-on");
    const show = (item: Element) => {
      item.setAttribute("data-revealed", "");
      if (item.getAttribute("data-reveal") === "stagger") setTimeout(() => item.setAttribute("data-settled", ""), 1400);
    };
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
