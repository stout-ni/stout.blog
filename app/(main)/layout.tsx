import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const Header = () => (
  <header className="sticky top-8 flex h-full basis-36 flex-col gap-2">
    <ul className="flex flex-1 flex-col gap-2 *:flex-1">
      <li className="rounded-md bg-primary/20 p-3">
        <a>About</a>
      </li>
      <li className="rounded-md bg-primary/20 p-3">
        <a>Blog</a>
      </li>
      <li className="rounded-md bg-primary/20 p-3">
        <a>Contact</a>
      </li>
    </ul>
  </header>
);

export default ({ children }: Readonly<React.PropsWithChildren>) => (
  <div className="flex flex-1 gap-4 p-8">
    <Header />
    <main className="flex flex-1 flex-col">{children}</main>
    <Analytics />
    <SpeedInsights />
  </div>
);
