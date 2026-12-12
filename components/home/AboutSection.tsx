
export default function AboutSection() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:items-center">

        {/* Introduction */}
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            About Me
          </p>

          <h2 className="text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            Engineering with a focus on simplicity,
            scalability and reliability.
          </h2>

          <p className="mt-6 leading-8 text-muted">
            I'm a software engineer with 10+ years of experience
            in the IT industry, primarily focused on Java backend
            engineering and enterprise application development.
          </p>

          <p className="mt-4 leading-8 text-muted">
            I enjoy translating complex business requirements
            into practical software solutions, developing
            reliable backend services and contributing to
            architectural decisions.
          </p>

          <p className="mt-4 leading-8 text-muted">
            My professional interests include distributed
            systems, system design, cloud technologies,
            performance optimization and continuous learning.
          </p>
        </div>

        {/* Engineering Principles */}
        <div className="grid gap-5">

          <div className="rounded-2xl border border-border bg-background p-7">
            <h3 className="text-xl font-bold text-foreground">
              Hands-on Engineering
            </h3>

            <p className="mt-3 leading-7 text-muted">
              Building, improving and maintaining backend
              applications with a focus on clean code,
              maintainability and reliability.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-background p-7">
            <h3 className="text-xl font-bold text-foreground">
              System Architecture
            </h3>

            <p className="mt-3 leading-7 text-muted">
              Understanding system requirements and designing
              scalable solutions using appropriate architectural
              patterns and technologies.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-background p-7">
            <h3 className="text-xl font-bold text-foreground">
              Continuous Learning
            </h3>

            <p className="mt-3 leading-7 text-muted">
              Exploring evolving technologies, strengthening
              engineering fundamentals and continuously
              improving problem-solving capabilities.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
