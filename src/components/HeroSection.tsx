import type { LandingPageAcf } from "@/lib/types";
import { getImageUrl } from "@/lib/utils";
import LeadForm from "./LeadForm";

interface HeroSectionProps {
  data: LandingPageAcf;
}

export default function HeroSection({ data }: HeroSectionProps) {
  const heroUrl = getImageUrl(data.hero_background_image);

  console.log(heroUrl);

  return (
    <>
      <section className="relative mt-18 min-h-[30vh] w-full overflow-hidden pt-20 md:h-[90vh]">
        <div className="absolute inset-0 z-0">
          {heroUrl ? (
            <div
              className="absolute inset-0 scale-105 bg-cover bg-center bg-no-repeat saturate-[1.3] transition-transform duration-[10s] ease-out"
              style={{ backgroundImage: `url(${heroUrl})` }}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--secondary-1)] via-zinc-800 to-zinc-950" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/20" />
        </div>

        <div className="absolute inset-x-0 bottom-0 z-20 px-4 pb-5 md:pb-8">
          <div className="mx-auto hidden max-w-4xl rounded-[28px] border border-white/20 bg-white/95 p-4 shadow-[0_24px_90px_rgba(0,0,0,0.28)] backdrop-blur-xl md:block md:rounded-full md:p-3">
            <LeadForm
              idPrefix="hero"
              successMessage={data.contact_form_success_message}
            />
          </div>
        </div>

        <div className="absolute bottom-32 left-1/2 z-10 hidden -translate-x-1/2 animate-bounce md:block">
          <div className="flex h-10 w-6 justify-center rounded-full border-2 border-white/30 p-1">
            <div className="h-2 w-1 rounded-full bg-white/50" />
          </div>
        </div>
      </section>

      <section className="relative -mt-10 block px-4 md:hidden">
        <div className="mx-auto max-w-4xl rounded-[28px] border border-white/20 bg-white/95 p-4 shadow-[0_24px_90px_rgba(0,0,0,0.28)] backdrop-blur-xl">
          <LeadForm
            idPrefix="hero-mobile"
            successMessage={data.contact_form_success_message}
          />
        </div>
      </section>
    </>
  );
}
