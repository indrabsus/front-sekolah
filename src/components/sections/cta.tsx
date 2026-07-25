import { ArrowRight, ClipboardList, FileCheck2, UserCheck } from "lucide-react";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/reveal";

const steps = [
  { icon: ClipboardList, title: "Isi Formulir Online", desc: "Lengkapi data diri melalui formulir pendaftaran digital." },
  { icon: FileCheck2, title: "Verifikasi Berkas", desc: "Unggah dan verifikasi kelengkapan berkas persyaratan." },
  { icon: UserCheck, title: "Daftar Ulang", desc: "Konfirmasi kehadiran dan selesaikan proses daftar ulang." },
];

export function CtaSection() {
  return (
    <section className="px-6 py-24 sm:py-32">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-border bg-surface px-6 py-16 sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 animate-float-slow rounded-full bg-primary/25 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 animate-float rounded-full bg-accent/25 blur-[90px]" />
        <div className="grid-overlay pointer-events-none absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

        <div className="relative mx-auto max-w-2xl text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Siap Bergabung Bersama <span className="text-gradient">Kami?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Ambil langkah pertama menuju masa depan yang lebih siap kerja dan melek teknologi.
              Pendaftaran Peserta Didik Baru kini dibuka.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <a
              href="#"
              className="group mt-8 inline-flex items-center gap-2 rounded-full grad-brand px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-transform hover:scale-105"
            >
              Daftar PPDB Sekarang
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <RevealStagger className="relative mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
          {steps.map((step, i) => (
            <RevealItem key={step.title} className="relative text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-background text-accent">
                <step.icon className="h-6 w-6" />
              </div>
              <p className="mt-4 text-xs font-mono text-muted">Langkah {i + 1}</p>
              <p className="mt-1 font-semibold text-foreground">{step.title}</p>
              <p className="mt-1.5 text-sm text-muted">{step.desc}</p>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
