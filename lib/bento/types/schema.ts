import { z } from "zod";

export const BENTO_ICON_NAMES = [
  "github",
  "gmail",
  "instagram",
  "letterboxd",
  "linkedin",
  "logo",
  "steam",
  "tiktok",
] as const;
export type BentoIconName = (typeof BENTO_ICON_NAMES)[number];

export const CUSTOM_COMPONENT_NAMES = ["instant-page", "keystone", "business-card", "visited-countries"] as const;
export type CustomComponentName = (typeof CUSTOM_COMPONENT_NAMES)[number];

const BaseBentoItem = z.object({
  id: z.string().optional(),
  icon: z.enum(BENTO_ICON_NAMES).optional(),
  iconColor: z.string().optional(),
  textColor: z.string().optional(),
  title: z.string().optional(),
  titleKey: z.string().optional(),
  description: z.string().optional(),
  descriptionKey: z.string().optional(),
  colSpan: z.number().int().min(1).max(4).default(1),
  rowSpan: z.number().int().min(1).max(4).default(1),
});

const TextItemSchema = BaseBentoItem.extend({
  type: z.literal("text"),
  content: z.string(),
});

const ImageItemSchema = BaseBentoItem.extend({
  type: z.literal("image"),
  images: z.array(
    z.object({
      url: z.string().min(1),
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
  coverImage: z.string().min(1).optional(),
  url: z.string().min(1),
});

const CustomItemSchema = BaseBentoItem.extend({
  type: z.literal("custom"),
  component: z.enum(CUSTOM_COMPONENT_NAMES),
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
