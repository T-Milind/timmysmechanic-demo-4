'use client';

import React, { useState } from 'react';
import Reveal from '@/components/ui/Reveal';

const faqs = [
  {
    q: "Will I get hit with extra charges I didn't agree to?",
    a: 'No. Every job is flat-rate and confirmed with you after a quick on-site inspection — before any work begins. If we find something additional, we quote it separately and you decide whether to approve it. Nothing gets added to your bill without your yes.',
  },
  {
    q: "What's your service area?",
    a: "We cover a 25-mile radius around downtown and the surrounding suburbs. Enter your ZIP code in the booking wizard and we'll confirm coverage and estimated arrival time instantly.",
  },
  {
    q: 'Are your technicians actually certified?',
    a: "Every technician is ASE-certified, background-checked, and fully insured before they're allowed on a service call. You'll get their name and photo before they arrive.",
  },
  {
    q: "What if you can't fix it on-site?",
    a: "Rare, but it happens with major bodywork or specialty equipment. You'll only pay the diagnostic fee — never a repair charge for work we didn't complete — and we'll refer you to a trusted shop partner.",
  },
  {
    q: 'How fast can someone actually get to me?',
    a: "Average arrival is 30–45 minutes depending on your location and how many technicians are on the road. You'll see a live ETA the moment your request is confirmed.",
  },
  {
    q: 'Do you work nights and weekends?',
    a: "Yes — we run 6:00 AM to 11:00 PM, seven days a week, including holidays. Breakdowns don't check a calendar, so neither do we.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-28 border-b border-border bg-secondary">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-14">
          <p className="text-xs font-bold tracking-widest uppercase grad-text mb-3">Before You Book</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">Questions drivers ask us</h2>
        </Reveal>

        <div className="space-y-3">
          {faqs.map((item, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={item.q} delay={i * 40}>
                <div className="bg-card border border-border rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-display font-semibold"
                  >
                    {item.q}
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#FFB800"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      className={`shrink-0 transition-transform duration-200 ${open ? 'rotate-45' : ''}`}
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                  <div
                    className="grid transition-[grid-template-rows] duration-300 ease-out"
                    style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">{item.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
