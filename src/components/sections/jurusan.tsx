import { SectionHeading } from "@/components/ui/section-heading";
import { JurusanCard } from "@/components/jurusan/jurusan-card";
import { jurusanList } from "@/data/site";

export function JurusanSection() {
  return (
    <section id="jurusan" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-accent-2/10 blur-[120px]" />

      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Kompetensi Keahlian"
          title="4 Jurusan Unggulan"
          description="Pilih jalur kompetensi sesuai minat dan bakatmu — setiap jurusan dirancang untuk langsung siap kerja maupun melanjutkan pendidikan."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {jurusanList.map((jurusan, i) => (
            <JurusanCard key={jurusan.slug} jurusan={jurusan} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
