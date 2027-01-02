"use client";

import React from "react";

import { ArrowUpRightIcon } from "lucide-react";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

import type { InstagramPost, InstagramProfileData } from "@/lib/bento/helpers/instagram";

interface WallSlot {
  left: string;
  top: string;
  rotate: number;
  zIndex: number;
}

/**
 * Curated initial scatter for 8 framed prints across the 2x2 bento wall,
 * leaving breathing room in the top-left for the BentoCard header.
 */
const WALL_SLOTS: readonly WallSlot[] = [
  { left: "5%", top: "17%", rotate: -7, zIndex: 2 },
  { left: "34%", top: "13%", rotate: 4, zIndex: 3 },
  { left: "64%", top: "17%", rotate: -4.5, zIndex: 4 },
  { left: "19%", top: "36%", rotate: 5.5, zIndex: 5 },
  { left: "52%", top: "37%", rotate: -6, zIndex: 6 },
  { left: "6%", top: "57%", rotate: 4.5, zIndex: 7 },
  { left: "37%", top: "55%", rotate: -5, zIndex: 8 },
  { left: "65%", top: "56%", rotate: 6.5, zIndex: 1 },
];

const formatPostDate = (timestamp?: string): string | null => {
  if (!timestamp) return null;

  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return null;

  const year = String(date.getUTCFullYear()).slice(-2);
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  return `${year}.${month}`;
};

const PictureCard = ({
  post,
  index,
  slot,
  zIndex,
  username,
  wallRef,
  onBringToFront,
}: {
  post: InstagramPost | null;
  index: number;
  slot: WallSlot;
  zIndex: number;
  username: string;
  wallRef: React.RefObject<HTMLDivElement | null>;
  onBringToFront: (index: number) => void;
}) => {
  const frameNumber = String(index + 1).padStart(2, "0");
  const dateLabel = formatPostDate(post?.timestamp);

  return (
    <motion.div
      drag
      dragConstraints={wallRef}
      dragElastic={0.14}
      dragMomentum
      dragTransition={{ bounceStiffness: 280, bounceDamping: 26, power: 0.22, timeConstant: 180 }}
      initial={{ rotate: slot.rotate }}
      whileHover={{ scale: 1.045, rotate: slot.rotate * 0.4 }}
      whileDrag={{ scale: 1.09, rotate: 0 }}
      transition={{ type: "spring", stiffness: 360, damping: 28 }}
      onPointerDown={() => onBringToFront(index)}
      onDragStart={() => {
        onBringToFront(index);
      }}
      style={{ left: slot.left, top: slot.top, zIndex }}
      className={cn(
        "group/photo absolute w-[29%] max-w-40 min-w-22 cursor-grab touch-none select-none",
        "rounded-lg bg-[#fafdfe] p-1.5 pb-5 ring-1 ring-foreground/10",
        "shadow-[0_4px_14px_-2px_rgba(10,42,51,0.16),0_1px_3px_rgba(10,42,51,0.08)]",
        "hover:shadow-[0_12px_28px_-4px_rgba(10,42,51,0.22),0_4px_10px_rgba(10,42,51,0.1)]",
        "active:cursor-grabbing active:shadow-[0_22px_38px_-6px_rgba(10,42,51,0.3)]",
        "dark:bg-[#141a2e] dark:ring-white/12",
        "dark:shadow-[0_8px_22px_-4px_rgba(0,0,0,0.6),0_1px_2px_rgba(143,211,255,0.06)]",
        "dark:hover:shadow-[0_14px_30px_-4px_rgba(0,0,0,0.72),0_0_0_1px_rgba(143,211,255,0.18)]",
        "dark:active:shadow-[0_24px_44px_-6px_rgba(0,0,0,0.85)]",
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 left-1/2 z-10 size-1.5 -translate-x-1/2 rounded-full bg-primary/55 shadow-[0_1px_1px_rgba(0,0,0,0.25)] ring-1 ring-white/60 dark:bg-primary/80 dark:ring-black/40"
      />

      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-muted">
        {post ? (
          // oxlint-disable-next-line next/no-img-element
          <img
            src={post.imageUrl}
            alt={post.caption || `Instagram post by @${username}`}
            draggable={false}
            className="pointer-events-none size-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="size-full bg-linear-to-br from-secondary/70 via-muted to-accent/50" />
        )}
      </div>

      <div className="mt-1.5 flex items-center justify-between px-0.5 font-mono text-[9px] tracking-wider text-foreground/45">
        <span>{frameNumber}</span>
        {dateLabel ? (
          <span>{dateLabel}</span>
        ) : (
          <span className="max-w-[70%] truncate">{post?.caption ? post.caption : `@${username}`}</span>
        )}
      </div>
    </motion.div>
  );
};

export const InstagramFeed = ({
  className,
  identity,
  data,
}: {
  className?: string;
  identity: string;
  data: InstagramProfileData | null;
}) => {
  const username = data?.username ?? identity;
  const posts = data?.posts.slice(0, WALL_SLOTS.length) ?? [];

  const wallRef = React.useRef<HTMLDivElement>(null);
  const topZRef = React.useRef(WALL_SLOTS.length + 1);

  const [zIndices, setZIndices] = React.useState<number[]>(() => WALL_SLOTS.map((slot) => slot.zIndex));

  const handleBringToFront = React.useCallback((index: number) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;

    setZIndices((prev) => {
      if (prev[index] === nextZ) return prev;
      const next = [...prev];
      next[index] = nextZ;
      return next;
    });
  }, []);

  return (
    <div
      ref={wallRef}
      className={cn(
        "pointer-events-auto relative size-full overflow-hidden",
        // Subtle halftone dot-grid wall backdrop matching the site's ink palette
        "bg-[radial-gradient(color-mix(in_oklab,var(--foreground)_11%,transparent)_1px,transparent_1px)] bg-size-[16px_16px]",
        className,
      )}
    >
      <div className="pointer-events-auto absolute top-5 right-5 z-30 flex items-center gap-1.5">
        <a
          href={`https://www.instagram.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open @${username} on Instagram`}
          className={cn(
            "inline-flex size-8 items-center justify-center rounded-full",
            "bg-background/85 text-foreground/70 ring-1 ring-border backdrop-blur-md",
            "transition-colors hover:bg-background hover:text-foreground",
          )}
        >
          <ArrowUpRightIcon className="size-4" />
        </a>
      </div>

      <div className="relative isolate z-0 size-full">
        {WALL_SLOTS.map((slot, index) => (
          <PictureCard
            key={posts[index]?.id ?? `slot-${index}`}
            post={posts[index] ?? null}
            index={index}
            slot={slot}
            zIndex={zIndices[index] ?? slot.zIndex}
            username={username}
            wallRef={wallRef}
            onBringToFront={handleBringToFront}
          />
        ))}
      </div>
    </div>
  );
};
