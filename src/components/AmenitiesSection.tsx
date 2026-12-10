"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import type { LandingPageAcf } from "@/lib/types";
import { getImageAlt, getImageUrl } from "@/lib/utils";

interface AmenitiesSectionProps {
  data: LandingPageAcf;
}

const TILES_PER_SLIDE = 18;

export default function AmenitiesSection({ data }: AmenitiesSectionProps) {
  const amenities = data.amenities_list ?? [];
  const featuredUrl = getImageUrl(data.amenities_featured_image);
  const [slide, setSlide] = useState(0);

  const slides = useMemo(() => {
    const chunks: (typeof amenities)[] = [];
    for (let i = 0; i < amenities.length; i += TILES_PER_SLIDE) {
      chunks.push(amenities.slice(i, i + TILES_PER_SLIDE));
    }
    return chunks.length ? chunks : [[]];
  }, [amenities]);

  if (amenities.length === 0 && !featuredUrl) return null;

  return (
    <>
      {/* Lifestyle band */}
      <section id="communities" className="relative overflow-hidden bg-[var(--cream-2)] px-4 py-8 md:py-12">
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[var(--accent)]/10 blur-[140px]" />
        <div className="mx-auto max-w-7xl">
          <div className="grid overflow-hidden rounded-[44px] bg-[var(--secondary-1)] lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-6 text-white md:p-12">
              <h2 className="section-eyebrow">Grand Lifestyle</h2>
              <h3 className="section-title section-title-on-dark mb-6">
                {data.amenities_section_title || (
                  <>
                    Lifestyle <span className="text-[var(--accent)]">Amenities.</span>
                  </>
                )}
              </h3>
              <div className="mb-8 grid gap-3 sm:grid-cols-2">
                {amenities.slice(0, 6).map((item, i) => {
                  const iconUrl = getImageUrl(item.icon);
                  return (
                    <div key={i} className="flex items-center gap-3 rounded-2xl bg-white/5 p-4">
                      {iconUrl ? (
                        <Image
                          src={iconUrl}
                          alt={getImageAlt(item.icon, item.name)}
                          width={19}
                          height={19}
                          className="h-[19px] w-[19px] object-contain"
                        />
                      ) : (
                        <Sparkles size={19} className="text-[var(--accent)]" aria-hidden />
                      )}
                      <span className="text-sm font-bold text-white md:text-base">
                        {item.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="relative min-h-[520px]">
              {featuredUrl ? (
                <Image
                  src={featuredUrl}
                  alt={getImageAlt(data.amenities_featured_image, "Lifestyle amenities")}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              ) : (
                <div className="absolute inset-0 bg-white/5" />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Amenities icon grid */}
      <section id="amenities" className="relative overflow-hidden bg-white px-4 py-16 md:py-24">
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[var(--accent)]/10 blur-[130px]" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[4px] text-[var(--accent)]">
                Amenities
              </p>
              <h2 className="section-title mt-3">
                {data.amenities_section_title || (
                  <>
                    Lifestyle <span className="text-[var(--accent)]">Amenities</span>
                  </>
                )}
              </h2>
            </div>
          </div>

          <div className="overflow-hidden rounded-[36px] border border-zinc-200 bg-zinc-200">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${slide * 100}%)` }}
            >
              {slides.map((chunk, s) => (
                <div key={s} className="w-full shrink-0">
                  <div className="grid grid-cols-3 gap-px md:grid-cols-6">
                    {chunk.map((item, i) => {
                      const iconUrl = getImageUrl(item.icon);
                      return (
                        <div
                          key={i}
                          className="group flex min-h-[128px] flex-col items-center justify-center bg-white p-4 text-center transition hover:bg-zinc-950 md:min-h-[150px] md:p-5"
                        >
                          {iconUrl ? (
                            <Image
                              src={iconUrl}
                              alt={getImageAlt(item.icon, item.name)}
                              width={26}
                              height={26}
                              className="mb-4 h-[26px] w-[26px] object-contain transition duration-300 group-hover:scale-110"
                            />
                          ) : (
                            <Sparkles
                              size={26}
                              className="mb-4 text-[var(--accent)] transition duration-300 group-hover:scale-110"
                              aria-hidden
                            />
                          )}
                          <p className="text-[10px] font-bold uppercase leading-5 text-zinc-800 group-hover:text-white sm:text-xs">
                            {item.name}
                          </p>
                        </div>
                      );
                    })}
                    {Array.from({
                      length: Math.max(0, TILES_PER_SLIDE - chunk.length),
                    }).map((_, i) => (
                      <div key={`pad-${i}`} className="min-h-[128px] bg-white md:min-h-[150px]" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {slides.length > 1 && (
            <div className="mt-6 flex items-center justify-center gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to amenities slide ${i + 1}`}
                  onClick={() => setSlide(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    slide === i ? "w-8 bg-[var(--accent)]" : "w-2.5 bg-zinc-300"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
