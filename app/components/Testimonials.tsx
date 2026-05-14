const QUOTES = [
  {
    q: "Brought a Cummins ISX in with a regen fault that two other shops couldn&apos;t isolate. Minh pulled the Insite log, found the differential pressure sensor reading drift, replaced the sensor, and we were back on the road inside a day. The kind of diagnostic call that earns repeat fleet business.",
    by: "Sacramento Class-8 owner-operator",
    ctx: "ISX · regen fault · same-day return",
    feature: true,
  },
  {
    q: "Air-brake leak we&apos;d been chasing for two weeks across the yard. Micky&apos;s isolated it to the trailer service line in under an hour. Wrote it up on the spot, parts on the shelf, back in service that afternoon.",
    by: "Florin Perkins fleet manager",
    ctx: "Air-system isolation",
  },
  {
    q: "Honest is the word. He told me my clutch had another twenty thousand miles before it needed replacement when I came in expecting bad news. Sent me on my way with no charge. That conversation is why I came back for the actual job nine months later.",
    by: "Independent owner-operator",
    ctx: "Clutch · honest deferral",
  },
  {
    q: "Paperwork is what we needed. Every PM service comes back with a PDF that goes straight into the DOT file. The auditor doesn&apos;t blink — the dates, parts numbers, and labor hours are all there. The other shops we use leave gaps; Micky&apos;s does not.",
    by: "Sacramento County fleet director",
    ctx: "Fleet PM · DOT-compliant records",
  },
];

export default function Testimonials() {
  const feature = QUOTES.find((q) => q.feature)!;
  const rest = QUOTES.filter((q) => !q.feature);
  return (
    <section id="testimonials" className="py-32 md:py-44 px-4 md:px-8 border-b-2 border-[color:var(--cream)]">
      <div className="mx-auto max-w-7xl">
        <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.32em] uppercase text-[color:var(--amber)] mb-12 flex items-center gap-3">
          <span className="h-px w-10 bg-[color:var(--amber)]" aria-hidden />
          §07 / DRIVER + FLEET FEEDBACK
        </div>

        <article className="border-2 border-[color:var(--cream)] bg-[color:var(--bg)] p-8 md:p-12 mb-12">
          <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.28em] uppercase text-[color:var(--amber)] mb-6">
            [ FEATURED · ENGINE WORK ]
          </div>
          <p className="font-[family-name:var(--font-display)] uppercase text-2xl md:text-4xl text-[color:var(--cream)] tracking-[-0.01em] leading-[1.1] max-w-5xl"
             dangerouslySetInnerHTML={{ __html: `&ldquo; ${feature.q} &rdquo;` }} />
          <div className="mt-8 pt-6 border-t border-[color:var(--rule-bright)] flex items-baseline justify-between text-[11px] tracking-[0.22em] uppercase font-[family-name:var(--font-mono)]">
            <span className="text-[color:var(--cream-mute)]">{feature.by}</span>
            <span className="text-[color:var(--amber)]">{feature.ctx}</span>
          </div>
        </article>

        <div className="grid md:grid-cols-3 gap-px bg-[color:var(--rule)] border-2 border-[color:var(--cream)]">
          {rest.map((q, i) => (
            <article key={i} className="bg-[color:var(--bg)] p-7 md:p-9 flex flex-col gap-6">
              <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.28em] uppercase text-[color:var(--amber)]">
                [ NOTE / {String(i + 1).padStart(2, "0")} ]
              </div>
              <p className="font-[family-name:var(--font-body)] text-[16px] text-[color:var(--cream)] leading-relaxed"
                 dangerouslySetInnerHTML={{ __html: `&ldquo; ${q.q} &rdquo;` }} />
              <div className="mt-auto pt-5 border-t border-[color:var(--rule-bright)] flex flex-col gap-1 text-[10px] tracking-[0.22em] uppercase font-[family-name:var(--font-mono)]">
                <span className="text-[color:var(--cream-mute)]">{q.by}</span>
                <span className="text-[color:var(--amber)]">{q.ctx}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
