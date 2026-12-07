"use client";

import { motion } from "motion/react";
import { toolkit } from "../data/portfolio";

export default function Stack() {

  return (
    <section id="stack" className="mx-auto max-w-[1200px] px-5 pt-16 pb-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-[clamp(1.6rem,3.4vw,2.4rem)] tracking-tighter leading-[1.1]">
            What I reach for
          </h2>
          <p className="mt-3 max-w-[38ch] text-[14px] text-muted">
            Not a logo wall. These are the tools I actually ship with, and what I would
            pick again tomorrow.
          </p>
        </div>

        <div className="grid gap-5">
          {toolkit.map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <span className="font-mono text-[11px] text-muted">{group.label}</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-[12px] border border-line bg-ink-2 px-3 py-[6px] text-[12px]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
