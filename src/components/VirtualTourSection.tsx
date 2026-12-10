import { Film } from "lucide-react";
import type { LandingPageAcf } from "@/lib/types";

interface VirtualTourSectionProps {
  data: LandingPageAcf;
}

export default function VirtualTourSection({ data }: VirtualTourSectionProps) {
  const videoUrl = data.virtual_tour_video_url;
  const embedUrl = videoUrl ? getEmbedUrl(videoUrl) : null;

  if (!embedUrl) return null;

  return (
    <section id="videos" className="relative overflow-hidden bg-[var(--cream-2)] px-4 py-16 md:py-24">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/20 bg-[var(--accent)]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-[var(--accent)]">
            <Film size={14} aria-hidden />
            Video Tour
          </span>
          <h2 className="section-title">
            {data.virtual_tour_title || (
              <>
                Explore the Project Through <span className="text-[var(--accent)]">Videos</span>
              </>
            )}
          </h2>
        </div>

        <div className="relative overflow-hidden rounded-[36px] bg-zinc-950 p-2 shadow-[0_40px_120px_rgba(0,0,0,0.22)]">
          <iframe
            className="aspect-video w-full rounded-[30px] bg-black"
            src={embedUrl}
            title={data.virtual_tour_title || "Virtual tour"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

function getEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtube.com") || parsed.hostname.includes("youtu.be")) {
      const id = parsed.hostname.includes("youtu.be")
        ? parsed.pathname.slice(1)
        : parsed.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (parsed.hostname.includes("vimeo.com")) {
      const id = parsed.pathname.split("/").filter(Boolean).pop();
      return id ? `https://player.vimeo.com/video/${id}` : null;
    }
    return url;
  } catch {
    return null;
  }
}
