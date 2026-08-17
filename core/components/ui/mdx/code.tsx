import { bundledLanguages, type BundledLanguage } from "shiki";

import { CodeBlock } from "@/core/components/custom/code-block";

export const InlineCode = (props: React.HTMLAttributes<HTMLElement>) => (
  <code className="rounded-md border px-1.5 py-0.5 font-mono text-sm leading-normal font-normal" {...props} />
);

export const Code = (props: React.HTMLAttributes<HTMLPreElement>) => {
  const children = props.children as React.ReactElement<any> | undefined;

  if (children?.props) {
    const { children: code, className = "" } = children.props;

    const matches = className.match(/language-(?<lang>.*)/);
    const language =
      matches?.groups?.lang && matches.groups.lang in bundledLanguages
        ? (matches.groups.lang as BundledLanguage)
        : "plaintext";

    return <CodeBlock code={code} language={language} />;
  }

  return null;
};
