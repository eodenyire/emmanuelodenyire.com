const skillCategories = [
  {
    category: "Data Engineering",
    icon: "⚙️",
    color: "cyan",
    skills: [
      { name: "Apache Spark", level: 90 },
      { name: "Apache Kafka", level: 88 },
      { name: "Apache Airflow", level: 82 },
      { name: "dbt (Data Build Tool)", level: 78 },
      { name: "Apache Flink", level: 72 },
      { name: "Spring Boot", level: 75 },
    ],
  },
  {
    category: "Programming Languages",
    icon: "💻",
    color: "blue",
    skills: [
      { name: "Python", level: 95 },
      { name: "SQL", level: 92 },
      { name: "Java", level: 78 },
      { name: "Scala", level: 72 },
      { name: "JavaScript/TypeScript", level: 70 },
      { name: "Bash/Shell", level: 80 },
    ],
  },
  {
    category: "Data Science & ML",
    icon: "🤖",
    color: "violet",
    skills: [
      { name: "Machine Learning", level: 88 },
      { name: "Statistical Modeling", level: 85 },
      { name: "Risk Modeling", level: 90 },
      { name: "TensorFlow / PyTorch", level: 72 },
      { name: "Scikit-learn", level: 85 },
      { name: "Data Visualization", level: 82 },
    ],
  },
  {
    category: "Cloud & Infrastructure",
    icon: "☁️",
    color: "emerald",
    skills: [
      { name: "AWS", level: 78 },
      { name: "Google Cloud Platform", level: 72 },
      { name: "Docker / Kubernetes", level: 75 },
      { name: "Terraform", level: 65 },
      { name: "CI/CD Pipelines", level: 78 },
      { name: "Linux / Unix", level: 85 },
    ],
  },
  {
    category: "Databases & Storage",
    icon: "🗄️",
    color: "orange",
    skills: [
      { name: "PostgreSQL", level: 88 },
      { name: "MySQL", level: 85 },
      { name: "MongoDB", level: 78 },
      { name: "Redis", level: 72 },
      { name: "Elasticsearch", level: 70 },
      { name: "Data Warehousing", level: 85 },
    ],
  },
  {
    category: "FinTech & Domain",
    icon: "💰",
    color: "yellow",
    skills: [
      { name: "Risk Analytics", level: 92 },
      { name: "Model Risk Management", level: 90 },
      { name: "Open Banking / APIs", level: 82 },
      { name: "Financial Modeling", level: 85 },
      { name: "Regulatory Compliance", level: 80 },
      { name: "Credit Risk", level: 88 },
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
  "Apache Spark", "Apache Kafka", "Python", "SQL", "Java", "Scala",
  "TensorFlow", "PyTorch", "Scikit-learn", "PostgreSQL", "MongoDB",
  "Redis", "Docker", "Kubernetes", "AWS", "GCP", "Airflow", "dbt",
  "Elasticsearch", "Terraform", "Git", "Linux", "Spring Boot", "FastAPI",
  "Pandas", "NumPy", "Matplotlib", "Tableau", "Power BI", "Jupyter",
];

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
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-8">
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
      </div>
    </section>
  );
}
