declare module "*.md" {
  const content: React.ComponentType<Record<string, unknown>>;
  export default content;
}

declare module "*.mdx" {
  const content: React.ComponentType<Record<string, unknown>>;
  export const metadata: {
    title: string;
    created: string;
    description?: string;
    coverImage?: string;
  };
  export default content;
}

declare module "*.svg" {
  const content: React.FC<React.SVGProps<SVGSVGElement>>;
  export default content;
}

declare module "*.glsl" {
  const value: string;
  export default value;
}

declare module "*.vert" {
  const value: string;
  export default value;
}

declare module "*.frag" {
  const value: string;
  export default value;
}
