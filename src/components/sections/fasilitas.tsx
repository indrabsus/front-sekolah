import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { DummyImage } from "@/components/ui/dummy-image";
import { fasilitasList } from "@/data/site";

export function FasilitasSection() {
  return (
    <section id="fasilitas" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-1/4 h-80 w-80 rounded-full bg-primary/10 blur-[110px]" />

      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Sarana & Prasarana"
          title="Fasilitas Modern"
          description="Lingkungan belajar yang lengkap dan nyaman untuk menunjang praktik dan kegiatan siswa sehari-hari."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {fasilitasList.map((item, i) => (
            <Reveal
              key={item.name}
              delay={(i % 3) * 0.08}
              y={32}
              className={i === 0 ? "sm:col-span-2 sm:row-span-2" : ""}
            >
              <div className="group relative h-full overflow-hidden rounded-3xl border border-border">
                <div className={`relative w-full ${i === 0 ? "aspect-[16/12] sm:h-full" : "aspect-[16/11]"}`}>
                  <DummyImage
                    src={item.image}
                    alt={item.name}
                    className="transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="grad-fade-surface absolute inset-0" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <h3 className="font-display text-lg font-bold text-white sm:text-xl">{item.name}</h3>
                  <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-white/75">
                    {item.description}
                  </p>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 shadow-[0_0_0_1px_var(--accent),0_20px_60px_-20px_var(--accent)] transition-opacity duration-300 group-hover:opacity-60" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
