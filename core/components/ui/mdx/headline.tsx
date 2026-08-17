import { LinkIcon } from "lucide-react";
import Link from "next/link";

const HeadlineAnchor = ({ id }: { id?: string }) => (
  <Link
    className="ml-1 inline-flex items-center align-middle opacity-0 transition-opacity hover:opacity-100"
    href={`#${id}`}
  >
    <LinkIcon className="size-4" />
  </Link>
);

export const H2 = ({ children, id, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
  <div className="mt-16 mb-4 flex flex-nowrap items-center gap-x-1">
    <h2 id={id} className="text-lg font-semibold" {...props}>
      {children}
      <HeadlineAnchor id={id} />
    </h2>
    <hr className="flex-1" />
  </div>
);

export const H3 = ({ children, id, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h3 id={id} className="mt-8 mb-4 font-medium" {...props}>
    {children}
    <HeadlineAnchor id={id} />
  </h3>
);
