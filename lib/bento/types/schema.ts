import { z } from "zod";

const BaseBentoItem = z.object({
  id: z.string().optional(),
  icon: z.string().optional(),
  iconColor: z.string().optional(),
  textColor: z.string().optional(),
  title: z.string().optional(),
  titleKey: z.string().optional(),
  description: z.string().optional(),
  descriptionKey: z.string().optional(),
  colSpan: z.number().min(1).max(4).default(1).optional(),
  rowSpan: z.number().min(1).max(4).default(1).optional(),
});

const TextItemSchema = BaseBentoItem.extend({
  type: z.literal("text"),
  content: z.string(),
});

const ImageItemSchema = BaseBentoItem.extend({
  type: z.literal("image"),
  images: z.array(
    z.object({
      url: z.url(),
      width: z.number(),
      height: z.number(),
      alt: z.string().optional(),
    }),
  ),
});

const LinkItemSchema = BaseBentoItem.extend({
  type: z.literal("link"),
  url: z.url(),
});

const IdentityItemSchema = BaseBentoItem.extend({
  type: z.literal("identity"),
  platform: z.enum(["email", "github", "instagram", "x", "steam"]),
  identity: z.string(),
  tweetId: z.string().optional(),
});

const BlogItemSchema = BaseBentoItem.extend({
  type: z.literal("blog"),
  title: z.string(),
  coverImage: z.url().optional(),
  url: z.url(),
});

const CustomItemSchema = BaseBentoItem.extend({
  type: z.literal("custom"),
  component: z.string(),
});

export const BentoItemSchema = z.discriminatedUnion("type", [
  TextItemSchema,
  ImageItemSchema,
  LinkItemSchema,
  IdentityItemSchema,
  BlogItemSchema,
  CustomItemSchema,
]);

export const parseBentoConfig = (config: unknown) => z.array(BentoItemSchema).parse(config);
