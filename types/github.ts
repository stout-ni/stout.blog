export interface GithubContributionDay {
  date: string;
  contributionCount: number;
  color: string;
}

export interface GithubContributionWeek {
  contributionDays: GithubContributionDay[];
}

export interface GithubContributionGraph {
  totalContributions: number;
  weeks: GithubContributionWeek[];
}
