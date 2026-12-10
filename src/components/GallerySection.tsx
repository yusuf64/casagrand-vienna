"use client";

import { useMemo, useState } from "react";
import { Camera, LayoutGrid } from "lucide-react";
import type { LandingPageAcf } from "@/lib/types";
import { getImageAlt, getImageUrl, getLinkUrl } from "@/lib/utils";
import VisualSymphonySlider from "@/components/VisualSymphonySlider";

interface GallerySectionProps {
  data: LandingPageAcf;
}

export default function GallerySection({ data }: GallerySectionProps) {
  const categories = data.gallery_categories ?? [];
  const items = (data.gallery_items ?? []).filter((item) => getImageUrl(item.image));
  const [activeSlug, setActiveSlug] = useState("all");

  const filtered =
    activeSlug === "all" ? items : items.filter((item) => item.category_slug === activeSlug);

  const countFor = (slug: string) =>
    slug === "all" ? items.length : items.filter((i) => i.category_slug === slug).length;

  const viewMoreLink = data.gallery_view_more_link;

  const slides = useMemo(
    () =>
      filtered.map((item, index) => ({
        src: getImageUrl(item.image)!,
        alt: getImageAlt(item.image, `Gallery ${index + 1}`),
      })),
    [filtered]
  );

  if (items.length === 0) return null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[var(--secondary-1)] px-4 py-12 md:py-24"
    >
      <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[var(--accent)]/10 blur-[140px]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mx-auto mb-8 max-w-3xl text-center md:mb-10">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-[var(--accent)]">
            <Camera size={13} aria-hidden />
            Gallery
          </span>
          <h2 className="section-title section-title-on-dark">
            {data.gallery_section_title || (
              <>
                Explore the Project <span className="text-[var(--accent)]">Visually</span>
              </>
            )}
          </h2>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-3">
          <FilterButton
            active={activeSlug === "all"}
            onClick={() => setActiveSlug("all")}
            label="All"
            count={countFor("all")}
            icon={<LayoutGrid size={15} aria-hidden />}
          />
          {categories.map((cat) => (
            <FilterButton
              key={cat.slug}
              active={activeSlug === cat.slug}
              onClick={() => setActiveSlug(cat.slug)}
              label={cat.name}
              count={countFor(cat.slug)}
              icon={<Camera size={15} aria-hidden />}
            />
          ))}
        </div>

        {slides.length > 0 ? (
          <VisualSymphonySlider slides={slides} tone="dark" objectFit="cover" />
        ) : (
          <div className="flex h-48 items-center justify-center rounded-[28px] border border-white/10 bg-white/[0.04] text-sm text-white/40">
            No images in this category
          </div>
        )}

        <div className="mx-auto mt-6 max-w-4xl rounded-[32px] border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl">
          <h3 className="text-xl font-semibold text-white">
            Experience the project through premium visuals.
          </h3>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-gray-400">
            Get complete details about floor plans, amenities, pricing, and available options.
          </p>
          <a
            href={viewMoreLink ? getLinkUrl(viewMoreLink) : "#contact-us"}
            className="mt-5 inline-flex rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)]"
          >
            {data.gallery_view_more_label || "Enquire Now"}
          </a>
        </div>
      </div>
    </section>
  );
}

function FilterButton({
  active,
  onClick,
  label,
  count,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
  icon: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
        active
          ? "border-[var(--accent)] bg-[var(--accent)] text-white shadow-[0_4px_20px_rgba(168,117,34,0.35)]"
          : "border-white/15 bg-white/[0.05] text-white/70 hover:border-[var(--accent)]/40 hover:text-white"
      }`}
    >
      {icon}
      {label}
      <span
        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
          active ? "bg-white/20 text-white" : "bg-white/10 text-white/60"
        }`}
      >
        {count}
      </span>
    </button>
  );
}
