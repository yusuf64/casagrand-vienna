import type { AcfImage, AcfLink } from "./types";

export function getImageUrl(image?: AcfImage | false | null): string | undefined {
  if (!image || typeof image !== "object") return undefined;
  return image.url;
}

export function getImageAlt(image?: AcfImage | false | null, fallback = ""): string {
  if (!image || typeof image !== "object") return fallback;
  return image.alt || image.title || fallback;
}

export function getLinkUrl(link?: AcfLink | string | false | null): string {
  if (!link) return "#";
  if (typeof link === "string") return link;
  return link.url || "#";
}

export function getLinkTarget(link?: AcfLink | string | false | null): string {
  if (!link || typeof link === "string") return "_self";
  return link.target || "_self";
}

export function phoneHref(phone?: string): string {
  if (!phone) return "#";
  return `tel:${phone.replace(/\s+/g, "")}`;
}

export function whatsappHref(number?: string, message?: string): string {
  if (!number) return "#";
  const clean = number.replace(/\D/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${clean}${text}`;
}

export function bedroomLabel(type?: string): string {
  const map: Record<string, string> = {
    "2_bhk": "2 BHK",
    "3_bhk": "3 BHK",
    "4_bhk": "4 BHK",
  };
  return type ? map[type] || type : "";
}
