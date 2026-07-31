import { NextResponse } from 'next/server';

export const revalidate = 3600; // cache for an hour

const USERNAME = 'isamirwankhede';

type Day = { date: string; count: number };

function computeStreaks(days: Day[]) {
  let longest = 0;
  let running = 0;
  let activeDays = 0;
  let total = 0;

  for (const d of days) {
    total += d.count;
    if (d.count > 0) {
      running += 1;
      activeDays += 1;
      longest = Math.max(longest, running);
    } else {
      running = 0;
    }
  }

  // current streak: walk backwards from the most recent day
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) current += 1;
    else break;
  }

  return { longest, current, activeDays, total };
}

export async function GET() {
  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    return NextResponse.json({
      configured: false,
      username: USERNAME,
      message:
        'Live contribution data requires a server-side GITHUB_TOKEN environment variable. See README for setup.',
    });
  }

  try {
    const query = `
      query ($login: String!) {
        user(login: $login) {
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                }
              }
            }
          }
        }
      }
    `;

    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query, variables: { login: USERNAME } }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { configured: true, error: 'GitHub API request failed', status: res.status },
        { status: 502 }
      );
    }

    const json = await res.json();
    const calendar = json?.data?.user?.contributionsCollection?.contributionCalendar;

    if (!calendar) {
      return NextResponse.json(
        { configured: true, error: 'Unexpected GitHub API response' },
        { status: 502 }
      );
    }

    const days: Day[] = calendar.weeks.flatMap((w: any) =>
      w.contributionDays.map((d: any) => ({ date: d.date, count: d.contributionCount }))
    );

    const streaks = computeStreaks(days);

    return NextResponse.json({
      configured: true,
      username: USERNAME,
      totalContributions: calendar.totalContributions,
      currentStreak: streaks.current,
      longestStreak: streaks.longest,
      activeDays: streaks.activeDays,
      days,
    });
  } catch (err) {
    return NextResponse.json({ configured: true, error: 'Failed to fetch GitHub data' }, { status: 500 });
  }
}
