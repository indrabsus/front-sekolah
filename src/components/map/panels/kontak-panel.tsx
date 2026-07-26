import { ArrowRight, ClipboardList, FileCheck2, Mail, MapPin, Phone, UserCheck } from "lucide-react";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/reveal";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/ui/social-icons";
import { site } from "@/data/site";

const steps = [
  { icon: ClipboardList, title: "Isi Formulir Online", desc: "Lengkapi data diri melalui formulir pendaftaran digital." },
  { icon: FileCheck2, title: "Verifikasi Berkas", desc: "Unggah dan verifikasi kelengkapan berkas persyaratan." },
  { icon: UserCheck, title: "Daftar Ulang", desc: "Konfirmasi kehadiran dan selesaikan proses daftar ulang." },
];

export function KontakPanel() {
  return (
    <div className="px-6 py-8 sm:px-10 sm:py-10">
      <Reveal>
        <p className="text-xs font-mono font-medium uppercase tracking-[0.2em] text-accent">PPDB & Kontak</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">
          Siap Bergabung Bersama <span className="text-gradient">Kami?</span>
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
          Ambil langkah pertama menuju masa depan yang lebih siap kerja dan melek teknologi.
          Pendaftaran Peserta Didik Baru kini dibuka.
        </p>
        <a
          href="#"
          className="grad-brand mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-transform hover:scale-105"
        >
          Daftar PPDB Sekarang
          <ArrowRight className="h-4 w-4" />
        </a>
      </Reveal>

      <RevealStagger className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {steps.map((step, i) => (
          <RevealItem key={step.title} className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-accent">
              <step.icon className="h-5 w-5" />
            </div>
            <p className="mt-3 text-xs font-mono text-muted">Langkah {i + 1}</p>
            <p className="mt-1 font-semibold text-foreground">{step.title}</p>
            <p className="mt-1.5 text-sm text-muted">{step.desc}</p>
          </RevealItem>
        ))}
      </RevealStagger>

      <Reveal delay={0.15}>
        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-2">
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">Kontak</p>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                {site.address}
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                {site.phone}
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                {site.email}
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">Sosial Media</p>
            <div className="mt-4 flex gap-3">
              {[
                { Icon: InstagramIcon, href: site.socials.instagram, label: "Instagram" },
                { Icon: YoutubeIcon, href: site.socials.youtube, label: "YouTube" },
                { Icon: FacebookIcon, href: site.socials.facebook, label: "Facebook" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="glass flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:text-accent"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
