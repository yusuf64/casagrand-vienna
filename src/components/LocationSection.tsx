import { Clock, MapPin } from "lucide-react";
import type { LandingPageAcf } from "@/lib/types";

interface LocationSectionProps {
  data: LandingPageAcf;
}

export default function LocationSection({ data }: LocationSectionProps) {
  const categories = data.location_categories ?? [];
  const map = data.contact_map && typeof data.contact_map === "object" ? data.contact_map : null;
  const projectName = data.project_name || "Casagrand Vienna";

  const mapSrc = map
    ? `https://maps.google.com/maps?q=${map.lat},${map.lng}&z=${map.zoom || 15}&output=embed`
    : null;

  const landmarks = categories.flatMap((cat) =>
    (cat.landmarks ?? []).map((lm) => ({ ...lm, category: cat.category_name }))
  );

  if (!mapSrc && landmarks.length === 0) return null;

  return (
    <section
      id="location"
      className="relative overflow-hidden bg-[var(--secondary-1)] px-4 py-16 md:py-24"
    >
      <div className="absolute left-1/2 top-0 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[var(--accent)]/10 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-white/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-0 md:px-4">
        <div className="mb-10 grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[4px] text-[var(--accent)]">
              Location Advantage
            </p>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-white md:text-4xl">
              {data.location_section_title || (
                <>
                  Location <span className="text-[var(--accent)]">Connectivity</span>
                </>
              )}
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-gray-400 md:ml-auto md:text-right md:text-base">
            Enjoy quick access to schools, hospitals, IT hubs, shopping destinations, and everyday
            conveniences around the project.
          </p>
        </div>

        {mapSrc && (
          <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-2 shadow-[0_25px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl md:rounded-[36px] md:p-3">
            <div className="relative h-[340px] overflow-hidden rounded-[22px] md:h-[560px] md:rounded-[28px]">
              <iframe
                src={mapSrc}
                title="Project location map"
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full contrast-125"
                style={{ border: 0 }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/10 bg-black/45 p-4 text-center backdrop-blur-xl md:bottom-5 md:left-5 md:right-5 md:rounded-3xl md:p-5 md:text-left">
                <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[3px] text-[var(--accent)]">
                      Project Location
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-white md:text-2xl">
                      {map?.address || projectName}
                    </h3>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      map?.address || projectName
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-bold text-white"
                  >
                    <MapPin size={17} aria-hidden />
                    View Location
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {landmarks.length > 0 && (
          <div className="mt-6 overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] backdrop-blur-xl md:rounded-[34px]">
            <div className="border-b border-white/10 p-5 md:p-6">
              <p className="text-xs font-semibold uppercase tracking-[3px] text-[var(--accent)]">
                Nearby Places
              </p>
              <h3 className="mt-2 text-xl font-bold text-white md:text-2xl">
                Key landmarks around {projectName}
              </h3>
            </div>
            <div className="grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-3">
              {landmarks.map((lm, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 bg-[var(--secondary-1)] p-4 transition hover:bg-white/[0.06]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[var(--accent)]">
                    <MapPin size={20} aria-hidden />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="line-clamp-2 text-sm font-bold leading-5 text-white">
                          {lm.name}
                        </p>
                        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[1.4px] text-zinc-500">
                          {lm.category}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent)]">
                          <Clock size={12} aria-hidden />
                          {lm.distance}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
