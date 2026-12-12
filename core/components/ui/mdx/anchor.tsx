import { ExternalLink } from "lucide-react";

import { isExternalHref } from "@/lib/utils";

export const A = ({ children, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
  const isExternalLink = href ? isExternalHref(href) : false;

  return (
    <a
      className="border-b border-b-transparent text-primary transition-colors hover:border-b-current"
      href={href}
      target={isExternalLink ? "_blank" : undefined}
      rel={isExternalLink ? "noopener noreferrer" : undefined}
      {...props}
    >
      {children}
      {isExternalLink && <ExternalLink className="ml-1 inline-flex size-4 items-center align-middle" />}
    </a>
  );
};
