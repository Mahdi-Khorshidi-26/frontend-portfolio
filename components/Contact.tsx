"use client";

import { DownloadSimple, Envelope, LinkedinLogo, Phone } from "@phosphor-icons/react";
import { contact } from "../data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-[1200px] px-5 pt-20 pb-14">
      <div className="border border-line rounded-[12px] bg-ink-2 p-8">
        <h2 className="max-w-[22ch] text-[clamp(1.8rem,4vw,3rem)] tracking-tighter leading-[1.08]">
          Need a storefront that ships on time?
        </h2>
        <p className="mt-4 max-w-[52ch] text-[14px] text-muted">
          Send the brief — headless Shopify, Magento, an admin CMS or a checkout that needs
          fixing. I reply with a scope and a rough estimate.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 rounded-[12px] bg-accent px-5 py-3 text-sm font-semibold text-ink transition-transform active:translate-y-[1px]"
          >
            <Envelope size={16} weight="bold" />
            {contact.email}
          </a>
          <a
            href={contact.resumeUrl}
            className="inline-flex items-center gap-2 rounded-[12px] border border-line px-5 py-3 text-sm font-semibold text-fg transition-transform active:translate-y-[1px]"
          >
            <DownloadSimple size={16} />
            Résumé (PDF)
          </a>
        </div>

        <div className="mt-6 flex flex-wrap gap-5">
          <a href={contact.linkedin} className="text-[13px] text-muted hover:text-fg">
            <LinkedinLogo size={15} /> LinkedIn
          </a>
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="text-[13px] text-muted hover:text-fg">
            <Phone size={15} /> {contact.phone}
          </a>
        </div>

        <p className="mt-6 font-mono text-[11px] text-muted">
          {contact.location} · {contact.availability}
        </p>
      </div>
    </section>
  );
}
