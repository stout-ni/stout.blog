import { A } from "@/core/components/ui/mdx/anchor";
import { Blockquote } from "@/core/components/ui/mdx/blockquote";
import { InlineCode, Code } from "@/core/components/ui/mdx/code";
import { H2, H3 } from "@/core/components/ui/mdx/headline";
import { UL, OL, LI } from "@/core/components/ui/mdx/list";
import { P, Strong, EM } from "@/core/components/ui/mdx/paragraph";

import type { MDXComponents } from "mdx/types";

export const useMDXComponents = (): MDXComponents => ({
  h2: H2,
  h3: H3,
  p: P,
  em: EM,
  strong: Strong,
  a: A,
  ul: UL,
  ol: OL,
  li: LI,
  code: InlineCode,
  pre: Code,
  blockquote: Blockquote,
});
