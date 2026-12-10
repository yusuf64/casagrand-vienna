import Image from "next/image";
import { CircleCheck, Download } from "lucide-react";
import type { LandingPageAcf } from "@/lib/types";
import { getImageAlt, getImageUrl } from "@/lib/utils";

interface AboutSectionProps {
  data: LandingPageAcf;
}

export default function AboutSection({ data }: AboutSectionProps) {
  const images = (data.about_showcase_images ?? []).filter((img) => getImageUrl(img));
  const highlights = data.about_highlights ?? [];
  const projectName = data.project_name || "Casagrand Vienna";
  const brochureUrl =
    data.about_brochure_file && typeof data.about_brochure_file === "object"
      ? data.about_brochure_file.url
      : undefined;

  const paragraphs = (data.about_description ?? "")
    .split(/\r?\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section id="overview" className="relative mx-auto my-10 max-w-7xl overflow-hidden px-4 md:my-14">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <div>
          <h2 className="section-eyebrow">The Grand Overview</h2>
          <h3 className="section-title mb-7">
            {data.about_section_title || (
              <>
                Crafted for Elevated Living <br />
                at <span className="text-[var(--accent)]">{projectName}.</span>
              </>
            )}
          </h3>

          {paragraphs.length > 0 && (
            <div className="mb-8 space-y-5 text-sm leading-7 text-zinc-600 md:text-base">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          )}

          {highlights.length > 0 && (
            <div className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {highlights.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-2xl border border-zinc-100 bg-white p-4 shadow-[0_12px_40px_rgba(0,0,0,0.04)]"
                >
                  <CircleCheck
                    size={20}
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                    aria-hidden
                  />
                  <span className="text-sm font-semibold leading-6 text-zinc-800">
                    {item.value ? `${item.value} ${item.label}` : item.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {brochureUrl && (
            <div className="flex flex-col items-center gap-5 sm:flex-row">
              <a
                href={brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-button w-full transition-all sm:w-auto"
              >
                <Download size={20} aria-hidden />
                <span>{data.about_brochure_label || "Download Brochure"}</span>
              </a>
            </div>
          )}
        </div>

        <div className="relative min-h-[540px]">
          {images[0] && (
            <div className="absolute left-0 top-12 h-[360px] w-[68%] overflow-hidden rounded-[34px] shadow-[0_35px_90px_rgba(0,0,0,0.18)]">
              <Image
                src={getImageUrl(images[0])!}
                alt={getImageAlt(images[0], `${projectName} exterior`)}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 34vw"
              />
            </div>
          )}
          {images[1] && (
            <div className="absolute right-0 top-0 h-[270px] w-[46%] overflow-hidden rounded-[30px] border-[8px] border-white shadow-[0_30px_80px_rgba(0,0,0,0.16)]">
              <Image
                src={getImageUrl(images[1])!}
                alt={getImageAlt(images[1], `${projectName} clubhouse`)}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 23vw"
              />
            </div>
          )}
          {images[2] && (
            <div className="absolute bottom-0 right-8 h-[300px] w-[58%] overflow-hidden rounded-[34px] border-[8px] border-white shadow-[0_30px_80px_rgba(0,0,0,0.18)]">
              <Image
                src={getImageUrl(images[2])!}
                alt={getImageAlt(images[2], `${projectName} amenities`)}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 60vw, 29vw"
              />
            </div>
          )}

          {highlights.length > 0 && (
            <div className="absolute bottom-10 left-4 grid w-[230px] grid-cols-2 gap-3 rounded-[28px] bg-white p-4 shadow-[0_24px_70px_rgba(0,0,0,0.14)]">
              {highlights.slice(0, 4).map((item, i) => (
                <div key={i} className="text-center">
                  <h4 className="text-xl font-bold text-zinc-950">{item.value}</h4>
                  <p className="mt-1 text-[9px] font-bold uppercase tracking-[1px] text-zinc-500">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
