declare module "*.md" {
  const content: React.ComponentType<any>;
  export default content;
}
declare module "*.mdx" {
  const content: React.ComponentType<any>;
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
