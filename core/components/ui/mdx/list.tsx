import { CornerDownRight } from "lucide-react";

export const UL = (props: React.HTMLAttributes<HTMLUListElement>) => (
  <ul className="list-outside list-image-none space-y-2" {...props} />
);

export const OL = (props: React.OlHTMLAttributes<HTMLOListElement>) => (
  <ol
    className="list-outside space-y-2 **:data-arrow:hidden *:[li]:[counter-increment:li] *:[li]:before:tabular-nums *:[li]:before:content-[counters(li,'.')_'.']"
    {...props}
  />
);

export const LI = ({ children, ...props }: React.LiHTMLAttributes<HTMLLIElement>) => (
  <li className="flex gap-x-2 leading-loose" {...props}>
    <CornerDownRight data-arrow className="size-6" />
    {children}
  </li>
);
