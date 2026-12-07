"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { projects } from "../data/portfolio";

// Full class strings, not interpolated, so Tailwind can see them at build time.
const cellClasses = [
  "lg:col-span-4",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-4",
  "lg:col-span-3",
  "lg:col-span-3",
];

export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-[1200px] px-5 pt-10 pb-16">
      <h2 className="text-[clamp(1.6rem,3.4vw,2.4rem)] tracking-tighter leading-[1.1]">
        Selected projects
      </h2>
      <p className="mt-3 max-w-[52ch] text-[14px] text-muted">
        Everything here shipped to real shoppers — B2B storefronts, regional catalogues,
        an admin CMS I built from scratch and the integration layers in between.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-6">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: i * 0.06, ease: "easeOut" }}
            className={`rounded-[12px] border border-line bg-ink-2 overflow-hidden ${cellClasses[i]}`}
          >
            <div className="relative">
              <Image
                src={`/projects/${p.imageSeed}.svg`}
                alt={`Illustration of ${p.title}`}
                width={640}
                height={420}
                className="w-full h-[190px] object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-[17px] font-semibold tracking-tight">{p.title}</h3>
                <span className="font-mono text-[11px] text-muted">{p.year}</span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-muted">{p.org}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{p.blurb}</p>

              <div className="mt-4 flex flex-wrap gap-3">
                {p.metrics.map((m) => (
                  <span key={m.label} className="font-mono text-[11px]">
                    <span className="text-accent">{m.value}</span>
                    <span className="text-muted"> {m.label}</span>
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span key={s} className="rounded-[8px] border border-line px-2 py-[4px] text-[11px] text-fg/80">
                    {s}
                  </span>
                ))}
              </div>

              {p.liveUrl ? (
                <div className="mt-5">
                  <a href={p.liveUrl} className="text-[13px] font-semibold text-accent">
                    View it live
                  </a>
                </div>
              ) : null}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
