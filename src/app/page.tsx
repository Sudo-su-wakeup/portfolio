import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen selection:bg-blue-500/30">
      <Overlay />
      <ScrollyCanvas />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Certifications />
    </main>
  );
}
