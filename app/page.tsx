import Image from "next/image";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import CTA from "@/components/sections/CTA";
import Stats from "@/components/sections/Stats";

export default function Home() {
  return (
    <main>
       <Hero />
       <Services />
       <About />
       <Stats />
       <CTA />

    </main>
  );
}
