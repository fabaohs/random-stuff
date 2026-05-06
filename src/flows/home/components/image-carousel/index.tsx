import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

import Autoplay from "embla-carousel-autoplay"
import type { IImageCarouselProps } from "./types"

export function ImageCarousel({ images }: IImageCarouselProps) {
  return (
    <Carousel
      opts={{ loop: true, align: "center" }}
      plugins={[Autoplay({ delay: 4000, stopOnInteraction: false })]}
      className="mx-auto w-full max-w-md"
    >
      <CarouselContent>
        {images.map((image, i) => (
          <CarouselItem key={i} className="basis-full">
            <div className="relative mx-auto w-full">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/20 via-accent/20 to-transparent blur-xl" />
              <div className="relative overflow-hidden rounded-[1.5rem] border border-border/60 bg-card p-2 shadow-[var(--shadow-frame)]">
                <img
                  src={image}
                  alt="Lembrança"
                  className="aspect-square w-full rounded-[1rem] object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden sm:flex" />
      <CarouselNext className="hidden sm:flex" />
    </Carousel>
  )
}
