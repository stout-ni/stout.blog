import { ExternalLink } from "lucide-react";

export const A = ({ children, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
  const isExternalLink = href?.startsWith("https");

  return (
    <a
      className="border-b border-b-transparent text-primary transition-colors hover:border-b-current"
      href={href}
      target={isExternalLink ? "_blank" : "_self"}
      {...props}
    >
      {children}
      {isExternalLink && <ExternalLink className="ml-1 inline-flex size-4 items-center align-middle" />}
    </a>
  );
};
