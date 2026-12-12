import Image from "next/image";

import { Carousel, CarouselContent, CarouselItem } from "@/core/components/ui/carousel";

import { defineHandler } from "../helpers/factory";

import type { BentoHandler, BentoTypeOf } from "../types";

export const imageHandler: BentoHandler = defineHandler<"image">(
  (item): item is BentoTypeOf<"image"> => item.type === "image",
  async ({ images }) => ({
    background:
      images.length > 0 ? (
        <Carousel>
          <CarouselContent>
            {images.map(({ url, alt, ...image }) => (
              <CarouselItem key={url}>
                <Image src={url} alt={alt ?? "Gallery image"} {...image} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      ) : null,
  }),
);
