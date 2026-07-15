"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(true);
  useEffect(() => { setDark(document.documentElement.dataset.theme !== "light"); }, []);
  function toggle() { const next = !dark; setDark(next); document.documentElement.dataset.theme = next ? "dark" : "light"; localStorage.setItem("theme", next ? "dark" : "light"); }
  return <button onClick={toggle} className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] text-[var(--foreground)]" aria-label="Toggle color theme">{dark ? <Sun size={17} /> : <Moon size={17} />}</button>;
}
