import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/ui/social-icons";

export function Footer() {
  return (
    <footer id="kontak" className="relative overflow-hidden border-t border-border bg-surface">
      <div className="grid-overlay pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/logo-sekolah.png"
                alt={site.name}
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-contain"
              />
              <div>
                <p className="font-display text-lg font-bold text-foreground">{site.name}</p>
                <p className="text-xs text-muted">{site.tagline}</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Mencetak lulusan vokasi yang kompeten, adaptif terhadap teknologi, dan siap
              bersaing di dunia kerja maupun berwirausaha.
            </p>
            <div className="mt-5 flex gap-3">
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

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Navigasi
            </p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-muted transition-colors hover:text-accent">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Kontak
            </p>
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
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. Semua hak dilindungi.</p>
          <p>Dibangun dengan Next.js — data &amp; foto pada laman ini masih berupa contoh (dummy).</p>
        </div>
      </div>
    </footer>
  );
}
