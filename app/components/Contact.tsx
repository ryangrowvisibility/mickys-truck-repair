export default function Contact() {
  return (
    <section id="contact" className="py-32 md:py-44 px-4 md:px-8 bg-[color:var(--bg-elev)] border-b-2 border-[color:var(--cream)]">
      <div className="mx-auto max-w-7xl">
        <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.32em] uppercase text-[color:var(--amber)] mb-12 flex items-center gap-3">
          <span className="h-px w-10 bg-[color:var(--amber)]" aria-hidden />
          §09 / DISPATCH · 95828
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <a
              href="tel:+19162284296"
              className="group block border-2 border-[color:var(--cream)] bg-[color:var(--amber)] text-[color:var(--bg)] px-8 md:px-12 py-10 md:py-14 transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:translate-y-px"
            >
              <div className="flex items-baseline justify-between font-[family-name:var(--font-mono)] text-[10px] tracking-[0.32em] uppercase mb-6 opacity-85">
                <span>[ BAY LINE · ANSWERS ARE OWNER ]</span>
                <span>UNIT D-01</span>
              </div>
              <div className="font-[family-name:var(--font-display)] uppercase text-5xl md:text-7xl lg:text-8xl tracking-[-0.025em] leading-[0.85]">
                916·228·4296
              </div>
              <div className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.22em] uppercase mt-6 opacity-85">
                TAP TO CALL · MON–FRI 08–17 · WEEKENDS BY APPOINTMENT
              </div>
            </a>

            <div className="grid md:grid-cols-2 gap-px bg-[color:var(--rule)] border-2 border-[color:var(--cream)]">
              <div className="bg-[color:var(--bg)] p-6">
                <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.28em] uppercase text-[color:var(--cream-dim)] mb-3">[ ADDRESS ]</div>
                <p className="font-[family-name:var(--font-display)] uppercase text-xl md:text-2xl text-[color:var(--cream)] leading-tight tracking-tight">
                  6496 FLORIN<br/>PERKINS RD<br/>
                  <span className="text-[color:var(--amber)]">SACRAMENTO CA 95828</span>
                </p>
              </div>
              <div className="bg-[color:var(--bg)] p-6">
                <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.28em] uppercase text-[color:var(--cream-dim)] mb-3">[ HOURS ]</div>
                <dl className="font-[family-name:var(--font-mono)] text-[12px] tracking-[0.12em] uppercase text-[color:var(--cream-mute)] space-y-1.5">
                  <div className="flex justify-between"><dt>MON–FRI</dt><dd className="text-[color:var(--cream)]">08:00 – 17:00</dd></div>
                  <div className="flex justify-between"><dt>SATURDAY</dt><dd>BY APPT</dd></div>
                  <div className="flex justify-between"><dt>SUNDAY</dt><dd>CLOSED</dd></div>
                  <div className="pt-3 mt-3 border-t border-[color:var(--rule-bright)] flex justify-between">
                    <dt>BBB ID</dt><dd className="text-[color:var(--amber)]">SINCE 2017-12-29</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border-2 border-[color:var(--cream)] aspect-[4/5]">
              <iframe
                title="6496 Florin Perkins Rd map"
                src="https://maps.google.com/maps?q=6496+Florin+Perkins+Rd+Sacramento+CA+95828&output=embed"
                className="w-full h-full grayscale contrast-110 brightness-90 invert hue-rotate-180"
                loading="lazy"
              />
            </div>
            <div className="mt-3 flex justify-between text-[10px] tracking-[0.22em] uppercase text-[color:var(--cream-dim)] font-[family-name:var(--font-mono)]">
              <span>[ 38.515°N · 121.396°W ]</span>
              <a
                className="text-[color:var(--amber)] hover:underline"
                href="https://www.google.com/maps/search/?api=1&query=Mickys+Truck+Repair+Florin+Perkins"
                target="_blank"
                rel="noopener noreferrer"
              >
                OPEN IN MAPS ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
