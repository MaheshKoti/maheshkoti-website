
import Link from "next/link";

const projects = [
  {
    number: "01",
    category: "COMMERCE",
    title: "E-commerce Platform Modernization",
    description:
      "Exploring backend architecture for modern commerce platforms, including product catalog, inventory, cart, payment and order-management workflows.",
    workflow: [
      "Catalog Management",
      "Inventory Processing",
      "Cart & Checkout",
      "Payment Integration",
      "Order Management",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Microservices",
      "REST APIs",
      "AWS",
    ],
    href: "/portfolio/ecommerce-platform",
    icon: "shopping-cart",
  },
  {
    number: "02",
    category: "TESTING & AUTOMATION",
    title: "Service Testing Platform",
    description:
      "A backend-oriented platform focused on service testing workflows, test execution, validation and processing of test results.",
    workflow: [
      "Test Configuration",
      "Service Invocation",
      "Response Validation",
      "Result Processing",
    ],
    technologies: [
      "Java",
      "Backend Services",
      "API Testing",
      "Test Automation",
    ],
    href: "/portfolio/service-testing-platform",
    icon: "test-tube",
  },
  {
    number: "03",
    category: "FINTECH & ENTERPRISE",
    title: "Digital Tax Filing Platform",
    description:
      "Enterprise application workflows involving tax information processing, data validation and digital filing operations.",
    workflow: [
      "Information Collection",
      "Data Validation",
      "Tax Processing",
      "Filing Workflow",
    ],
    technologies: [
      "Java",
      "Enterprise Applications",
      "Backend Engineering",
      "Data Processing",
    ],
    href: "/portfolio/digital-tax-platform",
    icon: "receipt",
  },
  {
    number: "04",
    category: "EVENT-DRIVEN ARCHITECTURE",
    title: "Event-Driven Customer Journey Platform",
    description:
      "An event-driven backend system focused on consuming customer-related events and processing customer journey workflows asynchronously.",
    workflow: [
      "Event Consumption",
      "Event Processing",
      "Journey Orchestration",
      "Asynchronous Communication",
    ],
    technologies: [
      "Java",
      "Apache Kafka",
      "Event-Driven Architecture",
      "Microservices",
    ],
    href: "/portfolio/customer-journey-platform",
    icon: "workflow",
  },
];

export default function FeaturedProjects() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-14 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Featured Projects
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Engineering solutions through architecture.
          </h2>

          <p className="mt-5 text-lg leading-8 text-muted">
            A selection of engineering initiatives focused on
            backend systems, distributed processing and
            enterprise application workflows.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid gap-7 md:grid-cols-2">

          {projects.map((project) => (
            <article
              key={project.number}
              className="group rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl"
            >
              {/* Project Header */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-primary">
                  {project.number}
                </span>

                <span className="rounded-full bg-background px-3 py-1 text-xs font-semibold text-muted">
                  {project.category}
                </span>
              </div>

              {/* Title and Description */}
              <h3 className="mt-6 text-2xl font-bold text-foreground">
                {project.title}
              </h3>

              <p className="mt-4 leading-7 text-muted">
                {project.description}
              </p>

              {/* Workflow */}
              <div className="mt-7">
                <h4 className="mb-3 text-sm font-semibold text-foreground">
                  Architectural Workflow
                </h4>

                <div className="flex flex-wrap gap-2">
                  {project.workflow.map((step) => (
                    <span
                      key={step}
                      className="rounded-md bg-background px-3 py-2 text-xs font-medium text-foreground"
                    >
                      {step}
                    </span>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-border px-3 py-1.5 text-xs text-muted"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* Project Link */}
              <div className="mt-8 border-t border-border pt-5">
                <Link
                  href={project.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all group-hover:gap-3"
                >
                  Explore Architecture
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

            </article>
          ))}

        </div>
      </div>
    </section>
  );
}
