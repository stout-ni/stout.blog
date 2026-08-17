export const P = (props: React.HTMLAttributes<HTMLParagraphElement>) => <p className="my-4" {...props} />;

export const Strong = (props: React.HTMLAttributes<HTMLParagraphElement>) => (
  <strong className="font-medium" {...props} />
);

export const EM = (props: React.HTMLAttributes<HTMLParagraphElement>) => (
  <em className="font-medium tracking-tight" {...props} />
);
