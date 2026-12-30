"use client";

import Link from "next/link";

const links = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-[#050814]/75 border-b border-white/10">
      <div className="container flex justify-between items-center h-20">
        <Link href="#" className="font-bold text-2xl tracking-tight gradient">
          Rajarajan M
        </Link>

        <nav className="hidden md:block">
          <ul className="flex gap-8 text-sm font-medium text-slate-300">
            {links.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="hover:text-sky-400 transition-colors"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn !py-2 !px-4 !text-sm"
        >
          Resume ↗
        </a>
      </div>
    </header>
  );
}
