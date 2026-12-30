"use client";

import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section className="hero">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-7">
          <p className="hero-tag">🚀 AI ENGINEER • PYTHON &amp; JAVA</p>

          <h1 className="hero-title">
            Hi, I&apos;m
            <br />
            <span className="gradient">Rajarajan M</span>
          </h1>

          <div className="hero-animation">
            <TypeAnimation
              sequence={[
                "Building Production AI Systems",
                2000,
                "AI Agents & Multi-Agent RAG",
                2000,
                "Python, Java & FastAPI Backends",
                2000,
                "LLM & Multimodal Applications",
                2000,
                "Docker & Cloud Deployment",
                2000,
              ]}
              speed={40}
              repeat={Infinity}
              cursor={true}
            />
          </div>

          <p className="hero-description">
            AI Engineer with hands-on experience building Generative AI systems,
            LLM Agents, and RAG pipelines using <b>Python</b>, <b>Java</b>,
            <b> LangChain</b>, <b>Llama-3</b>, <b>Gemini 2.5 Flash</b>,
            <b> FastAPI</b>, and <b>Docker</b>.
            <br />
            <br />
            💼 Software Developer Intern @ URL Factory &nbsp; • &nbsp;
            ✅ 40% Hallucination Reduction &nbsp; • &nbsp;
            🚀 4+ Production AI Systems
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn">
              🚀 View Projects
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              📄 View Resume
            </a>

            <a href="/resume.pdf" download className="btn">
              ⬇ Download Resume
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              💻 GitHub
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              💼 LinkedIn
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: AI SYSTEM ARCHITECTURE CARD */}
        <div className="lg:col-span-5">
          <div className="relative">
            {/* Ambient Cyan/Indigo Glow Behind Card */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-sky-500/30 via-blue-500/20 to-indigo-500/30 blur-2xl" />

            <div className="relative glass !p-0 overflow-hidden border border-sky-400/25">
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between px-5 py-3.5 bg-slate-950/80 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400">
                    ai_agent_pipeline.py
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Active
                </span>
              </div>

              {/* Code Content */}
              <div className="p-6 font-mono text-sm leading-relaxed text-slate-300 space-y-2">
                <p>
                  <span className="text-sky-400">class</span>{" "}
                  <span className="text-indigo-300 font-semibold">
                    AIEngineer
                  </span>
                  :
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">role</span> ={" "}
                  <span className="text-emerald-300">
                    &quot;Software Developer Intern&quot;
                  </span>
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">org</span> ={" "}
                  <span className="text-emerald-300">
                    &quot;URL Factory Pvt. Ltd.&quot;
                  </span>
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">languages</span> = [
                  <span className="text-amber-300">&quot;Python&quot;</span>,{" "}
                  <span className="text-amber-300">&quot;Java&quot;</span>,{" "}
                  <span className="text-amber-300">&quot;SQL&quot;</span>]
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">core_ai</span> = [
                  <span className="text-sky-300">&quot;Multi-Agent RAG&quot;</span>
                  , <span className="text-sky-300">&quot;LLM Agents&quot;</span>,{" "}
                  <span className="text-sky-300">&quot;Multimodal&quot;</span>]
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">validation_gate</span> ={" "}
                  <span className="text-purple-300">True</span>{" "}
                  <span className="text-slate-500"># -40% hallucinations</span>
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">latency</span> ={" "}
                  <span className="text-emerald-300">
                    &quot;&lt; 300ms QC | &lt; 3s RAG&quot;
                  </span>
                </p>
              </div>

              {/* Bottom Status Strip */}
              <div className="px-6 py-3.5 bg-sky-500/10 border-t border-white/10 flex flex-wrap justify-between items-center gap-2 text-xs text-slate-300">
                <span>⚡ FastAPI • Docker • LangChain</span>
                <span className="text-sky-400 font-semibold">
                  Salem, IN • Open to Remote
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

