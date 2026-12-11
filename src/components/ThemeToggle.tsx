"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "@phosphor-icons/react";

/** Dark is Paertner's own look and the default; a visitor may switch to light, and the choice is kept on their device. */
export default function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    const read = () => setLight(document.documentElement.dataset.theme === "light");
    // The page's first script normally applies the saved choice; a page React draws in the browser (the 404) needs it here.
    try {
      if (localStorage.getItem("theme") === "light") document.documentElement.dataset.theme = "light";
    } catch {}
    read();
    addEventListener("themechange", read);
    return () => removeEventListener("themechange", read);
  }, []);
  const toggle = () => {
    const next = !light;
    if (next) document.documentElement.dataset.theme = "light";
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {}
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next ? "#f6f6f1" : "#141414");
    dispatchEvent(new Event("themechange"));
  };
  const text = light ? "Switch to dark mode" : "Switch to light mode";
  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label={text} title={text}>
      {light ? <Moon size={20} aria-hidden /> : <Sun size={20} aria-hidden />}
    </button>
  );
}
