import { codeToHtml, type BundledLanguage } from "shiki";

import { cn } from "@/lib/utils";

export const CodeBlock = async ({ code, language }: { code: string; language: BundledLanguage | "plaintext" }) => {
  "use cache";

  const html = await codeToHtml(code, {
    theme: "ayu-light",
    lang: language,
    transformers: [
      {
        pre(node) {
          const className = "rounded-lg p-4 text-left font-mono text-sm";
          this.addClassToHast(node, className);
        },
        code(node) {
          const className = "w-full block overflow-x-auto";
          this.addClassToHast(node, className);
        },
        line(node) {
          const className = cn(
            "leading-relaxed transition-colors [counter-increment:line]",
            "before:inline-block before:w-8 before:pr-4 before:tabular-nums before:content-[counters(line,'')] before:select-none",
          );
          this.addClassToHast(node, className);
        },
      },
    ],
  });

  return (
    <div
      className="relative my-4 overflow-hidden rounded-lg border shadow-card"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
