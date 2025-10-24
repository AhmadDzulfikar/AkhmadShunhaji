// components/ThemeToggle.tsx
"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved = (localStorage.getItem("theme") as "dark" | "light") || "dark";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.setAttribute("data-theme", next);
  }

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="fixed bottom-4 left-4 z-50 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm"
      style={{
        background: "var(--card)",
        color: "var(--text)",
        border: "1px solid var(--muted)",
      }}
    >
      <span
        className="inline-block w-4 h-4 rounded-full"
        style={{ background: theme === "dark" ? "var(--text)" : "var(--bg)" }}
      />
      {theme === "dark" ? "Dark" : "Light"}
    </button>
  );
}
