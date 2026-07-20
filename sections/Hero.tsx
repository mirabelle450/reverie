import Navbar from "@/components/Navbar";
import Container from "@/components/Container";

export default function Hero() {
  return (
    <section className="min-h-screen bg-[#0a0a0a] py-6 text-white md:py-10">
      <Container>
        <div className="flex min-h-screen flex-col justify-between">
          <Navbar />

          <div className="max-w-5xl">
            <p className="mb-6 text-sm uppercase tracking-[0.25em] text-white/40">
              AI · Product · Systems
            </p>

            <h1 className="text-5xl font-medium leading-[0.95] tracking-[-0.05em] sm:text-7xl md:text-8xl">
              Building intelligent
              <br />
              digital experiences.
            </h1>

            <p className="mt-8 max-w-xl text-base leading-7 text-white/55 md:text-lg">
              I design products where artificial intelligence, systems and user
              experience meet.
            </p>

            <a
              href="#projects"
              className="mt-10 inline-flex rounded-full border border-white/20 px-6 py-3 text-sm transition hover:bg-white hover:text-black"
            >
              View projects
            </a>
          </div>

          <p className="text-sm text-white/30">Scroll to explore ↓</p>
        </div>
      </Container>
    </section>
  );
}