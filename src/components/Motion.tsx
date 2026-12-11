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
    // A ring trails the pointer on desktop and grows over anything that can be clicked.
    let ring: HTMLElement | null = null;
    let raf = 0;
    const at = { x: 0, y: 0, tx: 0, ty: 0 };
    const follow = () => {
      at.x += (at.tx - at.x) * 0.2;
      at.y += (at.ty - at.y) * 0.2;
      if (ring) ring.style.transform = `translate(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px)`;
      raf = Math.abs(at.tx - at.x) + Math.abs(at.ty - at.y) > 0.3 ? requestAnimationFrame(follow) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!ring || e.pointerType !== "mouse") return;
      at.tx = e.clientX;
      at.ty = e.clientY;
      if (!ring.hasAttribute("data-on")) {
        at.x = at.tx;
        at.y = at.ty;
        ring.setAttribute("data-on", "");
      }
      ring.toggleAttribute("data-over", Boolean((e.target as Element | null)?.closest?.("a, button, summary, [role='option'], label")));
      if (!raf) raf = requestAnimationFrame(follow);
    };
    const onLeave = () => ring?.removeAttribute("data-on");
    if (matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ring = document.createElement("div");
      ring.className = "cursor-ring";
      ring.setAttribute("aria-hidden", "true");
      document.body.appendChild(ring);
      document.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }
    progress();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    document.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onPointer);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      ring?.remove();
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
