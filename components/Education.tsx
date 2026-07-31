import { education } from '@/lib/data';

export default function Education() {
  return (
    <section id="education" className="border-t border-line px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-8 font-mono text-xs uppercase tracking-widest2 text-signal">
          {education.eyebrow}
        </p>

        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <h3 className="mb-2 font-display text-3xl text-ink md:text-5xl">{education.degree}</h3>
            <p className="font-mono text-sm text-ink-dim">{education.period}</p>
          </div>
          <div className="md:col-span-4 md:text-right">
            <p className="font-display text-5xl text-signal">{education.cgpa}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-widest2 text-ink-dim">CGPA</p>
          </div>
        </div>

        {/* <div className="mt-10 flex flex-wrap gap-10 border-t border-line pt-8">
          {education.prior.map((p) => (
            <div key={p.label}>
              <p className="font-mono text-[11px] uppercase tracking-widest2 text-ink-faint">
                {p.label}
              </p>
              <p className="mt-1 font-display text-xl text-ink">{p.value}</p>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
}
