export const Blockquote = ({ children, ...props }: React.HTMLAttributes<HTMLQuoteElement>) => (
  <blockquote className="my-8 w-full" {...props}>
    <div className="px-2 text-center text-3xl leading-relaxed italic">{children}</div>
  </blockquote>
);
