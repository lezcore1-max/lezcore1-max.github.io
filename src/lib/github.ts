import {
  GITHUB_FALLBACK,
  type ContributionDay,
  type GitHubActivityData,
  type LanguageBreakdown,
} from "@/data/activity";
import { PROFILE } from "@/data/profile";

interface GitHubUserResponse {
  public_repos?: number;
  followers?: number;
}

interface GitHubRepoResponse {
  language: string | null;
  fork: boolean;
}

interface ContributionsApiResponse {
  total?: Record<string, number>;
  contributions?: Array<{
    date: string;
    count: number;
    level: number;
  }>;
}

async function fetchJsonWithTimeout<T>(
  url: string,
  timeoutMs = 7000
): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "vansh-sharma-portfolio-build",
        Accept: "application/vnd.github+json",
      },
      signal: controller.signal,
      cache: "force-cache",
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function getGitHubActivity(): Promise<GitHubActivityData> {
  const username = PROFILE.githubUsername;
  const [user, repos, contribRes] = await Promise.all([
    fetchJsonWithTimeout<GitHubUserResponse>(
      `https://api.github.com/users/${username}`
    ),
    fetchJsonWithTimeout<GitHubRepoResponse[]>(
      `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`
    ),
    fetchJsonWithTimeout<ContributionsApiResponse>(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`
    ),
  ]);

  let topLanguages: LanguageBreakdown[] = GITHUB_FALLBACK.topLanguages;
  let publicRepos = GITHUB_FALLBACK.publicRepos;
  let ownRepos = GITHUB_FALLBACK.ownRepos;
  let followers = GITHUB_FALLBACK.followers;

  const hasGitHubApi = Boolean(user || repos);

  if (typeof user?.public_repos === "number") {
    publicRepos = user.public_repos;
  }
  if (typeof user?.followers === "number") {
    followers = user.followers;
  }
  if (Array.isArray(repos) && repos.length > 0) {
    const original = repos.filter((r) => !r.fork);
    ownRepos = original.length;
    const counts = new Map<string, number>();
    for (const repo of original) {
      if (!repo.language) continue;
      counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    }
    const totalWithLang = Array.from(counts.values()).reduce((a, b) => a + b, 0);
    if (totalWithLang > 0) {
      topLanguages = Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([name, count]) => ({
          name,
          count,
          pct: Math.round((count / totalWithLang) * 100),
        }));
    }
  }

  let contributions: ContributionDay[] = [];
  let totalContributions: number | null = null;
  if (contribRes?.contributions && Array.isArray(contribRes.contributions)) {
    contributions = contribRes.contributions
      .filter((d) => typeof d.date === "string" && typeof d.count === "number")
      .map((d) => ({
        date: d.date,
        count: d.count,
        level: Math.min(4, Math.max(0, Math.round(d.level))) as 0 | 1 | 2 | 3 | 4,
      }));
    const lastYearTotal = contribRes.total?.lastYear;
    totalContributions =
      typeof lastYearTotal === "number"
        ? lastYearTotal
        : contributions.reduce((acc, d) => acc + d.count, 0);
  }

  const hasContributions = contributions.length > 0;
  const source: GitHubActivityData["source"] =
    hasGitHubApi && hasContributions
      ? "live"
      : hasGitHubApi || hasContributions
        ? "partial"
        : "fallback";

  return {
    username,
    profileUrl: PROFILE.githubUrl,
    publicRepos,
    ownRepos,
    followers,
    topLanguages,
    totalContributions,
    contributions,
    source,
    fetchedAt: new Date().toISOString().slice(0, 10),
  };
}
