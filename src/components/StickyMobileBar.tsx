import { Download, MessageSquare, Phone } from "lucide-react";
import type { LandingPageAcf } from "@/lib/types";
import { phoneHref, whatsappHref } from "@/lib/utils";

interface StickyMobileBarProps {
  data: LandingPageAcf;
}

export default function StickyMobileBar({ data }: StickyMobileBarProps) {
  const callPhone = data.sticky_call_phone || data.call_us_phone;
  const whatsapp = data.sticky_whatsapp_number;
  const brochureUrl =
    data.brochure_file && typeof data.brochure_file === "object"
      ? data.brochure_file.url
      : undefined;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-zinc-200 bg-white/90 px-3 py-2 shadow-[0_-12px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-md gap-2">
        {brochureUrl ? (
          <a
            href={brochureUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-3 py-2.5 text-[11px] font-bold uppercase tracking-[0.5px] text-white transition active:scale-95"
          >
            <Download size={15} aria-hidden />
            {data.brochure_button_label || "Brochure"}
          </a>
        ) : (
          callPhone && (
            <a
              href={phoneHref(callPhone)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-3 py-2.5 text-[11px] font-bold uppercase tracking-[0.5px] text-white transition active:scale-95"
            >
              <Phone size={15} aria-hidden />
              {data.sticky_call_label || "Call"}
            </a>
          )
        )}
        {whatsapp ? (
          <a
            href={whatsappHref(
              whatsapp,
              `Hi, I'm interested in ${data.project_name || "your project"}`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--secondary-1)] px-3 py-2.5 text-[11px] font-bold uppercase tracking-[0.5px] text-white transition active:scale-95"
          >
            <MessageSquare size={15} aria-hidden />
            {data.sticky_whatsapp_label || "WhatsApp"}
          </a>
        ) : (
          <a
            href="#contact-us"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--secondary-1)] px-3 py-2.5 text-[11px] font-bold uppercase tracking-[0.5px] text-white transition active:scale-95"
          >
            <MessageSquare size={15} aria-hidden />
            Get A Quote
          </a>
        )}
      </div>
    </div>
  );
}
