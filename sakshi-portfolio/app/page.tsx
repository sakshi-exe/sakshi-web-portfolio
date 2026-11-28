import { About } from "@/src/components/about/About";
import { Achievements } from "@/src/components/achievements/Achievements";
import { Contact } from "@/src/components/contact/Contact";
import { CurrentWork } from "@/src/components/currentWork/CurrentWork";
import { Footer } from "@/src/components/footer/Footer";
import { Gallery } from "@/src/components/gallery/Gallery";
import { GitHubStats } from "@/src/components/github/GitHubStats";
import { Hero } from "@/src/components/hero/Hero";
import { Leadership } from "@/src/components/leadership/Leadership";
import { Navbar } from "@/src/components/navbar/Navbar";
import { Projects } from "@/src/components/projects/Projects";
import { Research } from "@/src/components/research/Research";
import { Skills } from "@/src/components/skills/Skills";
import { Testimonials } from "@/src/components/testimonials/Testimonials";
import { Certifications } from "@/src/components/certifications/Certifications";
import { Timeline } from "@/src/components/timeline/Timeline";
import { ScrollProgress } from "@/src/components/ui/ScrollProgress";

export default function Home() {
  return (
    <div className="portfolio-shell relative overflow-hidden bg-[var(--bg)] text-[var(--text)]">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <main className="portfolio-main relative mx-auto w-full max-w-[1440px] px-6 pb-24 pt-6 sm:px-8 lg:px-10">
        <About />
        <Achievements />
        <Skills />
        <CurrentWork />
        <Research />
        <Projects />
        <Certifications />
        <Testimonials />
        <Leadership />
        <Timeline />
        <Gallery />
        <GitHubStats />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
