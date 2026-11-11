"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";

const slides = [
  { image: "/images/2.jpeg", alt: "Ultimate frisbee diving catch" },
  { image: "/images/3.jpeg", alt: "Team huddle on the field" },
  { image: "/images/1.jpeg", alt: "Powerful disc throw" },
];

export function HeroCarousel() {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [current, setCurrent] = useState(0);
  const autoplay = useRef(Autoplay({ delay: 4000, stopOnInteraction: false }));

  // sync state safely
  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    onSelect();
    api.on("select", onSelect);

    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  const scrollPrev = useCallback(() => {
    api?.scrollPrev();
  }, [api]);

  const scrollNext = useCallback(() => {
    api?.scrollNext();
  }, [api]);

  return (
    <section id="home" className="relative h-screen h-svh w-full overflow-hidden">
      <Carousel
        setApi={setApi}
        opts={{ loop: true }}
        plugins={[autoplay.current]}
        className="h-full w-full"
      >
        <CarouselContent className="h-full ml-0">
          {slides.map((slide, index) => (
            <CarouselItem key={index} className="h-screen h-svh pl-0 relative">
              <div className="absolute inset-0">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  sizes="100vw"
                  priority={index === 0}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Heading */}
        <div className="pointer-events-none absolute inset-x-0 bottom-28 container mx-auto px-4">
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight drop-shadow-lg max-w-3xl">
            Goosebumps Ultimate Disc Club
          </h1>
        </div>

        {/* Controls */}
        <div className="absolute bottom-8 inset-x-0 container mx-auto px-4 flex items-center justify-between">
          
          {/* Arrows */}
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-muted-foreground/30 hover:border-primary hover:bg-primary/10 transition"
              type="button"
              onClick={scrollPrev}
              disabled={!api}
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="sr-only">Previous slide</span>
            </Button>

            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-muted-foreground/30 hover:border-primary hover:bg-primary/10 transition"
              type="button"
              onClick={scrollNext}
              disabled={!api}
            >
              <ChevronRight className="h-4 w-4" />
              <span className="sr-only">Next slide</span>
            </Button>
          </div>

          {/* Dots */}
          <div className="flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => api?.scrollTo(index)}
                className="group py-3"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={current === index ? "true" : undefined}
              >
                <span
                  className={`block h-1 rounded-full transition-all duration-300 ${
                    current === index
                      ? "w-8 bg-primary"
                      : "w-4 bg-muted-foreground/40 group-hover:bg-muted-foreground"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </Carousel>
    </section>
  );
}
