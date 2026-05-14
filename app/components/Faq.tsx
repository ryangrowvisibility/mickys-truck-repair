"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "Do you work on passenger cars or light pickups?",
    a: "No. The shop is commercial-truck-only — diesel tractors, Class 7/8, fleet vehicles. If a customer calls about a half-ton or three-quarter-ton pickup, we will refer them to a passenger-vehicle shop. The single-focus is the reason we are fast on the trucks we do work on.",
  },
  {
    q: "Are you BBB Accredited? What is your standing?",
    a: "Yes. Micky&apos;s Truck Repair has been BBB Accredited since 2017-12-29 with an A rating. Eight years of accreditation in good standing. The accreditation is verifiable on the Better Business Bureau&apos;s public profile.",
  },
  {
    q: "Who is doing the diagnostic and the repair?",
    a: "Minh Tien is the owner and the lead diagnostic tech. Every repair gets reviewed by the owner before the customer sees the quote. The bay phone is the owner phone — when you call 916-228-4296 you are talking to the person doing the work.",
  },
  {
    q: "Do you handle Class 7 and Class 8 tractors?",
    a: "Yes — engine, transmission, drivelines, suspension, brake systems, air systems, electrical. The bay is sleeper-cab capable so drivers can stay with the truck overnight for longer jobs. Roadside-only services are limited; in-bay is the primary mode.",
  },
  {
    q: "Do you keep written records for fleet DOT files?",
    a: "Yes. Every PM service and every repair generates a PDF receipt with parts numbers, labor codes, mileage, and the next-service recommendation. The PDF goes straight into the customer&apos;s DOT maintenance file. Fleet directors specifically ask for this — and it&apos;s standard.",
  },
  {
    q: "Will you give a quote before doing the work?",
    a: "Always. Written quote on paper before any wrench turns. Parts numbered, labor hours quantified, warranty terms attached. If the job grows mid-repair the work stops and we call you before continuing. The signed quote is the contract.",
  },
  {
    q: "What diagnostic equipment do you have on site?",
    a: "OEM scan tools for the major makes: Cummins Insite, Detroit Diesel DDDL, Caterpillar ET, Volvo PTT, Eaton ServiceRanger. Plus the standard heavy-duty diagnostic infrastructure — multimeter, oscilloscope, smoke machine for air-system isolation, calibrated torque wrenches.",
  },
  {
    q: "Where are you and what hours?",
    a: "6496 Florin Perkins Road, Sacramento, CA 95828. Monday through Friday, 8 AM to 5 PM. Weekend service for fleet customers is by appointment only — call 916-228-4296 in advance.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-32 md:py-44 px-4 md:px-8 border-b-2 border-[color:var(--cream)]">
      <div className="mx-auto max-w-6xl">
        <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.32em] uppercase text-[color:var(--amber)] mb-10 flex items-center gap-3">
          <span className="h-px w-10 bg-[color:var(--amber)]" aria-hidden />
          §08 / OPERATIONAL Q&A
        </div>
        <h2 className="font-[family-name:var(--font-display)] uppercase text-[color:var(--cream)] tracking-[-0.025em] leading-[0.85] text-5xl md:text-7xl mb-16">
          ASK BEFORE<br/>
          <span className="text-[color:var(--amber)]">YOU PULL IN.</span>
        </h2>
        <div className="border-2 border-[color:var(--cream)]">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-[color:var(--rule-bright)] last:border-b-0">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full grid grid-cols-[auto_1fr_auto] gap-4 md:gap-8 px-4 md:px-7 py-6 text-left transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[color:var(--bg-elev)]"
                  aria-expanded={isOpen}
                >
                  <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.22em] uppercase text-[color:var(--amber)] pt-1">
                    [Q·{String(i + 1).padStart(2, "0")}]
                  </span>
                  <span className="font-[family-name:var(--font-display)] uppercase text-lg md:text-2xl text-[color:var(--cream)] tracking-tight leading-tight">
                    {f.q}
                  </span>
                  <span
                    className={`text-[color:var(--amber)] text-3xl transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] leading-none ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 md:px-7 md:pl-[5.5rem] max-w-4xl font-[family-name:var(--font-body)] text-[15px] md:text-[16px] text-[color:var(--cream-mute)] leading-relaxed"
                       dangerouslySetInnerHTML={{ __html: f.a }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
