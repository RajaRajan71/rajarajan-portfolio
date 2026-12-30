const skills = [
  "Python",
  "Java",
  "SQL",
  "FastAPI",
  "REST APIs",
  "Meta APIs",
  "LangChain",
  "LlamaIndex",
  "Llama 3",
  "Gemini 2.5 Flash",
  "AI Agents",
  "RAG Pipelines",
  "Prompt Engineering",
  "LLM Fine-Tuning",
  "Hugging Face",
  "PyTorch",
  "OpenCV",
  "Scikit-learn",
  "FAISS",
  "ChromaDB",
  "Docker",
  "CI/CD",
  "Streamlit",
  "Gradio",
  "Git & GitHub",
];

export default function Skills() {
  return (
    <section id="skills">
      <h2 className="title">Technical Skills</h2>

      <div className="cards mt-12">
        {skills.map((skill) => (
          <div
            key={skill}
            className="glass card text-center font-semibold hover:scale-105 transition"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
