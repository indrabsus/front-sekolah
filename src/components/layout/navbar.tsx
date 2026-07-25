"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/data/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 sm:px-6">
        <div
          className={`pointer-events-none absolute inset-x-3 top-0 -z-10 h-full rounded-2xl transition-all duration-300 sm:inset-x-4 ${
            scrolled ? "glass shadow-lg shadow-black/20" : "bg-transparent"
          }`}
        />
        <Link href="#beranda" className="flex items-center gap-2.5">
          <Image
            src="/logo-sekolah.png"
            alt={site.name}
            width={36}
            height={36}
            className="h-8 w-8 rounded-full object-contain sm:h-9 sm:w-9"
            priority
          />
          <span className="font-display text-sm font-bold leading-tight text-foreground sm:text-base">
            {site.shortName}
            <span className="block text-[10px] font-normal tracking-wide text-muted">
              {site.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:bg-white/5 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#kontak"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full grad-brand px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-transform hover:scale-105"
          >
            PPDB Online
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="glass flex h-10 w-10 items-center justify-center rounded-full md:hidden"
          aria-label="Buka menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass mx-3 mt-2 rounded-2xl p-3 sm:mx-4 md:hidden"
        >
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-foreground/90 hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-xl grad-brand px-4 py-3 text-center text-sm font-semibold text-white"
            >
              PPDB Online
            </a>
          </nav>
        </motion.div>
      ) : null}
    </motion.header>
  );
}
