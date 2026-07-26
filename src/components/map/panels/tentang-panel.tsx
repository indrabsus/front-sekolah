import { GraduationCap, Rocket, ShieldCheck } from "lucide-react";
import { DummyImage } from "@/components/ui/dummy-image";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";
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

export function TentangPanel() {
  return (
    <div className="px-6 py-8 sm:px-10 sm:py-10">
      <Reveal>
        <p className="text-xs font-mono font-medium uppercase tracking-[0.2em] text-accent">Tentang Kami</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
          Kampus Vokasi yang Membentuk Talenta Masa Depan
        </h2>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Reveal delay={0.05}>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border">
            <DummyImage src="/asset_img/Semua Member.JPG" alt="Suasana kegiatan sekolah" />
          </div>
        </Reveal>

        <div>
          <Reveal delay={0.1}>
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              Selama bertahun-tahun kami berkomitmen mencetak lulusan yang unggul secara akademik,
              terampil secara teknis, dan siap beradaptasi dengan perkembangan teknologi maupun dunia
              kerja.
            </p>
          </Reveal>

          <RevealStagger className="mt-6 space-y-5">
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

      <RevealStagger className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {stats.map((stat) => (
          <RevealItem
            key={stat.label}
            className="glass rounded-2xl px-4 py-6 text-center transition-transform hover:-translate-y-1"
          >
            <p className="font-display text-2xl font-bold text-gradient sm:text-3xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-xs font-medium uppercase tracking-wide text-muted">{stat.label}</p>
          </RevealItem>
        ))}
      </RevealStagger>
    </div>
  );
}
