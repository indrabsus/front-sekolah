import { ArrowRight } from "lucide-react";
import { DummyImage } from "@/components/ui/dummy-image";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/reveal";
import type { Jurusan } from "@/data/site";

export function JurusanPanel({ jurusan }: { jurusan: Jurusan }) {
  return (
    <div>
      <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]">
        <DummyImage src={jurusan.image} alt={jurusan.name} />
        <div className="grad-fade-surface absolute inset-0" />
        <span
          className="absolute left-6 top-6 font-display text-5xl font-bold opacity-40 sm:text-6xl"
          style={{ color: jurusan.color }}
        >
          {jurusan.code}
        </span>
      </div>

      <div className="px-6 py-8 sm:px-10 sm:py-10">
        <Reveal>
          <p className="text-xs font-mono font-medium uppercase tracking-[0.2em]" style={{ color: jurusan.color }}>
            {jurusan.name}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
            {jurusan.shortName}
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {jurusan.description}
          </p>
        </Reveal>

        {jurusan.gallery && jurusan.gallery.length > 0 ? (
          <RevealStagger className="mt-6 grid grid-cols-3 gap-3 sm:max-w-md">
            {jurusan.gallery.map((src) => (
              <RevealItem key={src} className="relative aspect-square overflow-hidden rounded-xl border border-border">
                <DummyImage src={src} alt={jurusan.name} />
              </RevealItem>
            ))}
          </RevealStagger>
        ) : null}

        <RevealStagger className="mt-7 flex flex-wrap gap-2.5">
          {jurusan.skills.map((skill) => (
            <RevealItem key={skill}>
              <span
                className="inline-flex rounded-full border px-4 py-1.5 text-sm font-medium"
                style={{ borderColor: `${jurusan.color}40`, color: jurusan.color, background: jurusan.colorSoft }}
              >
                {skill}
              </span>
            </RevealItem>
          ))}
        </RevealStagger>

        <Reveal delay={0.2}>
          <a
            href="#"
            className="mt-9 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105"
            style={{ background: jurusan.color, boxShadow: `0 12px 30px -10px ${jurusan.color}` }}
          >
            Daftar Jurusan Ini
            <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </div>
  );
}
