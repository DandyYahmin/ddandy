import { SiteBackground } from "@/components/SiteBackground";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { FeaturedProject } from "@/components/FeaturedProject";
import { Certifications } from "@/components/Certifications";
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
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
