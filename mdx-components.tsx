import { A } from "@/components/ui/mdx/anchor";
import { Blockquote } from "@/components/ui/mdx/blockquote";
import { H2, H3 } from "@/components/ui/mdx/headline";
import { UL, OL, LI } from "@/components/ui/mdx/list";
import { P, Strong, EM } from "@/components/ui/mdx/paragraph";

import type { MDXComponents } from "mdx/types";

export const useMDXComponents = (): MDXComponents => ({
  h1: ({ children, id }) => (
    <h1 id={id} className="mt-8 mb-4 text-3xl font-bold">
      {children}
    </h1>
  ),
  h2: H2,
  h3: H3,
  p: P,
  em: EM,
  strong: Strong,
  a: A,
  ul: UL,
  ol: OL,
  li: LI,
  code: ({ children }) => <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">{children}</code>,
  blockquote: Blockquote,
});
