"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { TentangPanel } from "@/components/map/panels/tentang-panel";
import { JurusanPanel } from "@/components/map/panels/jurusan-panel";
import { EkstrakurikulerPanel } from "@/components/map/panels/ekstrakurikuler-panel";
import { FasilitasPanel } from "@/components/map/panels/fasilitas-panel";
import { KontakPanel } from "@/components/map/panels/kontak-panel";
import { Reveal } from "@/components/ui/reveal";
import { jurusanList, site } from "@/data/site";

const navLinks = [
  { href: "#tentang", label: "Tentang" },
  { href: "#jurusan", label: "Jurusan" },
  { href: "#ekstrakurikuler", label: "Ekskul" },
  { href: "#fasilitas", label: "Fasilitas" },
  { href: "#kontak", label: "PPDB" },
];

// Plain, section-based layout for phones -- no orbit map / VRM assistant,
// which are reserved for tablet & desktop via ResponsiveHome.
export function SimpleSite() {
  return (
    <div className="min-h-svh w-full min-w-0 bg-background text-foreground">
      <header className="glass sticky top-0 z-20 flex items-center justify-between gap-3 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Image
            src="/logo-sekolah.png"
            alt={site.name}
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 rounded-full object-contain"
            priority
          />
          <span className="min-w-0 truncate font-display text-sm font-bold leading-tight text-foreground">
            {site.shortName}
            <span className="block truncate text-[10px] font-normal tracking-wide text-muted">{site.tagline}</span>
          </span>
        </div>
        <nav className="flex min-w-0 gap-1 overflow-x-auto text-xs font-medium text-muted [scrollbar-width:none]">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="shrink-0 rounded-full px-3 py-1.5 transition-colors hover:bg-surface hover:text-accent"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </header>

      <section className="relative overflow-hidden px-6 py-14 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(99,102,241,0.18),transparent)]" />
        <Reveal>
          <p className="text-xs font-mono font-medium uppercase tracking-[0.2em] text-accent">{site.name}</p>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground">
            Membentuk Talenta Vokasi Siap Kerja &amp; <span className="text-gradient">Melek Teknologi</span>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">{site.tagline}</p>
          <a
            href="#kontak"
            className="grad-brand mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-transform hover:scale-105"
          >
            Daftar PPDB Sekarang
            <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
      </section>

      <section id="tentang" className="border-t border-border">
        <TentangPanel />
      </section>

      <section id="jurusan" className="border-t border-border px-6 pt-8 sm:px-10 sm:pt-10">
        <p className="text-xs font-mono font-medium uppercase tracking-[0.2em] text-accent">Program Keahlian</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">Jurusan</h2>
      </section>
      {jurusanList.map((jurusan) => (
        <section key={jurusan.slug} className="border-t border-border">
          <JurusanPanel jurusan={jurusan} />
        </section>
      ))}

      <section id="ekstrakurikuler" className="border-t border-border">
        <EkstrakurikulerPanel />
      </section>

      <section id="fasilitas" className="border-t border-border">
        <FasilitasPanel />
      </section>

      <section id="kontak" className="border-t border-border">
        <KontakPanel />
      </section>

      <footer className="border-t border-border px-6 py-6 text-center text-xs text-muted">
        <p>&copy; {new Date().getFullYear()} {site.name}</p>
        <p className="mt-1">Created By Indra Batara, S.Pd., Gr. (Rekayasa Perangkat Lunask)</p>
      </footer>
    </div>
  );
}
