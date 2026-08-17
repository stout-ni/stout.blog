import Image from "next/image";

import { Carousel, CarouselContent, CarouselItem } from "@/core/components/ui/carousel";

import { defineHandler } from "../helpers/factory";

import type { BentoHandler, BentoTypeOf } from "../types";

export const imageHandler: BentoHandler = defineHandler<"image">(
  (item): item is BentoTypeOf<"image"> => item.type === "image",
  async ({ images }) => ({
    background: (
      <Carousel>
        <CarouselContent>
          {images.map(({ url, ...image }) => (
            <CarouselItem key={url}>
              <Image src={url} alt="image" {...image} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    ),
  }),
);
