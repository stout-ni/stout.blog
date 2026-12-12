import { env } from "@/lib/env";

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

export interface GithubLanguageUsage {
  name: string;
  color: string;
  size: number;
  percentage: number;
}

export const fetchContributionGraph = async (username: string): Promise<GithubContributionGraph | null> => {
  try {
    const query = `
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

    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      },
      body: JSON.stringify({ query, variables: { username } }),
      next: {
        revalidate: 60 * 60,
      },
    });

    const { data } = await response.json();
    const calendar = data.user?.contributionsCollection?.contributionCalendar;

    if (!calendar) {
      return null;
    }

    return {
      totalContributions: calendar.totalContributions,
      weeks: calendar.weeks,
    };
  } catch (error) {
    console.error("Error fetching GitHub contributions:", error);
    return null;
  }
};
