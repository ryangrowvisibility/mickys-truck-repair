export default function Doctrine() {
  return (
    <section className="relative py-32 md:py-44 px-4 md:px-8 bg-[color:var(--bg-elev)] border-b-2 border-[color:var(--cream)] overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.32em] uppercase text-[color:var(--amber)] mb-12 flex items-center gap-3">
          <span className="h-px w-10 bg-[color:var(--amber)]" aria-hidden />
          §04 / OPERATING DOCTRINE
        </div>

        <p className="font-[family-name:var(--font-display)] uppercase text-[color:var(--cream)] tracking-[-0.02em] leading-[0.92] text-4xl md:text-6xl">
          THE FLEETS THAT CALL MICKY&apos;S DO NOT WANT
          <span className="text-[color:var(--amber)]"> A QUOTE.</span> THEY WANT A TRUCK BACK ON THE ROAD<span className="text-[color:var(--amber)]">.</span> THE WORK BELOW IS HOW WE DO THAT WITHOUT CUTTING CORNERS.
        </p>

        <div className="grid md:grid-cols-3 gap-px bg-[color:var(--rule)] border-2 border-[color:var(--cream)] mt-20">
          {[
            {
              k: "Code I",
              t: "Owner reads every diagnostic.",
              b: "Minh Tien personally reviews every diagnostic readout before the quote goes to the customer. Eight years of full-time diesel diagnostic experience filters out the false codes from the actual failures.",
            },
            {
              k: "Code II",
              t: "Quote on paper. Always.",
              b: "Every repair starts with a written quote — line-item parts, labor hours, warranty terms. No verbal okay. The signed quote is the contract. The invoice matches it.",
            },
            {
              k: "Code III",
              t: "Old parts kept until pickup.",
              b: "The parts we pull come out and stay in a labeled tray. You inspect them when you collect the truck. We have done this since the shop opened — it is the simplest way to keep everyone honest.",
            },
          ].map((c) => (
            <div key={c.k} className="bg-[color:var(--bg)] p-7 md:p-9 flex flex-col gap-5">
              <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.28em] uppercase text-[color:var(--amber)]">
                [ {c.k} ]
              </div>
              <h3 className="font-[family-name:var(--font-display)] uppercase text-[color:var(--cream)] text-2xl leading-tight tracking-tight">
                {c.t}
              </h3>
              <p className="font-[family-name:var(--font-body)] text-[15px] text-[color:var(--cream-mute)] leading-relaxed">
                {c.b}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
