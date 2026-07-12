import type { GithubContributionGraph } from "../handlers/helpers/github";

const GRID_SIZE = 12;
const GRID_GAP = 8;
const WEEKS_A_MONTH = 4;
const DAYS_A_WEEK = 7;
const MONTHS = 3;

const calculateCoordinates = (num: number) => {
  const week = Math.floor(num / DAYS_A_WEEK);
  const day = num % DAYS_A_WEEK;

  return {
    x: week * (GRID_SIZE + GRID_GAP) + 0.5,
    y: day * (GRID_SIZE + GRID_GAP) + 0.5,
  };
};

export const ContributionGraph = ({
  data,
  ...props
}: React.SVGProps<SVGSVGElement> & { data: GithubContributionGraph | null }) => {
  const { weeks = [] } = data || {};

  const contributions = weeks.slice(-1 * WEEKS_A_MONTH * MONTHS).flatMap((week) => week.contributionDays);

  const graphWidth = MONTHS * WEEKS_A_MONTH * GRID_SIZE + (MONTHS * WEEKS_A_MONTH - 1) * GRID_GAP + 1;
  const graphHeight = DAYS_A_WEEK * GRID_SIZE + (DAYS_A_WEEK - 1) * GRID_GAP + 1;

  return (
    <svg {...props} width={graphWidth} height={graphHeight} viewBox={`0 0 ${graphWidth} ${graphHeight}`}>
      {contributions.map((contribution, number) => {
        const rectProps: React.SVGProps<SVGRectElement> = {
          ...calculateCoordinates(number),
          width: GRID_SIZE,
          height: GRID_SIZE,
          rx: 2,
          fill: contribution.color,
          strokeWidth: 1,
          stroke: `color-mix(in oklab, ${contribution.color} 95%, black)`,
        };

        return <rect key={contribution.date} {...rectProps} />;
      })}
    </svg>
  );
};
