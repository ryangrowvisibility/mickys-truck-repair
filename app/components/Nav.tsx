"use client";

import { useState } from "react";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#credentials", label: "Credentials" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#contact", label: "Bay" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 flex justify-center pt-5 px-4">
        <div className="w-full max-w-7xl flex items-stretch justify-between border-2 border-[color:var(--cream)] bg-[color:var(--bg)] pl-0 pr-0">
          <a href="#top" className="flex items-stretch">
            <span className="grid place-items-center px-3 bg-[color:var(--cream)] text-[color:var(--bg)] font-[family-name:var(--font-mono)] text-[10px] tracking-[0.22em] uppercase font-bold">
              [01]
            </span>
            <span className="flex items-center gap-3 px-4 font-[family-name:var(--font-display)] uppercase tracking-tight">
              <span className="text-lg md:text-xl text-[color:var(--cream)]">MICKY&apos;S</span>
              <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.28em] text-[color:var(--cream-mute)] hidden sm:block">
                / Truck Repair Inc ®
              </span>
            </span>
          </a>
          <nav className="hidden md:flex items-stretch text-[11px] tracking-[0.22em] uppercase font-[family-name:var(--font-mono)] text-[color:var(--cream-mute)] border-l-2 border-[color:var(--cream)]">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-5 grid place-items-center hover:bg-[color:var(--cream)] hover:text-[color:var(--bg)] transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] border-r-2 border-[color:var(--cream)] last:border-r-0"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="tel:+19162284296"
            className="hidden sm:flex items-center gap-3 px-5 bg-[color:var(--amber)] text-[color:var(--bg)] font-[family-name:var(--font-display)] tracking-tight uppercase text-base transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:translate-y-px"
          >
            <span className="blip inline-block h-2 w-2 bg-[color:var(--bg)] rounded-full" aria-hidden />
            <span>916·228·4296</span>
          </a>
          <button
            onClick={() => setOpen(true)}
            className="md:hidden grid place-items-center px-4 bg-[color:var(--amber)] text-[color:var(--bg)]"
            aria-label="Open menu"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 7h16M4 17h16"/></svg>
          </button>
        </div>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-[color:var(--bg)] flex flex-col"
          onClick={() => setOpen(false)}
        >
          <div className="flex items-stretch border-b-2 border-[color:var(--cream)]">
            <span className="grid place-items-center px-3 bg-[color:var(--cream)] text-[color:var(--bg)] font-[family-name:var(--font-mono)] text-[10px] tracking-[0.22em] uppercase font-bold">[01]</span>
            <span className="flex items-center gap-3 px-4 font-[family-name:var(--font-display)] uppercase tracking-tight text-lg flex-1">
              MICKY&apos;S TRUCK REPAIR
            </span>
            <button
              onClick={() => setOpen(false)}
              className="grid place-items-center px-5 bg-[color:var(--amber)] text-[color:var(--bg)]"
              aria-label="Close"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 6l12 12M18 6L6 18"/></svg>
            </button>
          </div>
          <div className="flex-1 flex flex-col">
            {LINKS.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-6 px-6 py-7 border-b border-[color:var(--rule-bright)] font-[family-name:var(--font-display)] uppercase text-4xl text-[color:var(--cream)] tracking-tight"
              >
                <span className="font-[family-name:var(--font-mono)] text-xs tracking-[0.22em] text-[color:var(--amber)]">[{String(i + 1).padStart(2, "0")}]</span>
                <span>{l.label}</span>
              </a>
            ))}
          </div>
          <a
            href="tel:+19162284296"
            className="bg-[color:var(--amber)] text-[color:var(--bg)] p-6 flex items-center justify-between"
          >
            <span className="font-[family-name:var(--font-display)] uppercase tracking-tight text-3xl">916·228·4296</span>
            <span className="font-[family-name:var(--font-mono)] text-xs tracking-[0.22em] uppercase">Bay line</span>
          </a>
        </div>
      )}
    </>
  );
}
