"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import { site } from "@/lib/site-data";

const links = [["Home", "/"], ["Projects", "/projects"], ["Experience", "/experience"], ["Writing", "/blog"], ["Contact", "/contact"]] as const;
export function Navigation() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-50 mx-auto max-w-7xl px-4 pt-4 sm:px-6"><nav className="glass flex h-15 items-center justify-between rounded-2xl px-4 py-3">
    <Link href="/" className="focus-ring flex items-center gap-2 font-bold tracking-tight"><span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-indigo-400 to-cyan-300 text-xs text-slate-950">VV</span><span>vishal.dev</span></Link>
    <div className="hidden items-center gap-6 text-sm text-[var(--muted)] md:flex">{links.map(([label, href]) => <Link className="focus-ring hover:text-[var(--foreground)]" key={href} href={href}>{label}</Link>)}</div>
    <div className="flex items-center gap-2"><ThemeToggle /><a href={site.resume} target="_blank" rel="noopener noreferrer" className="focus-ring hidden rounded-full bg-[var(--foreground)] px-4 py-2 text-sm font-semibold text-[var(--background)] sm:block">Resume</a><button className="focus-ring grid h-10 w-10 place-items-center md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button></div>
  </nav>{open && <div className="glass mt-2 rounded-2xl p-4 md:hidden">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="focus-ring block rounded-lg px-3 py-3 text-sm">{label}</Link>)}</div>}</header>;
}
