const STATS = [
  { k: "Aggregate rating", v: "4.7", u: "★", note: "50 customer reviews · BBB + Google" },
  { k: "Accredited since", v: "2017", u: "·12·29", note: "BBB-A · 8 years of standing in good order" },
  { k: "Trade vertical", v: "100%", u: "TRK", note: "Commercial truck only · no passenger cars" },
  { k: "Service window", v: "M–F", u: "08–17", note: "Florin Perkins corridor · same-day diagnostic" },
];

export default function Telemetry() {
  return (
    <section className="py-24 md:py-32 px-4 md:px-8 border-b-2 border-[color:var(--cream)]">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-baseline justify-between gap-6 mb-12 flex-wrap font-[family-name:var(--font-mono)] text-[10px] tracking-[0.32em] uppercase">
          <span className="text-[color:var(--amber)] flex items-center gap-3">
            <span className="h-px w-10 bg-[color:var(--amber)]" aria-hidden />
            §02 / TELEMETRY
          </span>
          <span className="text-[color:var(--cream-dim)]">SOURCE: BBB ID 1239547 / GOOGLE BUSINESS / BIRDEYE</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[color:var(--rule)] border-2 border-[color:var(--cream)]">
          {STATS.map((s) => (
            <div key={s.k} className="bg-[color:var(--bg)] p-6 md:p-8 flex flex-col justify-between min-h-[220px]">
              <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.28em] uppercase text-[color:var(--cream-dim)]">
                [ {s.k} ]
              </div>
              <div className="flex items-baseline gap-2 font-[family-name:var(--font-display)] uppercase tracking-tight">
                <span className="text-6xl md:text-7xl text-[color:var(--cream)] leading-[0.85]">{s.v}</span>
                <span className="text-xl text-[color:var(--amber)]">{s.u}</span>
              </div>
              <p className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.18em] uppercase text-[color:var(--cream-mute)] leading-relaxed">
                {s.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
