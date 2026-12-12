import { cn } from "@/lib/utils";

import type { GithubContributionLevel, GithubContributionGraph } from "@/lib/bento/helpers/github";

const GRID_SIZE = 12;
const GRID_GAP = 4;
const DAYS_A_WEEK = 7;
const WEEKS = 30;
const MONTHS_HEIGHT = 20;

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const CELL_FILL_CLASSNAMES: Record<GithubContributionLevel, string> = {
  NONE: "fill-muted",
  FIRST_QUARTILE: "fill-green-200 dark:fill-green-800",
  SECOND_QUARTILE: "fill-green-300 dark:fill-green-600",
  THIRD_QUARTILE: "fill-green-500 dark:fill-green-500",
  FOURTH_QUARTILE: "fill-green-600 dark:fill-green-400",
};

type Contributions = GithubContributionGraph["weeks"][number]["contributionDays"];

const ContributionGraphMonths = ({ contributions }: { contributions: Contributions }) => {
  const monthLabels = [];

  let lastMonth = -1;
  let lastColPlaced = -4;
  for (let col = 0; col < WEEKS; col++) {
    const item = contributions[col * DAYS_A_WEEK];
    if (!item) continue;

    const month = new Date(item.date).getUTCMonth();

    if (month !== lastMonth) {
      if (col - lastColPlaced >= 3 && col < WEEKS - 1) {
        monthLabels.push({ col, text: MONTHS_SHORT[month] });
        lastColPlaced = col;
      }
      lastMonth = month;
    }
  }

  return (
    <g>
      {monthLabels.map(({ col, text }) => (
        <text
          key={`${col}-${text}`}
          className="font-mono opacity-50"
          x={col * 16}
          y={10}
          fill="currentColor"
          fontSize="10"
        >
          {text}
        </text>
      ))}
    </g>
  );
};

const ContributionGraphCells = ({ contributions }: { contributions: Contributions }) => {
  return (
    <g>
      {contributions.map((contribution, number) => {
        const week = Math.floor(number / DAYS_A_WEEK);
        const day = number % DAYS_A_WEEK;

        return (
          <rect
            key={contribution.date}
            className={CELL_FILL_CLASSNAMES[contribution.contributionLevel]}
            x={week * (GRID_SIZE + GRID_GAP) + 0.5}
            y={day * (GRID_SIZE + GRID_GAP) + 0.5 + MONTHS_HEIGHT}
            width={GRID_SIZE}
            height={GRID_SIZE}
            rx="2.5"
            ry="2.5"
          />
        );
      })}
    </g>
  );
};

export const ContributionGraph = ({
  className,
  data,
  ...props
}: React.SVGProps<SVGSVGElement> & { data: GithubContributionGraph | null }) => {
  const { weeks = [] } = data || {};

  const contributions = weeks.slice(-1 * WEEKS).flatMap((week) => week.contributionDays);

  const graphWidth = WEEKS * GRID_SIZE + (WEEKS - 1) * GRID_GAP;
  const graphHeight = DAYS_A_WEEK * GRID_SIZE + (DAYS_A_WEEK - 1) * GRID_GAP + MONTHS_HEIGHT;

  return (
    <svg
      className={cn("hover:*:opacity-45", className)}
      {...props}
      viewBox={`0 0 ${graphWidth} ${graphHeight}`}
      role="img"
    >
      <ContributionGraphMonths contributions={contributions} />
      <ContributionGraphCells contributions={contributions} />
    </svg>
  );
};
