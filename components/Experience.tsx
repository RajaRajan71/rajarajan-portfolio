const experiences = [
  {
    role: "Software Developer Intern",
    company: "URL Factory Pvt. Ltd.",
    period: "02 Nov 2026 – Present",
    highlights: [
      "Developed an AI Lead Scoring Agent using Java and prompt engineering to classify sales leads as Hot, Warm, or Cold.",
      "Built automated Instagram marketing workflows using Python, FastAPI, and Meta Developer APIs.",
      "Implemented multi-business workspaces under a single account in the Zea CRM Lite backend (Java).",
      "Translated business requirements into custom CRM workflow automation for the Valli Hospital client project.",
    ],
  },
];

const education = [
  {
    year: "Feb 2024 – Oct 2024",
    title: "Advanced Programming & Master Data Science",
    place: "IIT-M Pravartak (GUVI) — LLMs, RAG, MLOps, Deep Learning",
  },
  {
    year: "Aug 2019 – Apr 2024",
    title: "B.E. Electronics & Communication Engineering",
    place: "Paavai College of Engineering — CGPA: 8.52 / 10",
  },
];

export default function Experience() {
  return (
    <section id="experience">
      <h2 className="title gradient text-center">Experience & Education</h2>

      <div className="mt-12 space-y-6">
        {experiences.map((exp) => (
          <div key={exp.role} className="glass card text-left">
            <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
              <div>
                <h3 className="text-xl font-bold">{exp.role}</h3>
                <p className="gradient font-semibold">{exp.company}</p>
              </div>
              <span className="text-sm opacity-80">{exp.period}</span>
            </div>

            <ul className="list-disc list-inside space-y-2 subtitle">
              {exp.highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="grid mt-8">
        {education.map((edu) => (
          <div key={edu.title} className="glass card">
            <p className="text-sm gradient font-semibold">{edu.year}</p>
            <h3 className="font-bold mt-1">{edu.title}</h3>
            <p className="subtitle text-sm mt-1">{edu.place}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
