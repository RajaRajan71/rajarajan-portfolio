import { Mail, Github, Linkedin, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact">
      <h2 className="title gradient text-center">
        Let&apos;s Build Something Amazing
      </h2>

      <p className="subtitle text-center max-w-2xl mx-auto mt-4">
        Open to AI Engineer, Generative AI, and LLM Systems opportunities and
        collaborations. Feel free to reach out directly.
      </p>

      <div className="cards mt-12">
        <a
          href="mailto:rajann0710@gmail.com"
          className="card block hover:text-sky-400"
        >
          <Mail className="text-sky-400 mb-4" size={28} />
          <h3 className="!mt-0">Email</h3>
          <p className="subtitle mt-2">rajann0710@gmail.com</p>
        </a>

        <a
          href="https://github.com/RajaRajan71"
          target="_blank"
          rel="noopener noreferrer"
          className="card block hover:text-sky-400"
        >
          <Github className="text-sky-400 mb-4" size={28} />
          <h3 className="!mt-0">GitHub</h3>
          <p className="subtitle mt-2">github.com/RajaRajan71</p>
        </a>

        <a
          href="https://www.linkedin.com/in/rajarajan-m-ai/"
          target="_blank"
          rel="noopener noreferrer"
          className="card block hover:text-sky-400"
        >
          <Linkedin className="text-sky-400 mb-4" size={28} />
          <h3 className="!mt-0">LinkedIn</h3>
          <p className="subtitle mt-2">linkedin.com/in/rajarajan-m-ai</p>
        </a>

        <div className="card">
          <MapPin className="text-sky-400 mb-4" size={28} />
          <h3 className="!mt-0">Location</h3>
          <p className="subtitle mt-2">
            Salem, Tamil Nadu 🇮🇳
            <br />
            Open to Relocation &amp; Remote
          </p>
        </div>
      </div>
    </section>
  );
}
