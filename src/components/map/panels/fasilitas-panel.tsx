import { DummyImage } from "@/components/ui/dummy-image";
import { RevealItem, RevealStagger } from "@/components/ui/reveal";
import { fasilitasList } from "@/data/site";

export function FasilitasPanel() {
  return (
    <div className="px-6 py-8 sm:px-10 sm:py-10">
      <p className="text-xs font-mono font-medium uppercase tracking-[0.2em] text-accent">Sarana &amp; Prasarana</p>
      <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">Fasilitas Modern</h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
        Lingkungan belajar yang lengkap dan nyaman untuk menunjang praktik dan kegiatan siswa
        sehari-hari.
      </p>

      <RevealStagger className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {fasilitasList.map((item, i) => (
          <RevealItem
            key={item.name}
            className={`group relative overflow-hidden rounded-2xl border border-border ${
              i === 0 ? "sm:col-span-2 sm:row-span-2" : ""
            }`}
          >
            <div className={`relative w-full ${i === 0 ? "aspect-[16/12] sm:h-full" : "aspect-[16/11]"}`}>
              <DummyImage src={item.image} alt={item.name} className="transition-transform duration-700 group-hover:scale-110" />
              <div className="grad-fade-surface absolute inset-0" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5">
              <h3 className="font-display text-lg font-bold text-white">{item.name}</h3>
              <p className="mt-1 max-w-sm text-sm leading-relaxed text-white/75">{item.description}</p>
            </div>
          </RevealItem>
        ))}
      </RevealStagger>
    </div>
  );
}
