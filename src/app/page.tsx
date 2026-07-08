import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Awards from "@/components/Awards";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <div className="fixed inset-0 pointer-events-none" style={{
        background:
          "radial-gradient(ellipse at 15% 0%, rgba(193, 167, 131, 0.2), transparent 52%), radial-gradient(ellipse at 85% 18%, rgba(173, 142, 102, 0.15), transparent 56%), radial-gradient(ellipse at 35% 85%, rgba(224, 203, 174, 0.2), transparent 58%)",
      }} />
      <div className="relative z-10">
        <Hero />
        <Experience />
        <Projects />
        <Awards />
      </div>
    </main>
  );
}

