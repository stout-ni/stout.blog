import { Octokit } from "octokit";
import type { GraphQlQueryResponseData } from "@octokit/graphql";
import type { GithubContributionGraph } from "@/types/github";

export const getGithubContributionGraph = async (username: string): Promise<GithubContributionGraph | null> => {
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
