import { DummyImage } from "@/components/ui/dummy-image";
import { RevealItem, RevealStagger } from "@/components/ui/reveal";
import { ekskulList } from "@/data/site";

export function EkstrakurikulerPanel() {
  return (
    <div className="px-6 py-8 sm:px-10 sm:py-10">
      <p className="text-xs font-mono font-medium uppercase tracking-[0.2em] text-accent">Aktivitas Siswa</p>
      <h2 className="mt-2 font-display text-3xl font-bold text-foreground sm:text-4xl">Ekstrakurikuler</h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
        Kembangkan minat dan bakat di luar kelas melalui beragam kegiatan ekstrakurikuler yang aktif
        dan berprestasi.
      </p>

      <div className="relative mt-6 aspect-[21/9] w-full overflow-hidden rounded-2xl border border-border">
        <DummyImage src="/asset_img/Semua Ekskul.JPG" alt="Seluruh anggota ekstrakurikuler" />
        <div className="grad-fade-black absolute inset-0" />
      </div>

      <RevealStagger className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {ekskulList.map((item) => (
          <RevealItem key={item.name} className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
            <DummyImage src={item.image} alt={item.name} className="transition-transform duration-500 group-hover:scale-110" />
            <div className="grad-fade-black absolute inset-0" />
            <p className="absolute bottom-3 left-4 font-display text-base font-bold text-white">{item.name}</p>
          </RevealItem>
        ))}
      </RevealStagger>
    </div>
  );
}
