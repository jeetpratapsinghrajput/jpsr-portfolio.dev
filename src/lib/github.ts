import { cacheLife } from "next/cache";

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubActivityData {
  username: string;
  total: number;
  contributions: ContributionDay[];
  isFallback: boolean;
}

interface JogruberResponse {
  total?: {
    lastYear?: number;
  };
  contributions?: Array<{
    date: string;
    count: number;
    level: number;
  }>;
}

function buildFallbackActivity(username: string): GitHubActivityData {
  const days: ContributionDay[] = [];
  const today = new Date("2026-12-25T00:00:00Z");

  for (let i = 364; i >= 0; i--) {
    const d = new Date(today);
    d.setUTCDate(d.getUTCDate() - i);
    const iso = d.toISOString().slice(0, 10);
    days.push({ date: iso, count: 0, level: 0 });
  }

  return {
    username,
    total: 0,
    contributions: days,
    isFallback: true,
  };
}

export async function getGitHubActivity(
  username: string
): Promise<GitHubActivityData> {
  "use cache";
  cacheLife("hours");

  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(
        username
      )}?y=last`,
      {
        headers: {
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(8000),
      }
    );

    if (!res.ok) {
      return buildFallbackActivity(username);
    }

    const data = (await res.json()) as JogruberResponse;
    const raw = Array.isArray(data.contributions) ? data.contributions : [];

    if (raw.length === 0) {
      return buildFallbackActivity(username);
    }

    const contributions: ContributionDay[] = raw.map((day) => ({
      date: day.date,
      count: typeof day.count === "number" ? day.count : 0,
      level: Math.min(4, Math.max(0, Math.round(day.level || 0))) as
        | 0
        | 1
        | 2
        | 3
        | 4,
    }));

    const total =
      typeof data.total?.lastYear === "number"
        ? data.total.lastYear
        : contributions.reduce((sum, d) => sum + d.count, 0);

    return {
      username,
      total,
      contributions,
      isFallback: false,
    };
  } catch {
    return buildFallbackActivity(username);
  }
}
