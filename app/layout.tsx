import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rajarajan M | AI Engineer (Python & Java)",
  description:
    "Portfolio of Rajarajan M — AI Engineer building Generative AI systems, LLM Agents, Multi-Agent RAG, and Python/Java backend workflows.",
  keywords: [
    "AI Engineer",
    "Generative AI",
    "LLM",
    "LangChain",
    "RAG",
    "AI Agents",
    "Python",
    "Java",
    "FastAPI",
    "Docker",
    "Portfolio",
  ],
  authors: [{ name: "Rajarajan M" }],
  creator: "Rajarajan M",
  openGraph: {
    title: "Rajarajan M | AI Engineer",
    description:
      "AI Engineer building Production-ready LLM Applications, AI Agents, and RAG Systems.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geist.className} bg-[#050814] text-slate-100 antialiased selection:bg-sky-500/30 selection:text-sky-200`}
      >
        {children}
      </body>
    </html>
  );
}
