"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ArrowRight, Download, House, Maximize2 } from "lucide-react";
import type { LandingPageAcf } from "@/lib/types";
import { bedroomLabel, getImageAlt, getImageUrl } from "@/lib/utils";
import VisualSymphonySlider from "@/components/VisualSymphonySlider";

interface FloorPlansSectionProps {
  data: LandingPageAcf;
}

export default function FloorPlansSection({ data }: FloorPlansSectionProps) {
  const plans = data.floor_plans ?? [];

  const bedroomTypes = useMemo(
    () => [...new Set(plans.map((p) => p.bedroom_type).filter(Boolean))],
    [plans]
  );

  const [activeType, setActiveType] = useState<string | "all">("all");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);

  if (plans.length === 0) return null;

  const filtered =
    activeType === "all" ? plans : plans.filter((p) => p.bedroom_type === activeType);

  const activeLabel = activeType === "all" ? "All Unit Plans" : bedroomLabel(activeType);

  const firstFile = filtered.find(
    (p) => p.plan_file && typeof p.plan_file === "object"
  )?.plan_file;
  const pdfUrl = firstFile && typeof firstFile === "object" ? firstFile.url : undefined;

  const slides = useMemo(
    () =>
      filtered
        .map((plan) => {
          const imageUrl = getImageUrl(plan.plan_image);
          if (!imageUrl) return null;
          return {
            src: imageUrl,
            alt: getImageAlt(plan.plan_image, plan.unit_type),
            caption: [plan.unit_type, plan.area].filter(Boolean).join(" · "),
          };
        })
        .filter((slide): slide is NonNullable<typeof slide> => Boolean(slide)),
    [filtered]
  );

  return (
    <section
      id="floor-plan"
      className="relative overflow-hidden bg-[var(--cream-1)] px-4 py-12 md:py-20"
    >
      <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[var(--accent)]/15 blur-[140px]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-4 grid md:mb-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[4px] text-[var(--accent)]">
              Floor Plans
            </p>
            <h2 className="section-title mt-3">
              {data.floor_plans_section_title || (
                <>
                  Explore Project <span className="text-[var(--accent)]">Layouts</span>
                </>
              )}
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-zinc-600 md:ml-auto md:text-right md:text-base">
            Browse detailed unit layouts and download the floor plan PDFs.
          </p>
        </div>

        {bedroomTypes.length > 0 && (
          <div className="relative mb-8 max-w-xs md:max-w-md">
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              className="flex w-full items-center justify-between rounded-2xl border border-zinc-200 bg-white px-6 py-4 text-sm font-bold uppercase tracking-[1px] text-zinc-900 shadow-sm transition hover:border-[var(--accent)]/40"
            >
              <div className="flex items-center gap-3">
                <House size={18} className="text-[var(--accent)]" aria-hidden />
                {activeLabel}
              </div>
              <ArrowRight
                size={18}
                className={`text-zinc-400 transition-transform duration-300 ${
                  dropdownOpen ? "rotate-90" : ""
                }`}
                aria-hidden
              />
            </button>
            {dropdownOpen && (
              <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl">
                <DropdownItem
                  label="All Unit Plans"
                  onClick={() => {
                    setActiveType("all");
                    setDropdownOpen(false);
                  }}
                />
                {bedroomTypes.map((type) => (
                  <DropdownItem
                    key={type}
                    label={bedroomLabel(type)}
                    onClick={() => {
                      setActiveType(type);
                      setDropdownOpen(false);
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        <div className="mb-5 flex flex-col gap-3 rounded-[26px] bg-white p-4 shadow-sm md:mb-6 md:flex-row md:items-center md:justify-between md:p-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[2px] text-[var(--accent)]">
              Selected Category
            </p>
            <h3 className="mt-1 font-black text-zinc-950 md:text-2xl">{activeLabel}</h3>
          </div>
          {pdfUrl && (
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-xs font-bold uppercase tracking-[1.2px] text-white transition hover:bg-zinc-950"
            >
              <Download size={15} aria-hidden />
              Get Floor Plan PDF
            </a>
          )}
        </div>

        {slides.length > 0 ? (
          <div>
            <VisualSymphonySlider
              slides={slides}
              tone="light"
              objectFit="contain"
              onSlideClick={(slide) => setLightbox(slide.src)}
            />
            <p className="mt-1 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[1px] text-zinc-500">
              <Maximize2 size={14} aria-hidden />
              Click plan to enlarge
            </p>
          </div>
        ) : (
          <div className="flex h-48 items-center justify-center rounded-[28px] border border-zinc-200 bg-white text-sm text-zinc-400">
            No floor plans in this category
          </div>
        )}
      </div>

      {lightbox && (
        <button
          type="button"
          aria-label="Close floor plan preview"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="relative h-[85vh] w-full max-w-5xl">
            <Image src={lightbox} alt="Floor plan" fill className="object-contain" sizes="100vw" />
          </div>
        </button>
      )}
    </section>
  );
}

function DropdownItem({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="block w-full px-6 py-3.5 text-left text-sm font-bold uppercase tracking-[1px] text-zinc-800 transition hover:bg-[var(--accent)]/10 hover:text-[var(--accent)]"
    >
      {label}
    </button>
  );
}
