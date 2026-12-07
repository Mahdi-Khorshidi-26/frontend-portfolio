"use client";

import { motion } from "motion/react";
import { timeline, languages } from "../data/portfolio";

export default function Path() {
  return (
    <section id="path" className="mx-auto max-w-[1200px] px-5 pt-16 pb-16">
      <h2 className="text-[clamp(1.6rem,3.4vw,2.4rem)] tracking-tighter leading-[1.1]">
        Path
      </h2>

      <ol className="mt-8 grid gap-6">
        {timeline.map((row, i) => (
          <motion.li
            key={row.role + row.year}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="grid grid-cols-[132px_1fr] gap-6 items-start"
          >
            <span className="font-mono text-[12px] text-accent">{row.year}</span>
            <div>
              <span className="text-[15px] font-semibold">{row.role}</span>
              <span className="block mt-1 font-mono text-[11px] text-muted">{row.place}</span>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{row.detail}</p>
            </div>
          </motion.li>
        ))}
      </ol>

      <div className="mt-8 flex flex-wrap gap-2">
        {languages.map((l) => (
          <span key={l} className="rounded-[12px] border border-line bg-ink-2 px-3 py-[6px] text-[12px] text-muted">
            {l}
          </span>
        ))}
      </div>
    </section>
  );
}
