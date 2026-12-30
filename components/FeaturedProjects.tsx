import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "⚖️ Legal Multi-Agent RAG System",
    image: "/project-images/legal_ai_home.png",
    description:
      "Multi-agent RAG pipeline for Indian legal Q&A with a citation-validation agent that verifies retrieved evidence before response generation.",
    tech: ["Llama-3", "LangChain", "FAISS", "ChromaDB", "Gradio"],
    impact: "40% Hallucination Reduction • <3s Response",
    github: "https://github.com/RajaRajan71/LegalAI-app",
    demo: "https://huggingface.co",
  },
  {
    title: "🖐️ Fingerprint Quality Assessment Gate",
    image: "/project-images/fingerprint_home.png",
    description:
      "Real-time biometric quality pipeline for contactless smartphone fingerprints using 5 weighted metrics, CLAHE contrast boosting, and PDF QC reports.",
    tech: ["Python", "OpenCV", "Gabor Filters", "Streamlit", "ReportLab"],
    impact: "<300ms End-to-End • 0–100 Composite Score",
    github: "https://github.com",
    demo: "https://streamlit.app",
  },
  {
    title: "🖼️ Palludagam Multimodal AI",
    image: "/project-images/multimodal_home.png",
    description:
      "Containerized multimodal generative AI platform processing Image, PDF, and Audio inputs using Gemini 2.5 Flash and Docker Hub releases.",
    tech: ["Gemini 2.5 Flash", "Python", "Docker", "Streamlit"],
    impact: "40% Smaller Docker Image • Multi-Input AI",
    github: "https://github.com/RajaRajan71/multimodel_APP",
    demo: "https://streamlit.app",
  },
  {
    title: "🎯 Ad-to-LP Personalizer",
    image: "/project-images/ad_to_lp_home.png",
    description:
      "Generative AI system that dynamically creates personalized landing pages matched to advertisement creatives using prompt engineering.",
    tech: ["LLM", "Prompt Engineering", "Python"],
    impact: "Dynamic Ad-to-Page Message Match",
    github: "https://github.com/RajaRajan71/Ad-to-LP-Personalizer",
  },
  {
    title: "🤖 GPT-2 Fine-Tuning & Deployment",
    image: "/project-images/gpt2_home.png",
    description:
      "Fine-tuned GPT-2 on a custom domain dataset with a custom tokenizer and deployed an interactive real-time Streamlit inference app.",
    tech: ["GPT-2", "Hugging Face", "Transformers", "Streamlit"],
    impact: "~30% Better Text Generation in 5 Epochs",
    github: "https://github.com/RajaRajan71/final-project--guvi_llm",
    demo: "https://huggingface.co",
  },
];

export default function FeaturedProjects() {
  return (
    <section id="projects">
      <h2 className="title gradient text-center">Selected AI Projects</h2>

      <p className="subtitle text-center max-w-3xl mx-auto">
        Production-ready AI applications spanning Multi-Agent RAG, Biometric
        Computer Vision, Multimodal LLMs, and Fine-Tuned Transformers.
      </p>

      <div className="cards mt-12">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
