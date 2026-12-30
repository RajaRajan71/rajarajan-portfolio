const stats = [
  {
    value: "5+",
    title: "AI & CRM Systems",
  },
  {
    value: "40%",
    title: "Hallucination Reduction",
  },
  {
    value: "<300ms",
    title: "Biometric QC Speed",
  },
  {
    value: "<3s",
    title: "Legal RAG Latency",
  },
  {
    value: "40%",
    title: "Smaller Docker Image",
  },
  {
    value: "12+",
    title: "Indexed Legal Docs",
  },
];

export default function Stats() {
  return (
    <section>
      <h2 className="title">Achievements</h2>

      <div className="stats">
        {stats.map((item) => (
          <div key={item.title} className="glass stat">
            <h2>{item.value}</h2>

            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
