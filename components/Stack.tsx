import TechNetwork from './TechNetwork';

export default function Stack() {
  return (
    <section id="stack" className="border-t border-line px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-8 font-mono text-xs uppercase tracking-widest2 text-signal">
          02 / Technology
        </p>
        <h2 className="mb-16 max-w-2xl font-display font-medium leading-[0.95] tracking-tightest text-clamp-h1 text-ink">
          The Tools
          <br />
          Behind The Work.
        </h2>
        <TechNetwork />
      </div>
    </section>
  );
}
