import { cn } from "@/lib/utils";

import type { InstagramProfileData } from "@/lib/bento/helpers/instagram";

interface InstagramFeedProps {
  className?: string;
  identity: string;
  data: InstagramProfileData | null;
}

const PLACEHOLDER_SLOTS = Array.from({ length: 6 }, (_, index) => index);

export const InstagramFeed = ({ className, identity, data }: InstagramFeedProps) => {
  const username = data?.username ?? identity;
  const posts = data?.posts.slice(0, 6) ?? [];

  return (
    <div className={cn("flex size-full flex-col p-6", className)}>
      <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-4 pt-12">
        {posts.length > 0
          ? posts.map((post) => (
              <div key={post.id} className="relative overflow-hidden rounded-lg bg-muted">
                {/* oxlint-disable-next-line next/no-img-element */}
                <img
                  src={post.imageUrl}
                  alt={post.caption || `Instagram post by @${username}`}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            ))
          : PLACEHOLDER_SLOTS.map((slot) => <div key={slot} className="rounded-lg bg-muted/50" />)}
      </div>
    </div>
  );
};
