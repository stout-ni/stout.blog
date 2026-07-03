import { Octokit } from "octokit";
import type { GraphQlQueryResponseData } from "@octokit/graphql";
import type { GithubContributionGraph, GithubLanguageUsage } from "@/types/github";

export const getContributionGraph = async (username: string): Promise<GithubContributionGraph | null> => {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    console.error("GITHUB_TOKEN is missing");
    return null;
  }

  try {
    const octokit = new Octokit({ auth: token });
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
                  color
                }
              }
            }
          }
        }
      }
    `;

    const response = await octokit.graphql<GraphQlQueryResponseData>(query, { username });

    // Using any for the response to bypass strict type checking on the graphql response
    const calendar = response.user?.contributionsCollection?.contributionCalendar;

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

export const getMostUsedLanguages = async (limit?: number): Promise<GithubLanguageUsage[] | null> => {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    console.error("GITHUB_TOKEN is missing");
    return null;
  }

  try {
    const octokit = new Octokit({ auth: token });
    // Note: We fetch the first 100 repositories. If the user has more, pagination would be required.
    // This query retrieves both PUBLIC and PRIVATE repositories owned by the user.
    const query = `
      query {
        viewer {
          repositories(first: 100, ownerAffiliations: OWNER, isFork: false) {
            nodes {
              name
              languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
                edges {
                  size
                  node {
                    name
                    color
                  }
                }
              }
            }
          }
        }
      }
    `;

    const response = await octokit.graphql<GraphQlQueryResponseData>(query);
    const repos = response.viewer?.repositories?.nodes;

    if (!repos || !Array.isArray(repos)) {
      return null;
    }

    const languageMap: Record<string, { size: number; color: string }> = {};
    let totalBytes = 0;

    for (const repo of repos) {
      const edges = repo?.languages?.edges;
      if (edges && Array.isArray(edges)) {
        for (const edge of edges) {
          const name = edge?.node?.name;
          const color = edge?.node?.color || "#cccccc";
          const size = edge?.size || 0;

          if (name) {
            if (!languageMap[name]) {
              languageMap[name] = { size: 0, color };
            }
            languageMap[name].size += size;
            totalBytes += size;
          }
        }
      }
    }

    if (totalBytes === 0) {
      return [];
    }

    const languages: GithubLanguageUsage[] = Object.entries(languageMap).map(([name, { size, color }]) => ({
      name,
      size,
      color,
      percentage: parseFloat(((size / totalBytes) * 100).toFixed(2)),
    }));

    // Sort descending by size
    languages.sort((a, b) => b.size - a.size);

    return limit && limit > 0 ? languages.slice(0, limit) : languages;
  } catch (error) {
    console.error("Error fetching GitHub most used languages:", error);
    return null;
  }
};
