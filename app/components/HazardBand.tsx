export default function HazardBand() {
  return (
    <section aria-hidden className="relative">
      <div className="hazard-stripes h-4 w-full" />
      <div className="bg-[color:var(--bg)] border-y-2 border-[color:var(--cream)] py-5 px-6 md:px-10 flex items-center justify-between gap-6 flex-wrap font-[family-name:var(--font-mono)] text-[10px] tracking-[0.32em] uppercase text-[color:var(--cream-mute)]">
        <span>[ 6496 FLORIN PERKINS RD · SACRAMENTO CA 95828 ]</span>
        <span>[ MONDAY – FRIDAY · 08:00 – 17:00 ]</span>
        <span>[ COMMERCIAL · DIESEL · SEMI · FLEET ]</span>
      </div>
      <div className="hazard-stripes h-4 w-full" />
    </section>
  );
}
