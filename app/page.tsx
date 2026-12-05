import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="flex flex-1 flex-col outline-none">
      <Hero />
      <Services />
      <Projects />
      <Testimonials />
      <About />
      <Contact />
    </main>
  );
}
