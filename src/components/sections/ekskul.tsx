import { SectionHeading } from "@/components/ui/section-heading";
import { DummyImage } from "@/components/ui/dummy-image";
import { ekskulList } from "@/data/site";

function EkskulCard({ item }: { item: (typeof ekskulList)[number] }) {
  return (
    <div className="group relative h-56 w-72 shrink-0 overflow-hidden rounded-2xl border border-border sm:h-64 sm:w-80">
      <DummyImage src={item.image} alt={item.name} className="transition-transform duration-500 group-hover:scale-110" />
      <div className="grad-fade-black absolute inset-0" />
      <p className="absolute bottom-4 left-5 font-display text-lg font-bold text-white">{item.name}</p>
    </div>
  );
}

export function EkskulSection() {
  const row1 = [...ekskulList, ...ekskulList];
  const row2 = [...ekskulList.slice().reverse(), ...ekskulList.slice().reverse()];

  return (
    <section id="ekstrakurikuler" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Aktivitas Siswa"
          title="Ekstrakurikuler"
          description="Kembangkan minat dan bakat di luar kelas melalui beragam kegiatan ekstrakurikuler yang aktif dan berprestasi."
        />
      </div>

      <div className="relative mt-14 space-y-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max gap-5 animate-marquee">
          {row1.map((item, i) => (
            <EkskulCard key={`r1-${item.name}-${i}`} item={item} />
          ))}
        </div>
        <div className="flex w-max gap-5 animate-marquee-reverse">
          {row2.map((item, i) => (
            <EkskulCard key={`r2-${item.name}-${i}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
