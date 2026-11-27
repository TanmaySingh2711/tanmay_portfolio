import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { CodingProfiles } from "@/components/sections/CodingProfiles";
import { Publications } from "@/components/sections/Publications";
import { Hackathons } from "@/components/sections/Hackathons";
import { Certifications } from "@/components/sections/Certifications";
import { Courses } from "@/components/sections/Courses";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Publications />
        <CodingProfiles />
        <Hackathons />
        <Certifications />
        <Courses />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
