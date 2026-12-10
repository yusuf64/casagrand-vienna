"use client";

import Image from "next/image";
import { useMemo, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { EffectCoverflow, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";

export type SymphonySlide = {
  src: string;
  alt: string;
  caption?: string;
};

type VisualSymphonySliderProps = {
  slides: SymphonySlide[];
  className?: string;
  /** Dark gallery section vs cream floor-plan section */
  tone?: "dark" | "light";
  objectFit?: "cover" | "contain";
  onSlideClick?: (slide: SymphonySlide, index: number) => void;
};

export default function VisualSymphonySlider({
  slides,
  className = "",
  tone = "dark",
  objectFit = "cover",
  onSlideClick,
}: VisualSymphonySliderProps) {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const slideItems = useMemo(
    () => slides.filter((slide) => Boolean(slide.src)),
    [slides]
  );

  if (slideItems.length === 0) return null;

  const canLoop = slideItems.length > 2;
  const arrowTone =
    tone === "dark"
      ? "border-white/25 bg-white/15 text-white hover:bg-white/25"
      : "border-zinc-200 bg-white text-zinc-800 shadow-sm hover:border-[var(--accent)]/40 hover:text-[var(--accent)]";

  return (
    <div className={`visual-symphony relative ${className}`}>
      <Swiper
        modules={[EffectCoverflow, Navigation]}
        effect="coverflow"
        grabCursor
        centeredSlides
        slidesPerView="auto"
        loop={canLoop}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 100,
          modifier: 2.5,
          slideShadows: false,
        }}
        onBeforeInit={(swiper: SwiperType) => {
          const navigation = swiper.params.navigation;
          if (navigation && typeof navigation !== "boolean") {
            navigation.prevEl = prevRef.current;
            navigation.nextEl = nextRef.current;
          }
        }}
        onSwiper={(swiper) => {
          // Re-bind nav after refs mount
          setTimeout(() => {
            if (!swiper.destroyed && swiper.navigation) {
              const navigation = swiper.params.navigation;
              if (navigation && typeof navigation !== "boolean") {
                navigation.prevEl = prevRef.current;
                navigation.nextEl = nextRef.current;
              }
              swiper.navigation.destroy();
              swiper.navigation.init();
              swiper.navigation.update();
            }
          });
        }}
        className="visual-symphony-swiper !overflow-visible"
      >
        {slideItems.map((slide, index) => {
          const frameClass = `block w-full overflow-hidden rounded-[10px] bg-white text-left shadow-[0_6px_20px_rgba(0,0,0,0.15)] ${
            objectFit === "contain" ? "border border-zinc-100" : ""
          } ${onSlideClick ? "cursor-zoom-in" : ""}`;
          const media = (
            <div
              className={`relative w-full ${
                objectFit === "contain" ? "aspect-[4/3] bg-white" : "aspect-[16/10]"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                className={objectFit === "contain" ? "object-contain p-3" : "object-cover"}
                sizes="(max-width: 768px) 78vw, 70vw"
              />
            </div>
          );

          return (
            <SwiperSlide
              key={`${slide.src}-${index}`}
              className="!w-[78%] max-w-[900px] md:!w-[70%]"
            >
              {onSlideClick ? (
                <button
                  type="button"
                  className={frameClass}
                  onClick={() => onSlideClick(slide, index)}
                >
                  {media}
                </button>
              ) : (
                <div className={frameClass}>{media}</div>
              )}
              {slide.caption ? (
                <p
                  className={`mt-3 text-center text-sm font-semibold ${
                    tone === "dark" ? "text-white/85" : "text-zinc-800"
                  }`}
                >
                  {slide.caption}
                </p>
              ) : null}
            </SwiperSlide>
          );
        })}
      </Swiper>

      <button
        ref={prevRef}
        type="button"
        aria-label="Previous slide"
        className={`absolute left-1 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-md transition md:left-2 md:h-12 md:w-12 ${arrowTone}`}
      >
        <ChevronLeft size={22} aria-hidden />
      </button>
      <button
        ref={nextRef}
        type="button"
        aria-label="Next slide"
        className={`absolute right-1 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-md transition md:right-2 md:h-12 md:w-12 ${arrowTone}`}
      >
        <ChevronRight size={22} aria-hidden />
      </button>
    </div>
  );
}
