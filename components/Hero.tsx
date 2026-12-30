"use client";

import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        {/* LEFT */}
        <div className="hero-content">
          <p className="hero-tag">
            🚀 AI ENGINEER • PYTHON & JAVA
          </p>

          <h1 className="hero-title">
            Hi, I'm
            <br />
            <span className="gradient">
              Rajarajan M
            </span>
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

            <a
              href="/resume.pdf"
              download
              className="btn"
            >
              ⬇ Download Resume
            </a>

            <a
              href="https://github.com/RajaRajan71"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              💻 GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/rajarajan-m-ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              💼 LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
