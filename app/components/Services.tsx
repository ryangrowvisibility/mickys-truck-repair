const SERVICES = [
  {
    id: "S-01",
    title: "Diesel engine diagnostic & repair",
    body: "Driveability, hard-starts, regen faults, EGR/DPF service, turbo and injector work. We connect to OEM diagnostic protocols (Cummins Insite, Detroit DDDL, Cat ET, Volvo Premium Tech Tool, Eaton ServiceRanger) and read the codes the truck is actually throwing — not the codes a generic scanner can find.",
    tags: ["INSITE", "DDDL", "Cat ET", "PTT", "regen"],
  },
  {
    id: "S-02",
    title: "Class 7/8 semi-truck repair",
    body: "Heavy-duty repair on tractor units — clutch, transmission, drivelines, suspension, brake systems, air systems, cooling, electrical. Sleeper-cab capable so drivers can stay with the truck during longer jobs that overflow a single shift.",
    tags: ["clutch", "transmission", "driveline", "air brakes", "Class 7/8"],
  },
  {
    id: "S-03",
    title: "Commercial brake & air-system service",
    body: "S-cam drum, disc, air-disc conversions. Air-system leak isolation, dryer service, ABS module diagnosis. We tag every repair line in writing — required for fleet maintenance records and pre-trip inspection compliance.",
    tags: ["air brakes", "drum", "disc", "ABS", "dryer"],
  },
  {
    id: "S-04",
    title: "Preventive maintenance · fleet records",
    body: "Scheduled PM service to manufacturer interval with written records the fleet keeps on file. Every service generates a PDF dated, parts-numbered, and labor-hour-quantified — what your DOT auditor needs and what your driver needs in the cab.",
    tags: ["PM", "DOT records", "fleet", "PDF receipts"],
  },
  {
    id: "S-05",
    title: "Mechanical diagnostic — owner-supervised",
    body: "Diagnostic that gets a quote, not a guess. Owner Minh Tien reviews the diagnostic before the customer sees it. If the test points to two possible failure modes, we say so on the quote and outline the cost path for each.",
    tags: ["diagnostic", "owner-reviewed", "honest quote"],
  },
  {
    id: "S-06",
    title: "Mobile fleet support — by appointment",
    body: "Limited mobile support for fleet customers in the Florin Perkins corridor when a tractor cannot be brought to the bay. Roadside-only — not a substitute for in-bay repair on anything beyond air-system and starter-circuit work. Call to confirm availability.",
    tags: ["mobile", "by appointment", "fleet only"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 md:py-44 px-4 md:px-8 border-b-2 border-[color:var(--cream)]">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-12 gap-6 md:gap-10 mb-16 items-end">
          <div className="md:col-span-7">
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.32em] uppercase text-[color:var(--amber)] mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[color:var(--amber)]" aria-hidden />
              §03 / OPERATIONS · SERVICE MENU
            </div>
            <h2 className="font-[family-name:var(--font-display)] uppercase text-[color:var(--cream)] tracking-[-0.025em] leading-[0.85] text-5xl md:text-7xl">
              SIX REPAIR<br/>
              <span className="text-[color:var(--amber)]">CATEGORIES.</span><br/>
              ZERO PASSENGER CARS.
            </h2>
          </div>
          <p className="md:col-span-5 font-[family-name:var(--font-body)] text-[color:var(--cream-mute)] text-[16px] md:text-[17px] leading-relaxed">
            Micky&apos;s is a commercial truck shop. We do not work on cars, light pickups, or motorcycles — referring those out lets us be very good at the work below. Eight years of diesel-only operation since the BBB accreditation in 2017.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[color:var(--rule)] border-2 border-[color:var(--cream)]">
          {SERVICES.map((s) => (
            <article key={s.id} className="bg-[color:var(--bg)] p-7 md:p-9 flex flex-col gap-5">
              <div className="flex items-baseline justify-between font-[family-name:var(--font-mono)] text-[10px] tracking-[0.28em] uppercase">
                <span className="text-[color:var(--amber)] font-bold">[ {s.id} ]</span>
                <span className="text-[color:var(--cream-dim)]">UNIT D-01</span>
              </div>
              <h3 className="font-[family-name:var(--font-display)] uppercase text-[color:var(--cream)] text-2xl md:text-3xl leading-tight tracking-tight">
                {s.title}
              </h3>
              <p className="font-[family-name:var(--font-body)] text-[15px] text-[color:var(--cream-mute)] leading-relaxed flex-1">
                {s.body}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[color:var(--rule-bright)]">
                {s.tags.map((t) => (
                  <span key={t} className="font-[family-name:var(--font-mono)] text-[10px] tracking-wider uppercase border border-[color:var(--rule-bright)] text-[color:var(--cream-mute)] px-2 py-1">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
