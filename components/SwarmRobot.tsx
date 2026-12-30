"use client";

import { useState } from "react";

const skillNodes = [
  {
    id: "head",
    label: "LLMs & Reasoning Core",
    tech: "Llama-3 • Gemini 2.5 Flash • GPT-2 Fine-Tuning",
    detail: "Prompt engineering, custom tokenization & hallucination gating",
    cx: 200,
    cy: 68,
  },
  {
    id: "core",
    label: "Multi-Agent RAG Engine",
    tech: "LangChain • LlamaIndex • FAISS • ChromaDB",
    detail: "Autonomous citation validation with <3s retrieval latency",
    cx: 200,
    cy: 155,
  },
  {
    id: "leftArm",
    label: "Python & Vision Pipelines",
    tech: "Python • FastAPI • PyTorch • OpenCV • Meta APIs",
    detail: "<300ms biometric QC gate & automated Instagram workflows",
    cx: 112,
    cy: 165,
  },
  {
    id: "rightArm",
    label: "Java & Enterprise Agents",
    tech: "Java • Zea CRM Lite • AI Lead Scoring Agent",
    detail: "Multi-business workspaces & Hot/Warm/Cold lead classification",
    cx: 288,
    cy: 165,
  },
  {
    id: "base",
    label: "Cloud & MLOps Deployment",
    tech: "Docker • Docker Hub • CI/CD • Streamlit • Gradio",
    detail: "40% smaller slim containers & reproducible cloud releases",
    cx: 200,
    cy: 265,
  },
];

export default function SwarmRobot() {
  const [active, setActive] = useState(skillNodes[1]);

  return (
    <div className="relative flex flex-col items-center">
      {/* Ambient Cyan/Indigo Swarm Aura */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-sky-500/20 via-indigo-500/15 to-transparent blur-2xl pointer-events-none" />

      <div className="relative w-full glass !p-5 border border-sky-400/25 overflow-hidden">
        {/* Top Status Header */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-3 border-b border-white/10">
          <span className="text-sky-400 font-semibold">
            // SWARM_UNIT_01 • UNIFIED STACK
          </span>
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            ASSEMBLED
          </span>
        </div>

        {/* Futuristic Modular Swarm Robot SVG */}
        <div className="relative my-2 flex justify-center">
          <svg
            viewBox="0 0 400 330"
            className="w-full max-w-[340px] h-auto drop-shadow-[0_0_25px_rgba(56,189,248,0.28)]"
          >
            <defs>
              <linearGradient id="armorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#818cf8" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#c084fc" stopOpacity="0.85" />
              </linearGradient>
              <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Floating Swarm Micro-Units Converging Around Robot */}
            <g className="animate-pulse" fill="#38bdf8" opacity="0.6">
              <polygon points="48,55 56,50 64,55 64,65 56,70 48,65" />
              <polygon points="336,48 344,43 352,48 352,58 344,63 336,58" />
              <polygon points="36,215 44,210 52,215 52,225 44,230 36,225" />
              <polygon points="348,225 356,220 364,225 364,235 356,240 348,235" />
              <circle cx="85" cy="95" r="3" />
              <circle cx="315" cy="100" r="3" />
              <circle cx="75" cy="270" r="2.5" />
              <circle cx="325" cy="275" r="2.5" />
            </g>

            {/* Energy Connector Lines */}
            <g stroke="url(#armorGrad)" strokeWidth="2" opacity="0.55">
              <line x1="200" y1="92" x2="200" y2="115" />
              <line x1="150" y1="135" x2="112" y2="155" />
              <line x1="250" y1="135" x2="288" y2="155" />
              <line x1="200" y1="195" x2="200" y2="230" />
              <line x1="175" y1="230" x2="158" y2="305" />
              <line x1="225" y1="230" x2="242" y2="305" />
            </g>

            {/* Helmet / Head Assembly */}
            <polygon
              points="172,44 200,32 228,44 224,84 200,94 176,84"
              fill="rgba(15,23,42,0.9)"
              stroke="url(#armorGrad)"
              strokeWidth="2.5"
            />
            {/* Glowing Visor */}
            <rect
              x="181"
              y="58"
              width="38"
              height="8"
              rx="4"
              fill="#38bdf8"
            />

            {/* Chest Armor / Modular Torso */}
            <polygon
              points="146,112 200,102 254,112 242,198 200,214 158,198"
              fill="rgba(15,23,42,0.88)"
              stroke="url(#armorGrad)"
              strokeWidth="2.5"
            />
            <circle cx="200" cy="155" r="34" fill="url(#coreGlow)" />

            {/* Left Modular Arm (Python / Vision) */}
            <polygon
              points="136,118 102,146 92,205 114,212 126,162"
              fill="rgba(15,23,42,0.88)"
              stroke="url(#armorGrad)"
              strokeWidth="2"
            />

            {/* Right Modular Arm (Java / Agents) */}
            <polygon
              points="264,118 298,146 308,205 286,212 274,162"
              fill="rgba(15,23,42,0.88)"
              stroke="url(#armorGrad)"
              strokeWidth="2"
            />

            {/* Pelvis & Cyber Legs (Deployment / Infra) */}
            <polygon
              points="166,214 234,214 224,242 176,242"
              fill="rgba(15,23,42,0.9)"
              stroke="url(#armorGrad)"
              strokeWidth="2"
            />
            <polygon
              points="168,246 190,246 182,312 150,312"
              fill="rgba(15,23,42,0.88)"
              stroke="url(#armorGrad)"
              strokeWidth="2"
            />
            <polygon
              points="210,246 232,246 250,312 218,312"
              fill="rgba(15,23,42,0.88)"
              stroke="url(#armorGrad)"
              strokeWidth="2"
            />

            {/* Interactive Skill Hotspots on the Robot */}
            {skillNodes.map((node) => {
              const isSelected = active.id === node.id;
              return (
                <g
                  key={node.id}
                  onClick={() => setActive(node)}
                  onMouseEnter={() => setActive(node)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={isSelected ? 18 : 13}
                    fill={isSelected ? "rgba(56,189,248,0.28)" : "rgba(129,140,248,0.18)"}
                    stroke={isSelected ? "#38bdf8" : "#818cf8"}
                    strokeWidth="2"
                  />
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={isSelected ? 6 : 4.5}
                    fill={isSelected ? "#ffffff" : "#38bdf8"}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Live Holographic Skill Readout Box */}
        <div className="rounded-xl bg-slate-950/85 border border-sky-400/30 p-4 transition-all">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-sky-400">
              {active.label}
            </span>
            <span className="text-[11px] font-mono text-slate-500">
              Click / Hover nodes
            </span>
          </div>
          <p className="text-sm font-bold text-white mt-1">{active.tech}</p>
          <p className="text-xs text-slate-400 mt-1">{active.detail}</p>
        </div>
      </div>
    </div>
  );
}
