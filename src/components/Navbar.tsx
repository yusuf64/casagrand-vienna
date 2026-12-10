"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, MessageSquare, Phone, X } from "lucide-react";
import type { LandingPageAcf } from "@/lib/types";
import { getImageAlt, getImageUrl, getLinkUrl, phoneHref } from "@/lib/utils";

interface NavbarProps {
  data: LandingPageAcf;
}

export default function Navbar({ data }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const logoUrl = getImageUrl(data.header_logo);
  const navItems = data.navigation_items ?? [];
  const projectName = data.project_name || "Casagrand Vienna";

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <nav className="fixed left-0 top-0 z-50 w-full border-b border-zinc-200 bg-white py-4 backdrop-blur-xl transition-all duration-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4">
          <a href="#" className="flex items-center gap-3">
            {logoUrl ? (
              <Image
                src={logoUrl}
                alt={getImageAlt(data.header_logo, projectName)}
                width={160}
                height={40}
                className="h-10 w-auto object-contain"
              />
            ) : (
              <span className="text-lg font-black tracking-tight text-zinc-950">
                {projectName}
              </span>
            )}
          </a>

          {navItems.length > 0 && (
            <ul className="hidden items-center gap-1 rounded-full bg-zinc-100 p-1 lg:flex">
              {navItems.map((item, i) => (
                <li key={i}>
                  <a
                    href={getLinkUrl(item.link)}
                    className="block rounded-full px-4 py-2.5 text-xs font-bold uppercase tracking-[1.5px] text-zinc-700 transition hover:bg-white hover:text-[var(--accent)] hover:shadow-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#contact-us"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-bold text-white transition hover:bg-[var(--accent-hover)]"
            >
              <MessageSquare size={16} aria-hidden />
              Get A Quote
            </a>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-100 text-zinc-900 lg:hidden"
          >
            <Menu size={22} aria-hidden />
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[9999] overflow-y-auto bg-white transition-all duration-300 lg:hidden ${
          menuOpen ? "visible translate-x-0 opacity-100" : "invisible translate-x-full opacity-0"
        }`}
      >
        <div className="relative flex min-h-dvh flex-col overflow-hidden bg-white p-6">
          <div className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-[var(--accent)]/15 blur-[90px]" />
          <div className="pointer-events-none absolute -left-24 bottom-28 h-72 w-72 rounded-full bg-zinc-200/60 blur-[90px]" />

          <div className="relative z-10 mb-8 flex items-center justify-between">
            {logoUrl ? (
              <Image
                src={logoUrl}
                alt={getImageAlt(data.header_logo, projectName)}
                width={160}
                height={40}
                className="h-10 w-auto object-contain"
              />
            ) : (
              <span className="text-lg font-black tracking-tight text-zinc-950">
                {projectName}
              </span>
            )}
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-950 shadow-sm transition hover:bg-[var(--accent)] hover:text-black"
            >
              <X size={24} aria-hidden />
            </button>
          </div>

          <ul className="relative z-10 space-y-3">
            {navItems.map((item, i) => (
              <li key={i}>
                <a
                  href={getLinkUrl(item.link)}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-center justify-between rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-lg font-semibold text-zinc-950 shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition hover:border-[var(--accent)]/50 hover:bg-[var(--accent)] hover:text-black"
                >
                  <span>{item.label}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-sm text-zinc-700 transition group-hover:bg-black group-hover:text-white">
                    &rarr;
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {(data.call_us_phone || data.sticky_call_phone) && (
            <a
              href={phoneHref(data.call_us_phone || data.sticky_call_phone)}
              className="relative z-10 mt-8 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.5px] text-white shadow-[0_18px_50px_rgba(168,117,34,0.25)] transition active:scale-95"
            >
              <Phone size={18} aria-hidden />
              {data.call_us_label || "Call Us"}
            </a>
          )}
        </div>
      </div>
    </>
  );
}
