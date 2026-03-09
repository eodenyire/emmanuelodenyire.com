const experiences = [
  {
    title: "Advanced Risk Data Analytics and Model Risks Manager",
    company: "Equity Group Holdings PLC",
    location: "Nairobi, Kenya",
    period: "Current",
    type: "Full-time",
    description:
      "Leading advanced risk data analytics and model risk management for one of Africa's largest financial institutions. Responsible for building and maintaining risk models, data pipelines, and analytics infrastructure that supports critical business decisions across the Equity Group ecosystem.",
    highlights: [
      "Manage model risk frameworks and validation processes for credit, market, and operational risk models",
      "Design and implement scalable data pipelines for real-time risk monitoring and reporting",
      "Lead cross-functional teams to deliver data-driven risk insights to senior leadership",
      "Develop advanced analytics solutions using machine learning for predictive risk assessment",
      "Oversee data governance and quality standards for risk data assets",
    ],
    tech: ["Python", "Apache Spark", "SQL", "Machine Learning", "Risk Modeling", "Data Pipelines"],
    logo: "🏦",
    current: true,
  },
  {
    title: "Senior Data Engineer",
    company: "Equity Group Holdings PLC",
    location: "Nairobi, Kenya",
    period: "Previous",
    type: "Full-time",
    description:
      "Built and maintained enterprise-scale data engineering infrastructure supporting millions of transactions across the Equity Group's pan-African operations.",
    highlights: [
      "Architected real-time data streaming pipelines using Apache Kafka and Spark",
      "Designed data warehouse solutions for financial reporting and analytics",
      "Implemented ETL/ELT processes for data integration across multiple banking systems",
      "Collaborated with data science teams to productionize ML models",
    ],
    tech: ["Apache Kafka", "Apache Spark", "Python", "SQL", "Data Warehousing", "ETL"],
    logo: "⚡",
    current: false,
  },
  {
    title: "Data Engineer & Analytics Professional",
    company: "Financial Services Industry",
    location: "Kenya",
    period: "Earlier Career",
    type: "Full-time",
    description:
      "Progressive career in data engineering and analytics within Kenya's financial services sector, building expertise in big data technologies and financial data systems.",
    highlights: [
      "Developed data integration solutions for banking and financial applications",
      "Built analytics dashboards and reporting systems for business intelligence",
      "Implemented data quality frameworks and monitoring systems",
      "Contributed to digital transformation initiatives in financial services",
    ],
    tech: ["Python", "SQL", "Data Analytics", "Business Intelligence", "Financial Systems"],
    logo: "📊",
    current: false,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-slate-900/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-cyan-400 text-sm">02.</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Work Experience
          </h2>
          <div className="flex-1 h-px bg-slate-800" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-slate-700 to-transparent hidden sm:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative sm:pl-16">
                {/* Timeline dot */}
                <div
                  className={`absolute left-4 top-6 w-5 h-5 rounded-full border-2 hidden sm:flex items-center justify-center ${
                    exp.current
                      ? "border-cyan-400 bg-cyan-400/20"
                      : "border-slate-600 bg-slate-800"
                  }`}
                >
                  {exp.current && (
                    <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  )}
                </div>

                {/* Card */}
                <div
                  className={`bg-slate-900/50 border rounded-xl p-6 card-hover ${
                    exp.current
                      ? "border-cyan-500/30 shadow-lg shadow-cyan-500/5"
                      : "border-slate-800"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                    <div className="flex items-start gap-4">
                      <span className="text-3xl">{exp.logo}</span>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-white font-semibold text-lg leading-tight">
                            {exp.title}
                          </h3>
                          {exp.current && (
                            <span className="px-2 py-0.5 bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs rounded-full font-medium">
                              Current
                            </span>
                          )}
                        </div>
                        <div className="text-cyan-400 font-medium mt-1">
                          {exp.company}
                        </div>
                        <div className="text-slate-500 text-sm mt-0.5">
                          {exp.location} · {exp.type}
                        </div>
                      </div>
                    </div>
                    <div className="text-slate-500 text-sm font-mono shrink-0">
                      {exp.period}
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  <ul className="space-y-2 mb-4">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex gap-2 text-sm text-slate-400">
                        <span className="text-cyan-400 shrink-0 mt-0.5">▸</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-1 bg-slate-800 text-slate-400 text-xs rounded font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
