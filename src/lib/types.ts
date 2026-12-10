export interface AcfImage {
  ID?: number;
  id?: number;
  url: string;
  alt?: string;
  title?: string;
  width?: number;
  height?: number;
}

export interface AcfLink {
  title: string;
  url: string;
  target?: string;
}

export interface AcfFile {
  ID?: number;
  id?: number;
  url: string;
  filename?: string;
  filesize?: number;
  mime_type?: string;
}

export interface AcfGoogleMap {
  address: string;
  lat: number | string;
  lng: number | string;
  zoom?: number | string;
}

export interface LandingPageAcf {
  project_name?: string;

  header_logo?: AcfImage | false;
  navigation_items?: Array<{ label: string; link: AcfLink | string }>;
  call_us_label?: string;
  call_us_phone?: string;
  hero_background_image?: AcfImage | false;
  brochure_button_label?: string;
  brochure_file?: AcfFile | false;

  pricing_section_title?: string;
  pricing_section_subtitle?: string;
  pricing_table?: Array<{
    type: string;
    area: string;
    starting_price: string;
  }>;

  about_section_title?: string;
  about_description?: string;
  about_highlights?: Array<{ label: string; value: string }>;
  about_showcase_images?: AcfImage[];
  about_brochure_label?: string;
  about_brochure_file?: AcfFile | false;

  amenities_section_title?: string;
  amenities_categories?: Array<{ name: string; slug: string }>;
  amenities_list?: Array<{
    icon?: AcfImage | false;
    name: string;
    category_slug: string;
  }>;
  amenities_featured_image?: AcfImage | false;

  gallery_section_title?: string;
  gallery_categories?: Array<{ name: string; slug: string }>;
  gallery_items?: Array<{
    image?: AcfImage | false;
    category_slug: string;
  }>;
  gallery_view_more_label?: string;
  gallery_view_more_link?: AcfLink | false;

  location_section_title?: string;
  location_categories?: Array<{
    category_name: string;
    landmarks?: Array<{ name: string; distance: string }>;
  }>;

  floor_plans_section_title?: string;
  floor_plans?: Array<{
    plan_image?: AcfImage | false;
    unit_type: string;
    bedroom_type: "2_bhk" | "3_bhk" | "4_bhk";
    area: string;
    download_label?: string;
    plan_file?: AcfFile | false;
  }>;

  virtual_tour_title?: string;
  virtual_tour_thumbnail?: AcfImage | false;
  virtual_tour_video_url?: string;

  contact_form_title?: string;
  contact_form_subtitle?: string;
  contact_map?: AcfGoogleMap | false;
  contact_location_title?: string;
  contact_address?: string;
  contact_phone?: string;
  contact_email?: string;
  contact_form_success_message?: string;

  footer_logo?: AcfImage | false;
  footer_about_text?: string;
  footer_quick_links?: Array<{ label: string; link: AcfLink | string }>;
  footer_social_links?: Array<{
    platform: string;
    icon?: AcfImage | false;
    url: string;
  }>;
  footer_disclaimer?: string;
  footer_copyright?: string;
  sticky_call_label?: string;
  sticky_call_phone?: string;
  sticky_whatsapp_label?: string;
  sticky_whatsapp_number?: string;
}

export interface WordPressPage {
  id: number;
  slug: string;
  title: { rendered: string };
  acf: LandingPageAcf;
}
