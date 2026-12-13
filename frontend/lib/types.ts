export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface OfficialWebsite {
  label: string;
  url: string;
}

export interface SiteSetting {
  organization_name: string;
  primary_domain: string;
  tagline: string;
  positioning: string;
  headquarters_location: string;
  street_address: string;
  postal_code: string;
  map_embed_url: string;
  show_map_embed: boolean;
  office_hours: string;
  email: string;
  corporate_phone: string;
  technical_support_phone: string;
  customer_care_phone: string;
  accounts_billing_phone: string;
  business_enquiries_phone: string;
  whatsapp_number: string;
  gst_number: string;
  msme_number: string;
  cin_number: string;
  show_registrations: boolean;
  facebook_url: string;
  instagram_url: string;
  linkedin_url: string;
  youtube_url: string;
  x_url: string;
  official_websites: OfficialWebsite[];
  logo: string | null;
}

export interface TimelineEvent {
  id: number;
  year_label: string;
  title: string;
  subtitle: string;
  description: string;
  is_future: boolean;
  display_order: number;
}

export interface BusinessSummary {
  id: number;
  name: string;
  slug: string;
  subtitle: string;
  short_description: string;
  full_description?: string;
  focus_areas: string[];
  services_offered: string[];
  planned_digital_capabilities?: string[];
  website_url: string;
  facebook_url: string;
  instagram_url: string;
  support_phones?: string[];
  support_hours?: string;
  division_slug: string;
  division_name: string;
  logo: string | null;
  cover_image: string | null;
  display_order: number;
}

export interface Division {
  id: number;
  name: string;
  slug: string;
  pillar_number: number;
  tagline: string;
  short_description: string;
  overview: string;
  industry_focus: string[];
  core_functions: string[];
  accent_style: "corporate" | "ecommerce" | "service" | "trust" | "transport";
  hero_image: string | null;
  meta_title: string;
  meta_description: string;
  canonical_url: string;
  businesses: BusinessSummary[];
}

export interface PackageFeature {
  id: number;
  text: string;
  group_label: string;
  display_order: number;
}

export interface PackageItem {
  id: number;
  name: string;
  slug: string;
  price_display: string;
  billing_cycle: "one_time" | "monthly" | "custom" | "indicative";
  subtitle: string;
  target_audience: string;
  is_recommended: boolean;
  condition_note: string;
  enquiry_slug: string;
  category_slug: string;
  category_name: string;
  features: PackageFeature[];
  display_order: number;
}

export interface PackageCategory {
  id: number;
  name: string;
  slug: string;
  group_type:
    | "corporate_function"
    | "combo_project"
    | "combo_retainer"
    | "enterprise_solution"
    | "event_service";
  service_slug: string | null;
  description: string;
  pricing_notes: string[];
  packages: PackageItem[];
  display_order: number;
}

export interface BusinessDetail extends BusinessSummary {
  full_description: string;
  planned_digital_capabilities: string[];
  support_phones: string[];
  support_hours: string;
  division_accent: Division["accent_style"];
  meta_title: string;
  meta_description: string;
  canonical_url: string;
  package_categories: PackageCategory[];
}

export interface SubServiceGroup {
  title: string;
  items: string[];
}

export interface ServiceItem {
  id: number;
  name: string;
  slug: string;
  tagline: string;
  short_description: string;
  overview: string;
  cta_label: string;
  icon_name: string;
  sub_services: SubServiceGroup[];
  meta_title: string;
  meta_description: string;
  canonical_url: string;
  package_categories: PackageCategory[];
  display_order: number;
}

export interface Leader {
  id: number;
  name: string;
  role: string;
  bio: string;
  photo: string | null;
  linkedin_url: string;
  display_order: number;
}

export interface JobOpening {
  id: number;
  title: string;
  slug: string;
  department: string;
  division_name: string | null;
  location: string;
  employment_type: string;
  description: string;
  requirements: string[];
}

export interface PostItem {
  id: number;
  title: string;
  slug: string;
  post_type: "blog" | "insight";
  category: string;
  excerpt: string;
  body: string;
  cover_image: string | null;
  published_at: string | null;
  meta_title: string;
  meta_description: string;
  canonical_url: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  slug: string;
  client_sector: string;
  division_name: string | null;
  summary: string;
  deliverables: string[];
  project_url: string;
  cover_image: string | null;
  meta_title: string;
  meta_description: string;
  canonical_url: string;
}

export interface PageData {
  id: number;
  title: string;
  slug: string;
  summary: string;
  body: string;
  needs_legal_review: boolean;
  meta_title: string;
  meta_description: string;
  canonical_url: string;
  updated_at: string;
}

export type EnquiryType =
  | "business"
  | "service"
  | "general"
  | "community_collaboration"
  | "updates_subscription"
  | "custom_quote";

export interface EnquiryPayload {
  enquiry_type: EnquiryType;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service_category?: string;
  collaboration_type?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot
}
