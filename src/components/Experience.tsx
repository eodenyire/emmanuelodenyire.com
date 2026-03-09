const experiences = [
  {
    title: "Risk Data Analytics & Model Risk Manager",
    company: "Equity Group Holdings PLC",
    location: "Nairobi, Kenya",
    period: "Dec 2025 – Present",
    type: "Full-time",
    description:
      "Lead the development and automation of risk data analytics dashboards and model risk management frameworks for one of Africa's largest financial institutions, integrating data from multiple internal and external systems.",
    highlights: [
      "Lead development and automation of risk data analytics dashboards integrating data from multiple internal and external systems using Power BI",
      "Evaluate, validate, and monitor models for business decisioning, regulatory compliance, and risk management under the Basel framework",
      "Develop and implement Model Risk Management frameworks, policies, and governance standards to ensure model integrity and regulatory compliance",
      "Build and maintain automated ETL and data integration pipelines leveraging SQL, Python, Airflow, ODI, OBIEE and Apache NiFi for model risk data workflows",
      "Lead a team of risk analysts ensuring continuous model monitoring, documentation, and stakeholder communication",
      "Provide strategic insights and recommendations to senior management on emerging risks and model performance",
    ],
    tech: ["Python", "Power BI", "Apache NiFi", "Apache Airflow", "SQL", "ODI", "OBIEE", "Basel Framework", "Risk Modeling"],
    logo: "🏦",
    current: true,
  },
  {
    title: "Senior Data Analytics Engineer",
    company: "Safaricom PLC",
    location: "Nairobi, Kenya",
    period: "Apr 2022 – Nov 2025",
    type: "Full-time",
    description:
      "Engineered and maintained data pipelines enabling seamless ETL workflows and integration with M-Pesa, Africa's leading mobile money platform. Integrated 30+ external partners and platforms supporting business-critical operations.",
    highlights: [
      "Integrated 30+ external partners and platforms with M-Pesa, supporting business-critical operations",
      "Automated workflows for unsubscribing inactive lines, accelerating line recycling by 80% and enabling reuse of over 100M lines",
      "Redesigned distributed ETL architecture reducing query latency by 80% and increasing throughput across 5TB+ daily datasets",
      "Contributed to Hadoop ecosystem administration, maintaining 99.9% uptime for critical workflows",
      "Deployed scalable data platforms using AWS EC2, S3, RDS, and Redshift",
      "Collaborated with data scientists to deploy ML pipelines for churn prediction and anomaly detection",
      "Led a team of interns and junior engineers in building scalable ETL pipelines with mentorship and code reviews",
    ],
    tech: ["Apache NiFi", "Apache Kafka", "Apache Spark", "Hadoop", "Python", "SQL", "AWS", "M-Pesa APIs", "ETL"],
    logo: "📡",
    current: false,
  },
  {
    title: "Public Service Intern – Data & ICT Division",
    company: "Kenya Development Corporation Limited",
    location: "Nairobi, Kenya",
    period: "Feb 2021 – Feb 2022",
    type: "Internship",
    description:
      "Developed and maintained ETL pipelines using Azure Data Factory and Talend, integrating Oracle and MSSQL into Azure Synapse Analytics. Supported migration of over 10 legacy systems to the cloud.",
    highlights: [
      "Developed ETL pipelines using Azure Data Factory and Talend, reducing data processing time by 40%",
      "Architected and deployed a scalable Snowflake data warehouse on Azure, decreasing query execution times by 50%",
      "Integrated Azure Synapse Analytics and Azure Stream Analytics for real-time analytics, increasing insights delivery speed by 60%",
      "Created interactive Power BI dashboards, leading to 35% increase in user engagement and self-service analytics adoption",
      "Optimized cloud resource allocation achieving 30% reduction in operational costs",
      "Implemented server replication strategies, safeguarding 3TB+ of critical data with near-zero loss risks",
    ],
    tech: ["Azure Data Factory", "Talend", "Azure Synapse Analytics", "Snowflake", "Power BI", "Oracle", "MSSQL"],
    logo: "🏛️",
    current: false,
  },
  {
    title: "Senior Staff Data Analytics Engineer",
    company: "Edutech Consultants & Technology Ltd",
    location: "Kenya",
    period: "Aug 2018 – Jan 2021",
    type: "Full-time",
    description:
      "Architected and deployed foundational data infrastructure from scratch, configuring and managing a diverse Big Data ecosystem. Orchestrated 10+ M&E systems for NGO programs and delivered BI consultancy to CBOs and SMEs.",
    highlights: [
      "Architected Big Data ecosystem including Apache Hadoop, Spark, Flink, Flume, Cassandra, ZooKeeper, and Kudu",
      "Orchestrated 10+ M&E systems for NGO programs using Apache Airflow, resulting in 50% faster reporting cycles",
      "Designed analytical data platforms leveraging relational and NoSQL databases with self-service dashboards via Apache Superset",
      "Provided BI and Strategic Consultancy contributing to 28 successful funding proposals",
      "Led 40+ Digital Transformation projects increasing client audience engagement by 65%",
      "Delivered insights from 45+ research reports through custom dashboards",
    ],
    tech: ["Apache Hadoop", "Apache Spark", "Apache Flink", "Apache NiFi", "Apache Airflow", "MongoDB", "PostgreSQL", "Apache Superset", "ODK", "KoboToolbox"],
    logo: "📊",
    current: false,
  },
  {
    title: "Head of ICT & Program Lead",
    company: "Mucho Mangoes Limited",
    location: "Taita-Taveta County, Kenya",
    period: "Feb 2017 – Jul 2018",
    type: "Full-time",
    description:
      "Trained 100K+ farmers through the '21st Century Digital Farmer Program' and built solar-powered ICT hubs. Engineered IoT systems and real-time data pipelines for agricultural operations.",
    highlights: [
      "Trained 100K+ farmers through digital literacy program, improving post-harvest handling by 50% and cutting produce waste by 35%",
      "Built and deployed solar-powered ICT hubs (30 laptops + Wi-Fi) enabling 500+ rural farmers to access digital training",
      "Developed custom ERP system integrated with Microsoft Dynamics, MySQL, and Azure Synapse, improving inventory visibility by 90%",
      "Engineered solar-powered IoT systems across 5 agro-sites, increasing drying consistency by 85% and reducing spoilage by 30%",
      "Implemented real-time pipelines via Apache NiFi and Spark Streaming processing 10K+ IoT sensor readings/day",
      "Automated 95% of ETL workflows using Apache Airflow and cron, ensuring 99.5% reporting reliability",
    ],
    tech: ["Apache NiFi", "Apache Airflow", "Spark Streaming", "Apache Flink", "Power BI", "IoT", "Microsoft Dynamics", "MySQL", "Azure Synapse"],
    logo: "🌿",
    current: false,
  },
  {
    title: "Technical Support Engineer",
    company: "Sote Hub",
    location: "Taita-Taveta County, Kenya",
    period: "Jun 2015 – Dec 2016",
    type: "Full-time",
    description:
      "Managed 300+ IT assets, deployed ERP in 28 schools, and trained 500+ SMEs. Built ETL pipelines integrating multiple databases and powered analytics for 800+ MSMEs.",
    highlights: [
      "Built ETL pipelines integrating MongoDB, Cassandra, Neo4j, and MySQL into Hive/Doris, cutting data latency by 45%",
      "Orchestrated 100+ ETL workflows using Apache Airflow and cron with fault-tolerant, event-driven operations",
      "Used Spark and Flink for distributed processing, boosting data throughput by 60%",
      "Delivered 20+ dashboards via Superset and Tableau, increasing data-driven decisions by 40%",
      "Co-led KIEP SKIES project supporting 40 startups (Kshs.70M in grants), driving 10%+ annual revenue growth",
      "Trained 250 youth and women across 25 counties via No Code program",
    ],
    tech: ["Apache Airflow", "Apache Spark", "Apache Flink", "dbt", "Apache Atlas", "Databricks", "Azure", "Superset", "Tableau", "MongoDB", "Cassandra", "Neo4j"],
    logo: "🔧",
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
