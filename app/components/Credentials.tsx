const CREDS = [
  { tag: "BBB ACCREDITED", sub: "Since 2017-12-29", note: "Eight years of standing in good order" },
  { tag: "AGGREGATE 4.7★", sub: "Across 50 reviews", note: "Google + BBB review pool" },
  { tag: "OWNER-OPERATED", sub: "Minh Tien", note: "Bay phone is the owner phone" },
  { tag: "OEM DIAGNOSTIC", sub: "Insite · DDDL · Cat ET · PTT", note: "Read the actual fault, not the generic" },
  { tag: "DIESEL SPECIALIST", sub: "Class 7/8 capable", note: "Tractors, sleepers, fleet" },
  { tag: "WRITTEN QUOTES", sub: "Every job, every time", note: "Signed quote is the contract" },
];

export default function Credentials() {
  return (
    <section id="credentials" className="py-24 md:py-32 px-4 md:px-8 border-b-2 border-[color:var(--cream)] bg-[color:var(--bg-elev)]">
      <div className="mx-auto max-w-7xl">
        <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.32em] uppercase text-[color:var(--amber)] mb-12 flex items-center gap-3">
          <span className="h-px w-10 bg-[color:var(--amber)]" aria-hidden />
          §06 / CREDENTIALS · ACCREDITATIONS
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-[color:var(--rule)] border-2 border-[color:var(--cream)]">
          {CREDS.map((c) => (
            <div key={c.tag} className="bg-[color:var(--bg)] p-6 md:p-8 flex flex-col gap-4 min-h-[200px]">
              <div className="flex items-baseline justify-between font-[family-name:var(--font-mono)] text-[10px] tracking-[0.28em] uppercase text-[color:var(--cream-dim)]">
                <span>VERIFIED ®</span>
                <span>+</span>
              </div>
              <div className="font-[family-name:var(--font-display)] uppercase text-2xl md:text-3xl text-[color:var(--cream)] leading-tight tracking-tight">
                {c.tag}
              </div>
              <div className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.22em] uppercase text-[color:var(--amber)]">
                {c.sub}
              </div>
              <p className="font-[family-name:var(--font-body)] text-[14px] text-[color:var(--cream-mute)] leading-relaxed mt-auto">
                {c.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
