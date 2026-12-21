export interface LanguageBreakdown {
  name: string;
  count: number;
  pct: number;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubActivityData {
  username: string;
  profileUrl: string;
  publicRepos: number;
  ownRepos: number;
  followers: number;
  topLanguages: LanguageBreakdown[];
  totalContributions: number | null;
  contributions: ContributionDay[];
  source: "live" | "partial" | "fallback";
  fetchedAt: string;
}

export interface LeetCodeStatsData {
  username: string;
  profileUrl: string;
  totalSolved: number;
  languages: { name: string; count: number }[];
  topics: { name: string; count: number }[];
  badges: { name: string; year: string; note: string }[];
  source: "live" | "fallback";
}

// Verified static fallback snapshot captured from GitHub API on 2026-12-21
export const GITHUB_FALLBACK: GitHubActivityData = {
  username: "lezcore1-max",
  profileUrl: "https://github.com/lezcore1-max",
  publicRepos: 20,
  ownRepos: 18,
  followers: 1,
  topLanguages: [
    { name: "Python", count: 12, pct: 80 },
    { name: "Jupyter Notebook", count: 2, pct: 13 },
    { name: "TypeScript", count: 1, pct: 7 },
  ],
  totalContributions: null,
  contributions: [],
  source: "fallback",
  fetchedAt: "2026-12-21",
};

// Verified profile snapshot supplied by user (global rank intentionally omitted)
export const LEETCODE_FALLBACK: LeetCodeStatsData = {
  username: "P2rEewDcgV",
  profileUrl: "https://leetcode.com/u/P2rEewDcgV/",
  totalSolved: 274,
  languages: [
    { name: "C++", count: 237 },
    { name: "MySQL", count: 31 },
    { name: "Python", count: 6 },
  ],
  topics: [
    { name: "Array", count: 127 },
    { name: "Dynamic Programming", count: 45 },
    { name: "Hash Table", count: 43 },
    { name: "DFS", count: 42 },
    { name: "BFS", count: 35 },
    { name: "Backtracking", count: 17 },
    { name: "Union-Find", count: 13 },
  ],
  badges: [
    {
      name: "50 Days Badge",
      year: "2026",
      note: "Consistent daily problem solving",
    },
    {
      name: "100 Days Badge",
      year: "2026",
      note: "Sustained C++ & algorithmic practice",
    },
  ],
  source: "fallback",
};
