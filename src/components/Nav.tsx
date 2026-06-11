"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/config";

/**
 * Sticky nav that slides in once the user scrolls past the hero. Desktop shows
 * inline links; mobile uses a full-screen menu. While hidden it is `inert` so
 * its links stay out of the tab order and off screen readers.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      inert={!scrolled && !open ? true : undefined}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0"
      }`}
    >
      <nav className="border-b border-espresso/70 bg-night/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a
            href="#top"
            onClick={() => setOpen(false)}
            className="font-display text-xl font-semibold tracking-tight text-sand transition-colors hover:text-amber"
          >
            EDN
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-sm text-sand/80 transition-colors hover:text-amber"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#book"
              className="rounded-full bg-amber px-5 py-2 font-body text-sm font-medium text-night transition-all duration-300 hover:bg-amber/90 hover:shadow-[0_0_28px_-8px_rgba(232,163,61,0.8)]"
            >
              Book
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="-mr-2 flex h-11 w-11 items-center justify-center text-sand transition-colors hover:text-amber md:hidden"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      <div
        className={`md:hidden ${open ? "block" : "hidden"} h-[calc(100dvh-4rem)] bg-night/95 backdrop-blur-md`}
      >
        <div className="flex flex-col gap-1 px-6 py-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-espresso/60 py-4 font-display text-2xl text-sand transition-colors hover:text-amber"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#book"
            onClick={() => setOpen(false)}
            className="mt-6 rounded-full bg-amber px-6 py-4 text-center font-body font-medium text-night"
          >
            Book EDN
          </a>
        </div>
      </div>
    </header>
  );
}
