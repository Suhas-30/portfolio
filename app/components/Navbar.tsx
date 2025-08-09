// app/components/Navbar.tsx
"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-slate-900/80 backdrop-blur-md border-b border-white/10 sticky top-0 z-40 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold">
          Suhas
        </Link>

        <div className="hidden md:flex gap-6 items-center text-sm">
          <Link href="#about" className="hover:underline">About</Link>
          <Link href="#projects" className="hover:underline">Projects</Link>
          <Link href="#contact" className="hover:underline">Contact</Link>
        </div>

        {/* mobile menu button */}
        <button
          className="md:hidden p-2 rounded-md focus:outline-none"
          onClick={() => setOpen((s) => !s)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d={open ? "M6 18L18 6M6 6l12 12" : "M3 6h18M3 12h18M3 18h18"} stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {/* mobile links */}
      {open && (
        <div className="md:hidden border-t border-white/5">
          <div className="px-4 py-3 flex flex-col gap-2">
            <Link href="#about" onClick={() => setOpen(false)}>About</Link>
            <Link href="#projects" onClick={() => setOpen(false)}>Projects</Link>
            <Link href="#contact" onClick={() => setOpen(false)}>Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
