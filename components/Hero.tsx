"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { contact } from "../data/portfolio";

export default function Hero() {
  return (
    <section id="top" className="pt-28 pb-10">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col justify-center">
          <p className="font-mono text-[12px] text-muted">
            {contact.name} · {contact.title}
          </p>

          <p className="mt-2 font-mono text-[12px] text-muted">
            {contact.focus} · {contact.location} · {contact.availability.toLowerCase()}
          </p>

          <h1 className="mt-4 max-w-[16ch] text-[clamp(2.4rem,6vw,4.4rem)] leading-[1.05] tracking-tighter">
            Headless commerce front ends that{" "}
            <span className="text-accent">feel alive</span>.
          </h1>

          <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-muted">
            I build production e-commerce for a North American furniture brand on headless
            Shopify (Hydrogen) and headless Magento, and I run my own store on a platform and
            admin CMS I engineered myself. React 19, TypeScript, Next.js and React Router 7 —
            with component architecture, accessibility and pixel-accurate UI as hard constraints.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-[12px] bg-accent px-5 py-3 text-sm font-semibold text-ink transition-transform active:translate-y-[1px]"
            >
              See projects
            </a>
            <a
              href={contact.resumeUrl}
              className="rounded-[12px] border border-line px-5 py-3 text-sm font-semibold text-fg transition-transform active:translate-y-[1px]"
            >
              Download résumé
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="rounded-[12px] border border-line bg-ink-2 overflow-hidden"
        >
          <Image
            src="/projects/hero.svg"
            alt="Wireframe of a headless storefront: catalogue grid, variant swatches and an order-sync panel"
            width={720}
            height={420}
            className="w-full h-[220px] object-cover"
            priority
          />
          <div className="grid grid-cols-3 gap-4 p-5">
            <div>
              <span className="font-mono text-[11px] text-muted">Lines shipped</span>
              <span className="block font-mono text-[20px] text-accent">139k</span>
            </div>
            <div>
              <span className="font-mono text-[11px] text-muted">Automated tests</span>
              <span className="block font-mono text-[20px] text-fg">340+</span>
            </div>
            <div>
              <span className="font-mono text-[11px] text-muted">Years in production</span>
              <span className="block font-mono text-[20px] text-fg">10</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
