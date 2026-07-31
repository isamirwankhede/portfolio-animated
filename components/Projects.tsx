import ShoppyGram from './ShoppyGram';
import CareerLink from './CareerLink';

export default function Projects() {
  return (
    <section id="work" className="border-t border-line px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-8 font-mono text-xs uppercase tracking-widest2 text-signal">
          03 / Selected Work
        </p>
        <h2 className="mb-20 max-w-3xl font-display font-medium leading-[0.95] tracking-tightest text-clamp-h1 text-ink">
          Built To Solve
          <br />
          Real Problems.
        </h2>

        <div className="mb-32">
          <CareerLink />
        </div>
        <div>
          <ShoppyGram />
        </div>
      </div>
    </section>
  );
}
