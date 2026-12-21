import { LEETCODE_FALLBACK, type LeetCodeStatsData } from "@/data/activity";

interface AlfaSolvedResponse {
  solvedProblem?: number;
}

/**
 * Optionally refreshes the headline solved count at build time from a public
 * LeetCode stats mirror with a short timeout. Topic breakdowns, language splits,
 * and 2026 streak badges always fall back to the verified profile snapshot.
 * Global rank is intentionally never fetched or displayed.
 */
export async function getLeetCodeStats(): Promise<LeetCodeStatsData> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);
  try {
    const res = await fetch(
      `https://alfa-leetcode-api.onrender.com/${LEETCODE_FALLBACK.username}/solved`,
      { signal: controller.signal, cache: "force-cache" }
    );
    if (!res.ok) return LEETCODE_FALLBACK;
    const data = (await res.json()) as AlfaSolvedResponse;
    if (typeof data?.solvedProblem === "number" && data.solvedProblem > 0) {
      return {
        ...LEETCODE_FALLBACK,
        totalSolved: data.solvedProblem,
        source: "live",
      };
    }
    return LEETCODE_FALLBACK;
  } catch {
    return LEETCODE_FALLBACK;
  } finally {
    clearTimeout(timer);
  }
}
