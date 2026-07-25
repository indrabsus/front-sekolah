"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { useRef } from "react";
import { Starfield } from "@/components/ui/starfield";
import { OrbitSystem } from "@/components/hero/orbit-system";
import { site } from "@/data/site";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const floorY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const orbitY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const orbitScale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);

  return (
    <section
      id="beranda"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-background pt-24"
    >
      {/* base radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_20%,rgba(99,102,241,0.22),transparent)]" />

      {/* starfield */}
      <Starfield density={140} className="absolute inset-0 h-full w-full" />

      {/* 3D perspective floor grid */}
      <motion.div
        style={{ y: floorY }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] [perspective:600px]"
      >
        <div
          className="grid-overlay h-[200%] w-full origin-bottom [transform:rotateX(72deg)]"
          style={{ maskImage: "linear-gradient(to top, black, transparent)" }}
        />
      </motion.div>

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 py-16 lg:grid-cols-2 lg:gap-8">
        <motion.div style={{ y: textY, opacity: textOpacity }} className="text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.2em] text-accent"
          >
            <Sparkles className="h-3.5 w-3.5" />
            PPDB {new Date().getFullYear()}/{new Date().getFullYear() + 1} Dibuka
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Menyiapkan Generasi <span className="text-gradient">Siap Kerja</span> &amp; Melek Teknologi
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg lg:mx-0"
          >
            {site.name} membuka 4 kompetensi keahlian unggulan — PPLG, Pemasaran, Akuntansi, dan
            Perkantoran — dengan kurikulum berbasis proyek dan fasilitas modern.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
          >
            <a
              href="#kontak"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full grad-brand px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-transform hover:scale-105 sm:w-auto"
            >
              Daftar Sekarang
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <Link
              href="#jurusan"
              className="glass inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/50 sm:w-auto"
            >
              Lihat Jurusan
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: orbitY, scale: orbitScale }}
          className="flex items-center justify-center"
        >
          <OrbitSystem />
        </motion.div>
      </div>

      <motion.a
        href="#tentang"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs text-muted sm:flex"
      >
        <span className="animate-float">
          <ChevronDown className="h-5 w-5" />
        </span>
      </motion.a>
    </section>
  );
}
