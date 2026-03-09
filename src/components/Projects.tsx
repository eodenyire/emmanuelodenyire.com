const projects = [
  {
    name: "Wekeza Bank Core",
    description:
      "A comprehensive, high-performance sandbox for mastering the fundamentals of banking core systems. Provides a complete banking infrastructure simulation for learning and development.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "Docker", "Microservices"],
    github: "https://github.com/eodenyire/Wekeza",
    category: "FinTech",
    icon: "🏦",
    featured: true,
  },
  {
    name: "WekezaGlobal",
    description:
      "Africa's Cross-Border Financial Rail — a platform enabling seamless cross-border financial transactions across African markets, addressing the continent's financial connectivity challenges.",
    tech: ["Python", "Apache Kafka", "REST APIs", "Financial Rails", "Microservices"],
    github: "https://github.com/eodenyire/WekezaGlobal",
    category: "FinTech",
    icon: "🌍",
    featured: true,
  },
  {
    name: "WekezaEnterpriseBrain",
    description:
      "A real-time decision engine for enterprise financial operations. Processes complex business rules and makes intelligent decisions at scale for banking and financial services.",
    tech: ["Python", "Apache Spark", "Machine Learning", "Real-time Processing", "Decision Engine"],
    github: "https://github.com/eodenyire/WekezaEnterpriseBrain",
    category: "AI/ML",
    icon: "🧠",
    featured: true,
  },
  {
    name: "Data Stream Development",
    description:
      "Implementation of data stream development patterns using Apache Spark, Kafka, and Spring Boot. Based on Packt Publishing's comprehensive guide to real-time data streaming.",
    tech: ["Apache Spark", "Apache Kafka", "Spring Boot", "Java", "Streaming"],
    github: "https://github.com/eodenyire/-Data-Stream-Development-with-Apache-Spark-Kafka-and-Spring-Boot",
    category: "Data Engineering",
    icon: "⚡",
    featured: true,
  },
  {
    name: "WekezaOpenBanking",
    description:
      "A developer ecosystem for open banking — enabling third-party developers to build applications and services around financial institutions through standardized APIs.",
    tech: ["REST APIs", "OAuth 2.0", "OpenAPI", "Node.js", "Financial APIs"],
    github: "https://github.com/eodenyire/WekezaOpenBanking",
    category: "FinTech",
    icon: "🔓",
    featured: false,
  },
  {
    name: "LearnDataScienceWithEmmanuel",
    description:
      "An educational repository for learning data science concepts, techniques, and practical applications. Covers everything from fundamentals to advanced machine learning.",
    tech: ["Python", "Jupyter", "Pandas", "Scikit-learn", "Data Science"],
    github: "https://github.com/eodenyire/LearnDataScienceWithEmmanuelOdenyire",
    category: "Education",
    icon: "📚",
    featured: false,
  },
  {
    name: "WekezaCRM",
    description:
      "Customer Relationship Management system tailored for financial services, enabling banks and financial institutions to manage customer relationships and interactions effectively.",
    tech: ["Python", "Django", "PostgreSQL", "REST APIs", "CRM"],
    github: "https://github.com/eodenyire/WekezaCRM",
    category: "FinTech",
    icon: "👥",
    featured: false,
  },
  {
    name: "GetPesa",
    description:
      "A financial technology solution focused on mobile money and payment processing for the African market, enabling seamless digital financial transactions.",
    tech: ["Python", "Mobile APIs", "Payment Processing", "FinTech"],
    github: "https://github.com/eodenyire/GetPesa",
    category: "FinTech",
    icon: "💳",
    featured: false,
  },
  {
    name: "DataScienceProjects",
    description:
      "A collection of data science projects showcasing various machine learning, statistical analysis, and data visualization techniques applied to real-world problems.",
    tech: ["Python", "Machine Learning", "Data Analysis", "Visualization"],
    github: "https://github.com/eodenyire/DataScienceProjects",
    category: "Data Science",
    icon: "📊",
    featured: false,
  },
];

const categoryColors: Record<string, string> = {
  FinTech: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400",
  "AI/ML": "bg-violet-500/10 border-violet-500/20 text-violet-400",
  "Data Engineering": "bg-blue-500/10 border-blue-500/20 text-blue-400",
  Education: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
  "Data Science": "bg-orange-500/10 border-orange-500/20 text-orange-400",
};

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 relative bg-slate-900/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-cyan-400 text-sm">04.</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Featured Projects
          </h2>
          <div className="flex-1 h-px bg-slate-800" />
        </div>

        {/* Featured projects */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {featured.map((project) => (
            <div
              key={project.name}
              className="bg-slate-900/50 border border-slate-800 hover:border-cyan-500/30 rounded-xl p-6 card-hover group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{project.icon}</span>
                  <div>
                    <h3 className="text-white font-semibold group-hover:text-cyan-400 transition-colors">
                      {project.name}
                    </h3>
                    <span
                      className={`inline-block px-2 py-0.5 border rounded-full text-xs font-medium mt-1 ${
                        categoryColors[project.category] ||
                        "bg-slate-700 text-slate-400"
                      }`}
                    >
                      {project.category}
                    </span>
                  </div>
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-cyan-400 transition-colors"
                  aria-label={`View ${project.name} on GitHub`}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-1 bg-slate-800 text-slate-500 text-xs rounded font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Other projects */}
        <h3 className="text-white font-semibold mb-6 text-center text-lg">
          Other Notable Projects
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {others.map((project) => (
            <div
              key={project.name}
              className="bg-slate-900/50 border border-slate-800 hover:border-slate-700 rounded-xl p-5 card-hover group"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-2xl">{project.icon}</span>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-cyan-400 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
              </div>
              <h4 className="text-white font-medium text-sm mb-2 group-hover:text-cyan-400 transition-colors">
                {project.name}
              </h4>
              <p className="text-slate-500 text-xs leading-relaxed mb-3 line-clamp-3">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1">
                {project.tech.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="px-1.5 py-0.5 bg-slate-800 text-slate-500 text-xs rounded font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center">
          <a
            href="https://github.com/eodenyire"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 rounded-lg transition-all duration-200 font-medium"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            View All 1,900+ Repositories on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
