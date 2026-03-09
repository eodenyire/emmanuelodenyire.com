const skillCategories = [
  {
    category: "Data Engineering & ETL",
    icon: "⚙️",
    color: "cyan",
    skills: [
      { name: "Apache NiFi", level: 92 },
      { name: "Apache Kafka", level: 88 },
      { name: "Apache Airflow", level: 90 },
      { name: "Apache Spark", level: 90 },
      { name: "Apache Flink", level: 78 },
      { name: "dbt (Data Build Tool)", level: 80 },
    ],
  },
  {
    category: "Programming Languages",
    icon: "💻",
    color: "blue",
    skills: [
      { name: "Python (Advanced)", level: 95 },
      { name: "SQL", level: 93 },
      { name: "Shell Scripting", level: 82 },
      { name: "JavaScript", level: 72 },
      { name: "R", level: 70 },
      { name: "C", level: 65 },
    ],
  },
  {
    category: "Big Data & Distributed",
    icon: "🔥",
    color: "orange",
    skills: [
      { name: "Databricks", level: 85 },
      { name: "Hadoop Ecosystem", level: 82 },
      { name: "Apache Hive", level: 80 },
      { name: "Apache Doris", level: 72 },
      { name: "Kafka Streaming", level: 88 },
      { name: "Spark Streaming", level: 85 },
    ],
  },
  {
    category: "Cloud Platforms",
    icon: "☁️",
    color: "emerald",
    skills: [
      { name: "Microsoft Azure", level: 85 },
      { name: "AWS", level: 82 },
      { name: "Google Cloud Platform", level: 72 },
      { name: "Oracle Cloud", level: 68 },
      { name: "Docker / Kubernetes", level: 78 },
      { name: "Terraform", level: 70 },
    ],
  },
  {
    category: "Databases & Storage",
    icon: "🗄️",
    color: "violet",
    skills: [
      { name: "PostgreSQL / MySQL", level: 90 },
      { name: "Snowflake", level: 82 },
      { name: "MongoDB", level: 80 },
      { name: "Cassandra", level: 75 },
      { name: "Neo4j", level: 72 },
      { name: "Oracle / MSSQL", level: 78 },
    ],
  },
  {
    category: "Risk & Quantitative Finance",
    icon: "📈",
    color: "yellow",
    skills: [
      { name: "Model Risk Management", level: 92 },
      { name: "Basel Framework", level: 90 },
      { name: "Value at Risk (VaR)", level: 88 },
      { name: "Monte Carlo Simulations", level: 85 },
      { name: "Stochastic Modeling", level: 82 },
      { name: "Credit & Market Risk", level: 88 },
    ],
  },
];

const colorMap: Record<string, { bar: string; badge: string }> = {
  cyan: { bar: "bg-cyan-500", badge: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400" },
  blue: { bar: "bg-blue-500", badge: "bg-blue-500/10 border-blue-500/20 text-blue-400" },
  violet: { bar: "bg-violet-500", badge: "bg-violet-500/10 border-violet-500/20 text-violet-400" },
  emerald: { bar: "bg-emerald-500", badge: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" },
  orange: { bar: "bg-orange-500", badge: "bg-orange-500/10 border-orange-500/20 text-orange-400" },
  yellow: { bar: "bg-yellow-500", badge: "bg-yellow-500/10 border-yellow-500/20 text-yellow-400" },
};

const tools = [
  // ETL & Data Engineering
  "Apache NiFi", "Apache Kafka", "Apache Airflow", "Apache Spark", "Apache Flink",
  "Talend", "Informatica PowerCenter", "Azure Data Factory", "Azure Synapse",
  // Big Data
  "Databricks", "Hadoop", "Apache Hive", "Apache Doris", "dbt",
  // Cloud
  "AWS", "Microsoft Azure", "GCP", "Snowflake",
  // Programming
  "Python", "SQL", "R", "Shell Scripting", "JavaScript",
  // Databases
  "PostgreSQL", "MySQL", "MongoDB", "Cassandra", "Neo4j", "Redis", "Oracle",
  // BI & Visualization
  "Power BI", "Tableau", "Qlik Sense", "Apache Superset", "Grafana", "Prometheus",
  // DevOps
  "Docker", "Kubernetes", "Terraform", "Git", "CI/CD", "Azure DevOps",
  // ML & Analytics
  "Scikit-learn", "TensorFlow", "PyTorch", "Pandas", "NumPy", "Jupyter",
  // Governance
  "Apache Atlas", "Open Metadata",
];

const certifications = [
  { name: "AWS 8X Certified", detail: "Cloud Practitioner, Solutions Architect Prof, Security, ML, Database, Data Analytics, DevOps", color: "orange" },
  { name: "CompTIA 4X Certified", detail: "Data+, DataSys+, Network+, PenTest+", color: "red" },
  { name: "Cisco 4X Certified", detail: "DevNet Associate, CyberOps Associate, CCNA, CCNA Security", color: "blue" },
  { name: "Microsoft 4X Certified", detail: "AZ-305, AZ-400, MS-720, SC-100", color: "cyan" },
  { name: "Linux Foundation 4X", detail: "CTAD, PCA, LFCS, LFCT", color: "yellow" },
  { name: "IBM Technical Advocate", detail: "Cloud v3", color: "violet" },
  { name: "Oracle Certified", detail: "Autonomous Database Cloud 2022 Professional", color: "emerald" },
  { name: "Neo4j 2X Certified", detail: "Neo4j Certified Professional", color: "green" },
];

const certColorMap: Record<string, string> = {
  orange: "bg-orange-500/10 border-orange-500/20 text-orange-400",
  red: "bg-red-500/10 border-red-500/20 text-red-400",
  blue: "bg-blue-500/10 border-blue-500/20 text-blue-400",
  cyan: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400",
  yellow: "bg-yellow-500/10 border-yellow-500/20 text-yellow-400",
  violet: "bg-violet-500/10 border-violet-500/20 text-violet-400",
  emerald: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
  green: "bg-green-500/10 border-green-500/20 text-green-400",
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-cyan-400 text-sm">03.</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Skills & Technologies
          </h2>
          <div className="flex-1 h-px bg-slate-800" />
        </div>

        {/* Skill categories grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((cat) => {
            const colors = colorMap[cat.color];
            return (
              <div
                key={cat.category}
                className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 card-hover"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-2xl">{cat.icon}</span>
                  <h3 className="text-white font-semibold">{cat.category}</h3>
                </div>
                <div className="space-y-3">
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-slate-400 text-sm">{skill.name}</span>
                        <span className="text-slate-500 text-xs font-mono">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${colors.bar} rounded-full`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tools & Technologies cloud */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-8 mb-10">
          <h3 className="text-white font-semibold mb-6 text-center">
            Tools & Technologies I Work With
          </h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {tools.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-cyan-500/30 text-slate-400 hover:text-cyan-400 rounded-lg text-sm font-mono transition-all duration-200 cursor-default"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-8">
          <h3 className="text-white font-semibold mb-6 text-center flex items-center justify-center gap-2">
            <span>🏆</span> Active Certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className={`px-4 py-3 border rounded-lg ${certColorMap[cert.color]}`}
              >
                <div className="font-semibold text-sm">{cert.name}</div>
                <div className="text-xs opacity-75 mt-1">{cert.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
