export default function Hero() {
  return (
    <section id="top" className="relative min-h-[100dvh] flex flex-col pt-32 pb-12 px-4 md:px-8">
      <div className="mx-auto w-full max-w-7xl flex-1 flex flex-col">
        <div className="grid grid-cols-12 gap-px bg-[color:var(--rule)] border-2 border-[color:var(--cream)] flex-1">
          <div className="col-span-12 lg:col-span-8 bg-[color:var(--bg)] p-6 md:p-12 flex flex-col gap-10 justify-between">
            <div className="flex items-baseline justify-between text-[10px] tracking-[0.32em] uppercase font-[family-name:var(--font-mono)] text-[color:var(--cream-mute)] gap-4 flex-wrap">
              <span className="flex items-center gap-2">
                <span className="blip inline-block h-1.5 w-1.5 bg-[color:var(--amber)]" aria-hidden />
                UNIT / D-01 · ACTIVE
              </span>
              <span>SAC / 95828 · FLORIN PERKINS RD</span>
              <span>REV 2026.05 / OWNER-OPERATED</span>
            </div>
            <h1 className="font-[family-name:var(--font-display)] uppercase text-[color:var(--cream)] leading-[0.82] tracking-[-0.025em] text-[clamp(3.4rem,11vw,11rem)]">
              DIESEL.
              <br />
              <span className="text-[color:var(--amber)]">FLEET.</span>
              <br />
              SEMI.
            </h1>
            <div className="flex items-end justify-between gap-4 flex-wrap font-[family-name:var(--font-mono)] text-[10px] tracking-[0.28em] uppercase">
              <div>
                <div className="text-[color:var(--cream-dim)] mb-2">[ DESIGNATION ]</div>
                <div className="text-[color:var(--cream)]">COMMERCIAL TRUCK REPAIR<br/>SACRAMENTO COUNTY · I-5/I-80</div>
              </div>
              <div>
                <div className="text-[color:var(--cream-dim)] mb-2">[ DISPATCH ]</div>
                <a href="tel:+19162284296" className="block text-[color:var(--amber)] font-[family-name:var(--font-display)] text-3xl tracking-tight normal-case">
                  916·228·4296
                </a>
              </div>
            </div>
          </div>

          <aside className="col-span-12 lg:col-span-4 bg-[color:var(--bg-elev)] flex flex-col">
            <div className="p-6 border-b border-[color:var(--rule-bright)] flex-1 flex flex-col justify-between min-h-[180px]">
              <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.28em] uppercase text-[color:var(--amber)]">
                CARD / Aggregate rating
              </div>
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-[family-name:var(--font-display)] text-7xl text-[color:var(--cream)]">4.7</span>
                  <span className="font-[family-name:var(--font-mono)] text-2xl text-[color:var(--amber)]">★</span>
                </div>
                <div className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.22em] uppercase text-[color:var(--cream-mute)] mt-2">
                  ACROSS 50 REVIEWS / BBB + GOOGLE
                </div>
              </div>
            </div>
            <div className="p-6 border-b border-[color:var(--rule-bright)] flex-1 flex flex-col justify-between min-h-[180px]">
              <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.28em] uppercase text-[color:var(--amber)]">
                CARD / Accreditation
              </div>
              <div>
                <div className="font-[family-name:var(--font-display)] uppercase text-3xl text-[color:var(--cream)] leading-none tracking-tight">
                  BBB ACCREDITED
                </div>
                <div className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.22em] uppercase text-[color:var(--cream-mute)] mt-2">
                  SINCE 2017-12-29 · A RATING
                </div>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between min-h-[180px]">
              <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.28em] uppercase text-[color:var(--amber)]">
                CARD / Operator
              </div>
              <div>
                <div className="font-[family-name:var(--font-display)] uppercase text-3xl text-[color:var(--cream)] leading-none tracking-tight">
                  MINH TIEN
                </div>
                <div className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.22em] uppercase text-[color:var(--cream-mute)] mt-2">
                  OWNER · ANSWERS THE BAY PHONE
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
