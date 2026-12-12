
const skillGroups = [
  {
    number: "01",
    title: "Backend Engineering",
    description:
      "Building reliable, scalable backend services and APIs.",
    skills: [
      "Java 8 / 11 / 17 / 21",
      "Spring Boot",
      "Spring Framework",
      "Microservices",
      "REST APIs",
      "Hibernate / JPA",
    ],
  },
  {
    number: "02",
    title: "Data & Messaging",
    description:
      "Working with databases, distributed messaging and search.",
    skills: [
      "PostgreSQL",
      "MySQL",
      "Apache Kafka",
      "Redis",
      "MongoDB",
      "OpenSearch",
    ],
  },
  {
    number: "03",
    title: "Cloud & Infrastructure",
    description:
      "Deploying and operating cloud-native applications.",
    skills: [
      "AWS",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "GitHub Actions",
    ],
  },
  {
    number: "04",
    title: "Software Engineering & Architecture",
    description:
      "Applying engineering principles to design maintainable systems.",
    skills: [
      "System Design",
      "Design Patterns",
      "SOLID Principles",
      "OOP",
      "Multithreading",
      "Performance Optimization",
      "JUnit",
      "Mockito",
    ],
  },
];

export default function SkillsSection() {
  return (
    <section className="bg-background px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Technical Capabilities
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Engineering skills built through experience.
          </h2>

          <p className="mt-5 text-lg leading-8 text-muted">
            My technical expertise spans backend engineering,
            distributed systems, cloud infrastructure and
            software architecture.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.number}
              className="rounded-2xl border border-border bg-surface p-8 transition-shadow hover:shadow-lg"
            >
              <p className="mb-4 text-sm font-bold text-primary">
                {group.number}
              </p>

              <h3 className="text-xl font-bold text-foreground">
                {group.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-muted">
                {group.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-background px-3 py-2 text-sm font-medium text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
