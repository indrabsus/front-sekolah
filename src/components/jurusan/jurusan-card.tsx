"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { DummyImage } from "@/components/ui/dummy-image";
import type { Jurusan } from "@/data/site";

export function JurusanCard({ jurusan, index }: { jurusan: Jurusan; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${spotX}% ${spotY}%, ${jurusan.color}22, transparent 70%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 14);
    rotateX.set((0.5 - py) * 14);
    spotX.set(px * 100);
    spotY.set(py * 100);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      id={`jurusan-${jurusan.slug}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-28"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        className="group relative overflow-hidden rounded-3xl border border-border bg-surface"
      >
        <motion.div className="pointer-events-none absolute inset-0 z-10" style={{ background: spotlight }} />

        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <DummyImage
            src={jurusan.image}
            alt={jurusan.name}
            className="transition-transform duration-700 group-hover:scale-110"
          />
          <div className="grad-fade-surface absolute inset-0" />
          <span
            className="absolute left-5 top-5 font-display text-4xl font-bold opacity-40"
            style={{ color: jurusan.color }}
          >
            {jurusan.code}
          </span>
        </div>

        <div className="relative z-10 p-6 sm:p-7">
          <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
            {jurusan.shortName}
          </h3>
          <p className="mt-1 text-xs font-medium uppercase tracking-wide" style={{ color: jurusan.color }}>
            {jurusan.name}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{jurusan.description}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {jurusan.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border px-3 py-1 text-xs font-medium"
                style={{ borderColor: `${jurusan.color}40`, color: jurusan.color, background: jurusan.colorSoft }}
              >
                {skill}
              </span>
            ))}
          </div>

          <button
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors group-hover:text-accent"
            type="button"
          >
            Selengkapnya
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <div
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ boxShadow: `0 0 0 1px ${jurusan.color}55, 0 20px 60px -20px ${jurusan.color}55` }}
        />
      </motion.div>
    </motion.div>
  );
}
