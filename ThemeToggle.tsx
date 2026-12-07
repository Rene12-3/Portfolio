"use client";
export default function ThemeToggle() {
  return (
    <button className="tt" aria-label="Switch between light and dark theme" onClick={() => {
      const r = document.documentElement;
      const dark = r.dataset.theme === "dark";
      r.dataset.theme = dark ? "light" : "dark";
      try { localStorage.setItem("theme", r.dataset.theme); } catch {}
    }}>&#9680;</button>
  );
}
