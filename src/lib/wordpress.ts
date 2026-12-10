import type { WordPressPage } from "./types";

const WP_API_URL =
  process.env.NEXT_PUBLIC_WP_API_URL || "http://casagrand-vienna.local";
const PAGE_SLUG =
  process.env.NEXT_PUBLIC_WP_PAGE_SLUG || "casagrand-vienna";

export async function getLandingPageData(): Promise<WordPressPage | null> {
  const url = `${WP_API_URL}/wp-json/wp/v2/pages?slug=${PAGE_SLUG}&acf_format=standard`;

  try {
    const res = await fetch(url, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      console.error(`WordPress API error: ${res.status} ${res.statusText}`);
      return null;
    }

    const pages: WordPressPage[] = await res.json();
    return pages[0] ?? null;
  } catch (error) {
    console.error("Failed to fetch landing page:", error);
    return null;
  }
}
