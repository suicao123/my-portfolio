import Intro from "./components/intro";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6">

      <Intro />

      <section id="hero" className="h-screen flex items-center justify-center pt-16">
        <h1 className="text-5xl font-bold">Hello, I'm A Developer</h1>
      </section>

      {/* Phần About */}
      <section id="about" className="h-screen bg-gray-100 dark:bg-zinc-900 flex items-center justify-center">
        <h2 className="text-3xl font-bold">About Section</h2>
      </section>

      {/* Phần Skills */}
      <section id="skills" className="h-screen flex items-center justify-center">
        <h2 className="text-3xl font-bold">Skills Section</h2>
      </section>

      {/* Phần Projects */}
      <section id="projects" className="h-screen bg-gray-100 dark:bg-zinc-900 flex items-center justify-center">
        <h2 className="text-3xl font-bold">Projects Section</h2>
      </section>
    </main>
  );
}