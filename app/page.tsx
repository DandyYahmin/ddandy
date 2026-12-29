import { SiteBackground } from "@/components/SiteBackground";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { FeaturedProject } from "@/components/FeaturedProject";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SiteBackground />
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <FeaturedProject />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
