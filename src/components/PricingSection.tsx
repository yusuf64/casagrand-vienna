import { BadgePercent } from "lucide-react";
import type { LandingPageAcf } from "@/lib/types";

interface PricingSectionProps {
  data: LandingPageAcf;
}

export default function PricingSection({ data }: PricingSectionProps) {
  const rows = data.pricing_table ?? [];
  const projectName = data.project_name || "Casagrand Vienna";

  if (rows.length === 0) return null;

  return (
    <section id="pricing" className="relative overflow-hidden bg-[var(--cream-1)] py-10 md:py-16">
      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/20 bg-[var(--accent)]/10 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[var(--accent)]">
            <BadgePercent size={15} aria-hidden />
            Price &amp; Configuration
          </span>
          <h2 className="section-title">
            {data.pricing_section_title || (
              <>
                {projectName} <span className="text-[var(--accent)]">Price Details</span>
              </>
            )}
          </h2>
          {data.pricing_section_subtitle && (
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-zinc-600 md:text-base">
              {data.pricing_section_subtitle}
            </p>
          )}
        </div>

        <div className="overflow-hidden rounded-[28px] border border-zinc-200 bg-white shadow-[0_24px_80px_rgba(0,0,0,0.08)]">
          {/* Desktop table */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-[1fr_1fr_1fr] bg-[var(--secondary-1)] text-center text-xs font-black uppercase tracking-[1px] text-white">
              <div className="border-l border-t border-white/10 p-4">Type</div>
              <div className="border-l border-t border-white/10 p-4">Area (Sq.ft)</div>
              <div className="border-l border-t border-white/10 p-4">Starting Price</div>
            </div>
            {rows.map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-[1fr_1fr_1fr] border-t border-zinc-200 text-center text-sm text-zinc-950 transition hover:bg-[var(--accent)]/5"
              >
                <div className="border-l border-zinc-200 bg-white p-4 font-bold">{row.type}</div>
                <div className="border-l border-zinc-200 bg-zinc-50 p-4 font-semibold">
                  {row.area}
                </div>
                <div className="border-l border-zinc-200 bg-zinc-50 p-4 font-bold text-zinc-800">
                  {row.starting_price}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile cards */}
          <div className="grid gap-px bg-zinc-200 lg:hidden">
            {rows.map((row, i) => (
              <div key={i} className="bg-white p-4">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[2px] text-[var(--accent)]">
                      {projectName}
                    </p>
                    <h3 className="mt-1 text-lg font-black text-zinc-950 md:text-2xl">
                      {row.type}
                    </h3>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-2xl border border-zinc-100 bg-zinc-50 p-3">
                    <p className="text-[9px] font-bold uppercase tracking-[1.3px] text-zinc-500">
                      Area
                    </p>
                    <h4 className="mt-1.5 text-xs font-bold leading-5 text-zinc-950">
                      {row.area}
                    </h4>
                  </div>
                  <div className="rounded-2xl border border-zinc-100 bg-[var(--secondary-1)] p-3">
                    <p className="text-[9px] font-bold uppercase tracking-[1.3px] text-zinc-400">
                      Starting Price
                    </p>
                    <h4 className="mt-1.5 text-xs font-black leading-5 text-white">
                      {row.starting_price}
                    </h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-4 max-w-2xl text-center text-[11px] leading-5 text-zinc-500">
          *Prices are indicative and subject to change. Please confirm final price, availability,
          floor rise, taxes, and applicable charges with the sales team.
        </p>
      </div>
    </section>
  );
}
