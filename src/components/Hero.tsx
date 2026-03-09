"use client";

import { useEffect, useState } from "react";

const roles = [
  "Risk Data Analytics & Model Risk Manager",
  "Data Engineer & Architect",
  "MSc Financial Engineering Candidate",
  "Quantitative Finance Specialist",
  "FinTech Innovator & Open Source Contributor",
];

type TypewriterState = {
  roleIndex: number;
  displayed: string;
  isDeleting: boolean;
};

export default function Hero() {
  const [state, setState] = useState<TypewriterState>({
    roleIndex: 0,
    displayed: "",
    isDeleting: false,
  });

  useEffect(() => {
    const { roleIndex, displayed, isDeleting } = state;
    const current = roles[roleIndex];

    let delay: number;
    let nextState: TypewriterState;

    if (!isDeleting && displayed.length < current.length) {
      delay = 60;
      nextState = { ...state, displayed: current.slice(0, displayed.length + 1) };
    } else if (!isDeleting && displayed.length === current.length) {
      delay = 2000;
      nextState = { ...state, isDeleting: true };
    } else if (isDeleting && displayed.length > 0) {
      delay = 30;
      nextState = { ...state, displayed: current.slice(0, displayed.length - 1) };
    } else {
      delay = 100;
      nextState = {
        roleIndex: (roleIndex + 1) % roles.length,
        displayed: "",
        isDeleting: false,
      };
    }

    const timeout = setTimeout(() => setState(nextState), delay);
    return () => clearTimeout(timeout);
  }, [state]);

  const { displayed } = state;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-violet-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Avatar */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-cyan-500/50 glow">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://avatars.githubusercontent.com/u/61192633?v=4"
                alt="Emmanuel Odenyire Anyira"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-slate-950" title="Available for opportunities" />
          </div>
        </div>

        {/* Greeting */}
        <p className="font-mono text-cyan-400 text-sm sm:text-base mb-4 tracking-widest uppercase">
          Hello, World! I&apos;m
        </p>

        {/* Name */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          <span className="text-white">Emmanuel </span>
          <span className="gradient-text">Odenyire Anyira</span>
        </h1>

        {/* Typewriter role */}
        <div className="h-10 flex items-center justify-center mb-8">
          <p className="font-mono text-lg sm:text-xl text-slate-300">
            <span className="text-cyan-400">&gt; </span>
            {displayed}
            <span className="cursor-blink text-cyan-400">|</span>
          </p>
        </div>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-slate-400 text-base sm:text-lg leading-relaxed mb-10">
          Risk Data Analytics &amp; Model Risk Manager at{" "}
          <span className="text-cyan-400 font-semibold">
            Equity Group Holdings PLC
          </span>
          . Building Africa&apos;s financial future through data-driven insights,
          scalable ETL pipelines, and innovative FinTech solutions from{" "}
          <span className="text-slate-300">Nairobi, Kenya 🇰🇪</span>.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#contact"
            className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-cyan-500/25 text-sm sm:text-base"
          >
            Get In Touch
          </a>
          <a
            href="#projects"
            className="px-8 py-3 border border-slate-600 hover:border-cyan-500 text-slate-300 hover:text-cyan-400 font-semibold rounded-lg transition-all duration-200 text-sm sm:text-base"
          >
            View My Work
          </a>
          <a
            href="https://github.com/eodenyire"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-slate-600 hover:border-slate-400 text-slate-400 hover:text-slate-200 font-semibold rounded-lg transition-all duration-200 flex items-center gap-2 text-sm sm:text-base"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            GitHub
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[
            { value: "1900+", label: "Repositories" },
            { value: "10+", label: "Years Experience" },
            { value: "30+", label: "Certifications" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-cyan-400">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-500 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-slate-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
