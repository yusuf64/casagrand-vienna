import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import type { LandingPageAcf } from "@/lib/types";
import { getImageAlt, getImageUrl, getLinkUrl, phoneHref } from "@/lib/utils";

interface FooterProps {
  data: LandingPageAcf;
}

export default function Footer({ data }: FooterProps) {
  const logoUrl = getImageUrl(data.footer_logo) || getImageUrl(data.header_logo);
  const projectName = data.project_name || "Casagrand Vienna";
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--secondary-1)] pb-24 pt-12 text-white md:pb-10 md:pt-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 grid grid-cols-1 gap-8 md:mb-12 md:grid-cols-2 md:gap-10 lg:grid-cols-4">
          <div className="space-y-6 p-2">
            {logoUrl ? (
              <Image
                src={logoUrl}
                alt={getImageAlt(data.footer_logo, projectName)}
                width={160}
                height={48}
                className="h-12 w-auto rounded-xl bg-white object-contain p-2"
              />
            ) : (
              <span className="text-lg font-black tracking-tight text-white">{projectName}</span>
            )}
            {data.footer_about_text && (
              <p className="section-copy section-copy-on-dark">{data.footer_about_text}</p>
            )}
          </div>

          <div>
            <h3 className="mb-5 text-base font-bold uppercase tracking-widest text-[var(--accent)] md:mb-6">
              Quick Links
            </h3>
            <ul className="space-y-4">
              {data.footer_quick_links?.map((link, i) => (
                <li key={i}>
                  <a
                    href={getLinkUrl(link.link)}
                    className="text-white transition-colors hover:text-[var(--accent)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-base font-bold uppercase tracking-widest text-[var(--accent)] md:mb-6">
              Contact Us
            </h3>
            <ul className="space-y-6">
              {data.contact_address && (
                <li className="flex items-start space-x-4">
                  <MapPin size={20} className="mt-1 shrink-0 text-[var(--accent)]" aria-hidden />
                  <span className="whitespace-pre-line text-white">{data.contact_address}</span>
                </li>
              )}
              {data.contact_phone && (
                <li className="flex items-center space-x-4">
                  <Phone size={20} className="shrink-0 text-[var(--accent)]" aria-hidden />
                  <a
                    href={phoneHref(data.contact_phone)}
                    className="text-white transition-colors hover:text-[var(--accent)]"
                  >
                    {data.contact_phone}
                  </a>
                </li>
              )}
              {data.contact_email && (
                <li className="flex items-center space-x-4">
                  <Mail size={20} className="shrink-0 text-[var(--accent)]" aria-hidden />
                  <a
                    href={`mailto:${data.contact_email}`}
                    className="text-white transition-colors hover:text-[var(--accent)]"
                  >
                    {data.contact_email}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-base font-bold uppercase tracking-widest text-[var(--accent)] md:mb-6">
              Project Details
            </h3>
            <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
              <p className="text-sm leading-7 text-zinc-300">
                Get current price details, brochure, floor plans, availability, and site visit
                assistance for {projectName}.
              </p>
              <a
                href="#contact-us"
                className="mt-5 inline-flex rounded-full bg-[var(--accent)] px-6 py-3 text-xs font-bold uppercase tracking-[1.4px] text-white transition hover:bg-white hover:text-zinc-950"
              >
                Enquire Now
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between border-t border-zinc-800 pt-10 text-sm text-zinc-500 md:flex-row">
          <p>{data.footer_copyright || `\u00a9 ${year} ${projectName}. All rights reserved.`}</p>
          <div className="mt-4 flex space-x-6 md:mt-0">
            <a
              href="https://www.casagrand.co.in/new-privacy-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href="https://www.casagrand.co.in/terms-and-condition/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>

        {data.footer_disclaimer && (
          <p className="mx-auto mt-10 max-w-4xl pb-2 text-center text-xs leading-6 text-zinc-500">
            {data.footer_disclaimer}
          </p>
        )}
      </div>
    </footer>
  );
}
