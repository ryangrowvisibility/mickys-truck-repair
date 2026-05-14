export default function Footer() {
  return (
    <footer className="px-4 md:px-8 py-16 bg-[color:var(--bg)]">
      <div className="mx-auto max-w-7xl flex flex-col gap-12">
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <div className="flex items-baseline gap-3 mb-5">
              <span className="font-[family-name:var(--font-display)] uppercase text-2xl text-[color:var(--cream)] tracking-tight">
                MICKY&apos;S TRUCK REPAIR ®
              </span>
            </div>
            <p className="font-[family-name:var(--font-body)] text-[color:var(--cream-mute)] text-[15px] leading-relaxed max-w-md">
              Owner-operated commercial truck repair on Florin Perkins Road. BBB Accredited since 2017. Diesel-only. Class 7/8 capable.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.28em] uppercase text-[color:var(--cream-dim)] mb-4">[ SECTIONS ]</div>
            <ul className="flex flex-col gap-2 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.16em] uppercase text-[color:var(--cream-mute)]">
              <li><a href="#services" className="hover:text-[color:var(--amber)]">SERVICES</a></li>
              <li><a href="#process" className="hover:text-[color:var(--amber)]">PROCESS</a></li>
              <li><a href="#credentials" className="hover:text-[color:var(--amber)]">CREDENTIALS</a></li>
              <li><a href="#testimonials" className="hover:text-[color:var(--amber)]">REVIEWS</a></li>
              <li><a href="#faq" className="hover:text-[color:var(--amber)]">FAQ</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.28em] uppercase text-[color:var(--cream-dim)] mb-4">[ DISPATCH ]</div>
            <a href="tel:+19162284296" className="block font-[family-name:var(--font-display)] uppercase text-3xl text-[color:var(--amber)] tracking-tight hover:text-[color:var(--cream)] transition-colors duration-300">
              916·228·4296
            </a>
            <p className="mt-3 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.16em] uppercase text-[color:var(--cream-mute)] leading-relaxed">
              6496 FLORIN PERKINS RD<br/>
              SACRAMENTO CA 95828
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-4 pt-8 border-t border-[color:var(--rule-bright)] text-[10px] tracking-[0.22em] uppercase font-[family-name:var(--font-mono)] text-[color:var(--cream-dim)]">
          <span>© {new Date().getFullYear()} MICKY&apos;S TRUCK REPAIR INC ® · MINH TIEN</span>
          <span>UNIT / D-01 · BBB ACCREDITED 2017-12-29</span>
        </div>
      </div>
    </footer>
  );
}
