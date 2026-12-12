
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">

        {/* Left: Introduction */}
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Java Backend Engineer · Software Architecture
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Building scalable software systems through{" "}
            <span className="text-accent">engineering</span> and architecture.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
            Hi, I'm Mahesh Koti. A software engineer with 10+ years
            of industry experience, specializing in Java, Spring Boot,
            microservices and cloud technologies.
          </p>

          {/* Actions */}
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/portfolio"
              className="rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-600"
            >
              Explore My Work →
            </Link>

            <Link
              href="/contact"
              className="rounded-lg border border-slate-500 px-6 py-3 font-semibold text-white transition-colors hover:border-accent hover:text-accent"
            >
              Let's Connect
            </Link>
          </div>

          {/* Highlights */}
          <div className="mt-14 grid grid-cols-3 gap-6 border-t border-slate-700 pt-8">
            <div>
              <h2 className="text-3xl font-bold">10+</h2>
              <p className="mt-1 text-sm text-slate-400">
                Years Experience
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">Java</h2>
              <p className="mt-1 text-sm text-slate-400">
                Backend Engineering
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">Cloud</h2>
              <p className="mt-1 text-sm text-slate-400">
                Architecture
              </p>
            </div>
          </div>
        </div>

        {/* Right: Visual placeholder */}
        <div className="flex items-center justify-center">
          <div className="flex aspect-square w-full max-w-md items-center justify-center rounded-3xl border border-slate-700 bg-navy-light p-8">
            <div className="text-center">
              <div className="text-7xl font-bold text-accent">
                MK
              </div>
              <p className="mt-4 text-lg font-medium text-white">
                Engineering. Architecture. Innovation.
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Designing and building scalable systems.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
