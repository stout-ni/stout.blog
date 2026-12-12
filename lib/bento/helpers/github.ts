import "server-only";
import { cacheLife, cacheTag } from "next/cache";

import { env } from "@/lib/env";

const REQUEST_TIMEOUT_MS = 8_000;

export type GithubContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";
export interface GithubContributionGraph {
  totalContributions: number;
  weeks: {
    contributionDays: {
      date: string;
      contributionCount: number;
      contributionLevel: GithubContributionLevel;
    }[];
  }[];
}

const CONTRIBUTIONS_QUERY = `
  query($username: String!) {
    user(login: $username) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

export const fetchContributionGraph = async (username: string): Promise<GithubContributionGraph | null> => {
  "use cache";

  cacheLife("hours");
  cacheTag("github-contributions", `github-contributions-${username}`);

  const token = env.GITHUB_TOKEN;
  if (!token) {
    console.warn("GITHUB_TOKEN is not configured; skipping GitHub contributions request.");
    return null;
  }

  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: CONTRIBUTIONS_QUERY, variables: { username } }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!response.ok) {
      console.error(`GitHub GraphQL request failed (${response.status}):`, await response.text());
      return null;
    }

    const payload = (await response.json()) as {
      data?: {
        user?: {
          contributionsCollection?: {
            contributionCalendar?: GithubContributionGraph;
          };
        };
      };
    };

    const calendar = payload.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar) return null;

    return {
      totalContributions: calendar.totalContributions,
      weeks: calendar.weeks,
    };
  } catch (error) {
    console.error("Error fetching GitHub contributions:", error);
    return null;
  }
};
