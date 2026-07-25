import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { JurusanSection } from "@/components/sections/jurusan";
import { EkskulSection } from "@/components/sections/ekskul";
import { FasilitasSection } from "@/components/sections/fasilitas";
import { CtaSection } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <JurusanSection />
        <EkskulSection />
        <FasilitasSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
