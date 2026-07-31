'use client';

import { useEffect, useState } from 'react';
import { person } from '@/lib/data';
import ContributionGrid from './ContributionGrid';

type GithubData = {
  configured: boolean;
  username: string;
  totalContributions?: number;
  currentStreak?: number;
  longestStreak?: number;
  activeDays?: number;
  days?: { date: string; count: number }[];
  message?: string;
  error?: string;
};

export default function GithubActivity() {
  const [data, setData] = useState<GithubData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetch('/api/github')
      .then((r) => r.json())
      .then((json) => {
        if (mounted) setData(json);
      })
      .catch(() => {
        if (mounted) setData({ configured: false, username: person.githubUsername, error: 'Network error' });
      })
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section id="activity" className="border-t border-line px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-8 font-mono text-xs uppercase tracking-widest2 text-signal">04 / Activity</p>
        <h2 className="mb-14 max-w-2xl font-display font-medium leading-[0.95] tracking-tightest text-clamp-h1 text-ink">
          Code Is A
          <br />
          Daily Practice.
        </h2>

        <div className="mb-10 flex items-center justify-between">
          <a
            href={person.github}
            target="_blank"
            rel="noreferrer"
            data-cursor="button"
            className="font-mono text-xs uppercase tracking-widest2 text-ink-dim hover:text-signal"
          >
            @{person.githubUsername} ↗
          </a>
        </div>

        <div className="rounded-lg border border-line bg-bg-elevated p-6 md:p-8">
          {loading && (
            <p className="font-mono text-xs text-ink-faint">Loading live contribution data…</p>
          )}

          {!loading && data && data.configured && data.days && (
            <>
              <ContributionGrid days={data.days} />
              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
                <Metric label="Current Streak" value={`${data.currentStreak} days`} />
                <Metric label="Longest Streak" value={`${data.longestStreak} days`} />
                <Metric label="Total Contributions" value={`${data.totalContributions}`} />
                <Metric label="Active Days" value={`${data.activeDays}`} />
              </div>
            </>
          )}

          {!loading && data && !data.configured && (
            <p className="max-w-md font-mono text-xs leading-relaxed text-ink-faint">
              {data.message ??
                'Live GitHub contribution data is not connected yet — add a GITHUB_TOKEN environment variable to enable it (see README).'}
            </p>
          )}

          {!loading && data && data.configured && data.error && (
            <p className="max-w-md font-mono text-xs leading-relaxed text-ink-faint">
              Couldn&apos;t load live contribution data right now. Try again shortly.
            </p>
          )}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-8 sm:w-fit sm:grid-cols-2">
          <div>
            <p className="font-display text-4xl text-ink">500+</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-widest2 text-ink-dim">
              Problems Solved
            </p>
          </div>
          <div>
            <p className="font-display text-4xl text-ink">200+</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-widest2 text-ink-dim">
              Day Coding Streak
            </p>
          </div>
        </div>
        <p className="mt-4 max-w-lg text-xs text-ink-faint">
          Problem-solving and coding-streak figures reflect LeetCode / CodeChef practice and are
          tracked separately from the GitHub contribution graph above.
        </p>
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-display text-2xl text-ink md:text-3xl">{value}</p>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-ink-dim">{label}</p>
    </div>
  );
}
