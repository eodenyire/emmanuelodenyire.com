export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-cyan-400 text-sm">01.</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">About Me</h2>
          <div className="flex-1 h-px bg-slate-800" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Text content */}
          <div className="space-y-6">
            <p className="text-slate-400 leading-relaxed text-base sm:text-lg">
              I&apos;m <span className="text-white font-semibold">Emmanuel Odenyire Anyira</span>,
              an Advanced Risk Data Analytics &amp; Model Risk Manager with deep technical roots in
              Data Engineering and Systems Design based in{" "}
              <span className="text-cyan-400">Nairobi, Kenya</span>. I currently
              serve as the{" "}
              <span className="text-white font-semibold">
                Risk Data Analytics &amp; Model Risk Manager
              </span>{" "}
              at{" "}
              <span className="text-cyan-400 font-semibold">
                Equity Group Holdings PLC
              </span>
              , one of Africa&apos;s leading financial institutions.
            </p>

            <p className="text-slate-400 leading-relaxed">
              I have extensive expertise in architecting high-performance ETL pipelines and
              regulatory data frameworks using{" "}
              <span className="text-white font-semibold">
                Apache NiFi, Kafka, Databricks, Spark, and Python
              </span>
              . I bridge the gap between complex technical infrastructure and financial risk
              management, building scalable systems that drive compliance (Basel), model
              governance, and enterprise-wide decision-making.
            </p>

            <p className="text-slate-400 leading-relaxed">
              My passion lies at the intersection of{" "}
              <span className="text-cyan-400">big data engineering</span>,{" "}
              <span className="text-cyan-400">financial technology</span>, and{" "}
              <span className="text-cyan-400">quantitative risk analytics</span>. I build
              scalable data pipelines, real-time streaming systems, and
              data-driven solutions that power Africa&apos;s financial ecosystem.
            </p>

            <p className="text-slate-400 leading-relaxed">
              Beyond my day job, I&apos;m an active open-source contributor with
              over{" "}
              <span className="text-white font-semibold">1,900+ repositories</span>{" "}
              on GitHub, working on projects ranging from banking core systems
              to cross-border financial rails and enterprise AI solutions.
            </p>

            {/* Quick facts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {[
                { label: "Location", value: "Nairobi, Kenya 🇰🇪" },
                { label: "Current Role", value: "Risk Data Analytics Manager" },
                { label: "Phone", value: "+254716478835" },
                { label: "Email", value: "eodenyire@gmail.com" },
                { label: "Status", value: "Open to Opportunities ✅" },
                { label: "GitHub", value: "@eodenyire" },
              ].map((fact) => (
                <div key={fact.label} className="flex gap-2">
                  <span className="text-cyan-400 font-mono text-sm shrink-0">▸</span>
                  <div>
                    <span className="text-slate-500 text-sm">{fact.label}: </span>
                    <span className="text-slate-300 text-sm">{fact.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Education & Certifications */}
          <div className="space-y-6">
            {/* Education */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <span className="text-cyan-400">🎓</span> Education
              </h3>
              <div className="space-y-4">
                <div className="border-l-2 border-cyan-500/50 pl-4">
                  <div className="text-white font-medium text-sm">
                    MSc Financial Engineering
                  </div>
                  <div className="text-cyan-400 text-sm">
                    WorldQuant University
                  </div>
                  <div className="text-slate-500 text-xs mt-1">
                    2025 – 2026 · Stochastic Modeling, Monte Carlo, Algorithmic Trading
                  </div>
                </div>
                <div className="border-l-2 border-cyan-500/30 pl-4">
                  <div className="text-white font-medium text-sm">
                    MSc Data Science
                  </div>
                  <div className="text-cyan-400 text-sm">
                    The Cooperative University of Kenya
                  </div>
                  <div className="text-slate-500 text-xs mt-1">
                    2024 – 2026 · Thesis: ML-Driven Alpha Model for NSE
                  </div>
                </div>
                <div className="border-l-2 border-slate-700 pl-4">
                  <div className="text-white font-medium text-sm">
                    BSc Informatics
                  </div>
                  <div className="text-slate-400 text-sm">
                    Moi University
                  </div>
                  <div className="text-slate-500 text-xs mt-1">2011 – 2014 · Completed</div>
                </div>
              </div>
            </div>

            {/* Key Focus Areas */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <span className="text-cyan-400">🎯</span> Key Focus Areas
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Risk Analytics",
                  "Data Engineering",
                  "Machine Learning",
                  "FinTech",
                  "Big Data",
                  "Real-time Streaming",
                  "Model Risk Management",
                  "Quantitative Finance",
                  "Data Architecture",
                  "Open Banking",
                  "Basel Framework",
                  "Algorithmic Trading",
                ].map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-full text-xs font-medium"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <span className="text-cyan-400">🔗</span> Connect With Me
              </h3>
              <div className="space-y-3">
                {[
                  {
                    platform: "GitHub",
                    handle: "@eodenyire",
                    url: "https://github.com/eodenyire",
                    icon: "M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z",
                  },
                  {
                    platform: "Twitter / X",
                    handle: "@odenyire",
                    url: "https://twitter.com/odenyire",
                    icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 5.867zm-1.161 17.52h1.833L7.084 4.126H5.117z",
                  },
                  {
                    platform: "LinkedIn",
                    handle: "Emmanuel Odenyire Anyira",
                    url: "https://linkedin.com/in/emmanuelodenyire",
                    icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
                  },
                ].map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-slate-400 hover:text-cyan-400 transition-colors group"
                  >
                    <svg
                      className="w-4 h-4 shrink-0"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d={social.icon} />
                    </svg>
                    <span className="text-sm">
                      <span className="text-slate-500">{social.platform}: </span>
                      <span className="group-hover:text-cyan-400 transition-colors">
                        {social.handle}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
