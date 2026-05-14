const STEPS = [
  {
    n: "01",
    title: "Call the bay or roll in.",
    body: "Call 916-228-4296 or pull onto the lot at 6496 Florin Perkins Rd. Tell the bay what the truck is doing, what changed before it started, and how soon you need it back. Fleet customers can leave the keys in the drop box if we&apos;re closed.",
  },
  {
    n: "02",
    title: "Diagnostic on the OEM tool.",
    body: "The tractor goes on the lift or stays parked depending on the system being checked. We pull codes from the OEM scan tool — Insite, DDDL, Cat ET, PTT, ServiceRanger — not a generic OBD reader.",
  },
  {
    n: "03",
    title: "Owner reviews the diagnostic.",
    body: "Minh reads the printout before the customer does. If two failure modes match the codes, we test for both before writing the quote. The customer gets one clear path, not a hedge.",
  },
  {
    n: "04",
    title: "Written quote · approval required.",
    body: "Parts numbered. Labor hours quantified. Warranty terms attached. You sign before any wrench turns. If a job grows mid-repair, the work stops and we call you before continuing.",
  },
  {
    n: "05",
    title: "Repair · documented as we go.",
    body: "Every part replaced is photographed against the bench tag. Old parts stay labeled in a tray. PDF receipt is built as the job runs — when the truck is done, the paperwork is done.",
  },
  {
    n: "06",
    title: "Road test + final torque check.",
    body: "Every tractor leaves with a road test by the same tech who did the work. Final torque verified with a calibrated torque wrench. The truck is not returned to the customer until both happen.",
  },
  {
    n: "07",
    title: "PDF record sent.",
    body: "Final invoice and PM-record PDF emailed for fleet maintenance files. Includes parts numbers, labor codes, mileage, and the next-service recommendation if applicable.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-32 md:py-44 px-4 md:px-8 border-b-2 border-[color:var(--cream)]">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-12 mb-20 gap-6">
          <div className="md:col-span-7">
            <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.32em] uppercase text-[color:var(--amber)] mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[color:var(--amber)]" aria-hidden />
              §05 / WORK ORDER FLOW
            </div>
            <h2 className="font-[family-name:var(--font-display)] uppercase text-[color:var(--cream)] tracking-[-0.025em] leading-[0.85] text-5xl md:text-7xl">
              SEVEN STEPS<br/>
              FROM CALL<br/>
              <span className="text-[color:var(--amber)]">TO RECEIPT.</span>
            </h2>
          </div>
          <p className="md:col-span-5 md:pt-12 font-[family-name:var(--font-body)] text-[16px] text-[color:var(--cream-mute)] leading-relaxed">
            A clean work-order trail is the difference between a shop a fleet keeps using and one they switch away from after the first audit. This is the procedure every job follows. The customer can see every step.
          </p>
        </div>

        <ol className="grid gap-px bg-[color:var(--rule)] border-2 border-[color:var(--cream)]">
          {STEPS.map((s) => (
            <li key={s.n} className="bg-[color:var(--bg)] grid md:grid-cols-12 gap-4 md:gap-8 p-7 md:p-10 items-start">
              <div className="md:col-span-2 font-[family-name:var(--font-display)] uppercase text-[color:var(--amber)] text-5xl md:text-6xl tracking-tight leading-none">
                {s.n}
              </div>
              <h3 className="md:col-span-4 font-[family-name:var(--font-display)] uppercase text-[color:var(--cream)] text-2xl md:text-3xl leading-tight tracking-tight">
                {s.title}
              </h3>
              <p className="md:col-span-6 font-[family-name:var(--font-body)] text-[15px] md:text-[16px] text-[color:var(--cream-mute)] leading-relaxed">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
