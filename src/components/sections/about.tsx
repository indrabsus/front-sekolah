"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { GraduationCap, Rocket, ShieldCheck } from "lucide-react";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";
import { DummyImage } from "@/components/ui/dummy-image";
import { stats } from "@/data/site";

const points = [
  {
    icon: Rocket,
    title: "Kurikulum Berbasis Proyek",
    desc: "Belajar langsung lewat studi kasus & proyek nyata bersama mitra industri.",
  },
  {
    icon: GraduationCap,
    title: "Guru & Praktisi Berpengalaman",
    desc: "Dibimbing tenaga pengajar kompeten di bidangnya masing-masing.",
  },
  {
    icon: ShieldCheck,
    title: "Sertifikasi Kompetensi",
    desc: "Lulusan dibekali sertifikat uji kompetensi yang diakui industri.",
  },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section id="tentang" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div ref={ref} className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">
        <Reveal className="relative mx-auto w-full max-w-md lg:mx-0">
          <motion.div style={{ y: imgY }} className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border shadow-2xl shadow-black/40">
            <DummyImage src="/images/about-1.svg" alt="Suasana kegiatan sekolah" />
          </motion.div>

          <motion.div
            style={{ y: badgeY }}
            className="glass absolute -bottom-8 -right-4 flex items-center gap-3 rounded-2xl p-4 shadow-xl sm:-right-8"
          >
            <div className="grad-brand-diagonal flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">Terakreditasi A</p>
              <p className="text-xs text-muted">Standar Nasional Pendidikan</p>
            </div>
          </motion.div>

          <div className="pointer-events-none absolute -left-6 -top-6 h-24 w-24 animate-float-slow rounded-2xl border border-accent/30 bg-accent/10 backdrop-blur-sm" />
        </Reveal>

        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs font-mono font-medium uppercase tracking-[0.2em] text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_2px_var(--accent)]" />
            Tentang Kami
          </span>

          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Kampus Vokasi yang Membentuk Talenta Masa Depan
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Selama bertahun-tahun kami berkomitmen mencetak lulusan yang unggul secara akademik,
              terampil secara teknis, dan siap beradaptasi dengan perkembangan teknologi maupun
              dunia kerja.
            </p>
          </Reveal>

          <RevealStagger className="mt-8 space-y-5">
            {points.map((point) => (
              <RevealItem key={point.title} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-accent">
                  <point.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{point.title}</p>
                  <p className="mt-0.5 text-sm text-muted">{point.desc}</p>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </div>

      <RevealStagger className="mx-auto mt-20 grid max-w-6xl grid-cols-2 gap-4 px-6 sm:gap-6 lg:grid-cols-4">
        {stats.map((stat) => (
          <RevealItem
            key={stat.label}
            className="glass rounded-2xl px-4 py-7 text-center transition-transform hover:-translate-y-1"
          >
            <p className="font-display text-3xl font-bold text-gradient sm:text-4xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-xs font-medium uppercase tracking-wide text-muted sm:text-sm">
              {stat.label}
            </p>
          </RevealItem>
        ))}
      </RevealStagger>
    </section>
  );
}
