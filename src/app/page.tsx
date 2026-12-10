import { Chrome } from "@/components/site/Chrome";
import { Hero } from "@/components/site/Hero";
import { About, Contact, Experience, Stack, Work } from "@/components/site/Sections";

export default function Home() {
  return (
    <Chrome>
      <main className="relative isolate">
        <div className="ambient" />
        <div className="dots pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px]" />
        <Hero />
        <About />
        <Work />
        <Experience />
        <Stack />
        <Contact />
      </main>
    </Chrome>
  );
}
