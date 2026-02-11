import About from "./components/about";
import Footer from "./components/footer";
import Hero from "./components/hero";
import Intro from "./components/intro";
import Projects from "./components/projects";
import Skills from "./components/skills";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6">

      <Intro />

      <Hero />

      {/* Phần About */}
      <About />

      {/* Phần Skills */}
      <Skills />

      {/* Phần Projects */}
      <Projects />

      <Footer />
    </main>
  );
}