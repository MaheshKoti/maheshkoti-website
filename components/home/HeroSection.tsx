
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <main className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-16">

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

        {/* Right: Architecture Illustration */}
        <div className="relative mx-auto w-full max-w-lg">

        <div className="rounded-3xl border border-sky-400/30 bg-gradient-to-br from-[#102B46] to-[#071B30] p-4 shadow-2xl shadow-blue-950/40 sm:p-5">

            {/* Cloud */}
            <div className="mx-auto mb-5 w-fit rounded-xl border border-sky-400/50 bg-sky-400/10 px-6 py-3 text-center">
            <p className="text-lg font-bold text-sky-300">☁ AWS</p>
            <p className="text-xs text-slate-300">Cloud Infrastructure</p>
            </div>

            {/* Client and API Gateway */}
            <div className="grid grid-cols-3 items-center gap-2 text-center">

            <div className="rounded-xl border border-slate-500/60 bg-slate-800/70 p-3">
                <p className="text-2xl">⌨</p>
                <p className="mt-2 text-xs font-semibold text-white">Web Client</p>
            </div>

            <div className="text-2xl text-cyan-400">→</div>

            <div className="rounded-xl border border-sky-400/50 bg-sky-400/10 p-3">
                <p className="text-2xl">◇</p>
                <p className="mt-2 text-xs font-semibold text-white">API Gateway</p>
            </div>
        </div>

            <div className="py-3 text-center text-2xl text-cyan-400">↓</div>

            {/* Microservices */}
            <div className="rounded-2xl border border-cyan-400 bg-cyan-400/10 p-5 text-center shadow-lg shadow-cyan-500/10">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-300">
                Application Layer
            </p>
            <h3 className="mt-2 text-xl font-bold text-white">
                Microservices
            </h3>
            <p className="mt-1 text-sm text-slate-300">
                Java · Spring Boot
            </p>
            </div>

            <div className="py-3 text-center text-2xl text-cyan-400">↓</div>

            {/* Data and Messaging */}
            <div className="grid grid-cols-2 gap-3">

            <div className="rounded-xl border border-sky-400/40 bg-slate-800/70 p-3 text-center">
                <p className="text-lg text-sky-300">▤</p>
                <p className="mt-1 text-sm font-semibold text-white">PostgreSQL</p>
                <p className="text-xs text-slate-400">Database</p>
            </div>

            <div className="rounded-xl border border-sky-400/40 bg-slate-800/70 p-3 text-center">
                <p className="text-lg text-sky-300">⌘</p>
                <p className="mt-1 text-sm font-semibold text-white">Kafka</p>
                <p className="text-xs text-slate-400">Messaging</p>
            </div>

            <div className="rounded-xl border border-sky-400/40 bg-slate-800/70 p-3 text-center">
                <p className="text-lg text-sky-300">◈</p>
                <p className="mt-1 text-sm font-semibold text-white">Redis</p>
                <p className="text-xs text-slate-400">Caching</p>
            </div>

            <div className="rounded-xl border border-sky-400/40 bg-slate-800/70 p-3 text-center">
                <p className="text-lg text-sky-300">⌕</p>
                <p className="mt-1 text-sm font-semibold text-white">OpenSearch</p>
                <p className="text-xs text-slate-400">Search</p>
            </div>

            </div>

            {/* Infrastructure */}
            <div className="mt-5 rounded-xl border border-slate-500/50 bg-slate-800/60 p-4">
            <p className="mb-3 text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
                Container Infrastructure
            </p>

            <div className="flex flex-wrap justify-center gap-3">
                {["Docker", "Kubernetes", "ECS"].map((item) => (
                <span
                    key={item}
                    className="rounded-lg bg-sky-400/10 px-3 py-2 text-xs font-semibold text-sky-200"
                >
                    {item}
                </span>
                ))}
            </div>
        </div>
        </div>
        </div>

      </main>
    </section>
  );
}
