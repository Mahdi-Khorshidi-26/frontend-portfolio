"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { contact } from "../data/portfolio";

const links = [
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Path", href: "#path" },
];

export default function Nav() {
  const progress = useScroll();
  const width = useTransform(progress.scrollY, [0, 1], ["0%", "100%"]);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-line transition-colors duration-300 ${
        solid ? "bg-ink/92 backdrop-blur-md" : "bg-transparent border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2 font-mono text-[13px] tracking-tight">
          <span className="text-accent">{contact.initials}</span>
          <span className="text-muted hidden sm:inline">
            {contact.name} · {contact.title.toLowerCase()}
          </span>
        </a>

        <nav className="flex items-center gap-6">
          <div className="hidden items-center gap-6 sm:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-muted transition-colors hover:text-fg"
              >
                {l.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="rounded-[12px] bg-accent px-4 py-2 text-sm font-semibold text-ink transition-transform active:translate-y-[1px]"
          >
            Get in touch
          </a>
        </nav>
      </div>

      <div className="h-[2px] w-full bg-line">
        <motion.div className="h-full bg-accent" style={{ width }} />
      </div>
    </header>
  );
}
