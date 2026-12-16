import type {
  BusinessDetail,
  BusinessSummary,
  Division,
  EnquiryPayload,
  JobOpening,
  Leader,
  PackageCategory,
  PageData,
  PaginatedResponse,
  PortfolioItem,
  PostItem,
  ServiceItem,
  SiteSetting,
  TimelineEvent,
} from "./types";

const SERVER_API_BASE =
  process.env.INTERNAL_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000/api/v1";

const CLIENT_API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1";

async function fetchApi<T>(endpoint: string): Promise<T | null> {
  try {
    const res = await fetch(`${SERVER_API_BASE}${endpoint}`, {
      next: { revalidate: 3600 },
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export const FALLBACK_SITE_SETTINGS: SiteSetting = {
  organization_name: "PRAVEEN GROUPS OF COMPANIES",
  primary_domain: "https://praveengroups.in",
  tagline: "One Group. Multiple Businesses. One Commitment To Growth.",
  positioning: "Multi-Business Group & Central Corporate Digital Technology Company",
  headquarters_location: "Kattipalayam, Namakkal District, Tamil Nadu, India",
  street_address: "",
  postal_code: "",
  map_embed_url: "",
  show_map_embed: false,
  office_hours: "",
  email: "praveengroupsofcompanies@gmail.com",
  corporate_phone: "+91 9488483452",
  technical_support_phone: "+91 8438926321",
  customer_care_phone: "+91 8667786321",
  accounts_billing_phone: "+91 8675398848",
  business_enquiries_phone: "+91 9344998848",
  whatsapp_number: "",
  gst_number: "",
  msme_number: "",
  cin_number: "",
  show_registrations: false,
  facebook_url: "https://www.facebook.com/praveengroupsofcompanies",
  instagram_url: "https://www.instagram.com/praveengroups.in/",
  linkedin_url: "https://www.linkedin.com/company/praveen-groups-of-companies",
  youtube_url: "",
  x_url: "",
  official_websites: [
    { label: "Praveen Groups (Primary)", url: "https://www.praveengroups.in" },
    { label: "Praveen Groups (.co.in)", url: "https://www.praveengroups.co.in" },
    { label: "Praveen Transports", url: "https://www.praveentransports.in" },
    { label: "PraveenMart", url: "https://www.praveenmart.in" },
  ],
  logo: null,
};

export async function getSiteSettings(): Promise<SiteSetting> {
  const data = await fetchApi<SiteSetting>("/site-settings/");
  return data ?? FALLBACK_SITE_SETTINGS;
}

export async function getTimelineEvents(): Promise<TimelineEvent[]> {
  const data = await fetchApi<PaginatedResponse<TimelineEvent>>("/timeline/");
  return data?.results ?? [];
}

export async function getDivisions(): Promise<Division[]> {
  const data = await fetchApi<PaginatedResponse<Division>>("/divisions/");
  return data?.results ?? [];
}

export async function getDivisionBySlug(slug: string): Promise<Division | null> {
  return fetchApi<Division>(`/divisions/${encodeURIComponent(slug)}/`);
}

export async function getBusinesses(): Promise<BusinessSummary[]> {
  const data = await fetchApi<PaginatedResponse<BusinessSummary>>("/businesses/");
  return data?.results ?? [];
}

export async function getBusinessBySlug(slug: string): Promise<BusinessDetail | null> {
  return fetchApi<BusinessDetail>(`/businesses/${encodeURIComponent(slug)}/`);
}

export async function getServices(): Promise<ServiceItem[]> {
  const data = await fetchApi<PaginatedResponse<ServiceItem>>("/services/");
  return data?.results ?? [];
}

export async function getServiceBySlug(slug: string): Promise<ServiceItem | null> {
  return fetchApi<ServiceItem>(`/services/${encodeURIComponent(slug)}/`);
}

export async function getPackageCategories(): Promise<PackageCategory[]> {
  const data = await fetchApi<PaginatedResponse<PackageCategory>>("/package-categories/");
  return data?.results ?? [];
}

export async function getLeaders(): Promise<Leader[]> {
  const data = await fetchApi<PaginatedResponse<Leader>>("/leaders/");
  return data?.results ?? [];
}

export async function getJobs(): Promise<JobOpening[]> {
  const data = await fetchApi<PaginatedResponse<JobOpening>>("/jobs/");
  return data?.results ?? [];
}

export async function getPosts(postType?: "blog" | "insight"): Promise<PostItem[]> {
  const query = postType ? `?post_type=${postType}` : "";
  const data = await fetchApi<PaginatedResponse<PostItem>>(`/posts/${query}`);
  return data?.results ?? [];
}

export async function getPostBySlug(slug: string): Promise<PostItem | null> {
  return fetchApi<PostItem>(`/posts/${encodeURIComponent(slug)}/`);
}

export async function getPortfolioItems(): Promise<PortfolioItem[]> {
  const data = await fetchApi<PaginatedResponse<PortfolioItem>>("/portfolio/");
  return data?.results ?? [];
}

export async function getPageBySlug(slug: string): Promise<PageData | null> {
  return fetchApi<PageData>(`/pages/${encodeURIComponent(slug)}/`);
}

export async function submitEnquiry(
  payload: EnquiryPayload
): Promise<{ id: number; status: string; message: string }> {
  let res: Response;
  try {
    res = await fetch(`${CLIENT_API_BASE}/enquiries/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new Error(
      "Request timed out or server is unreachable. Please verify your connection and try again."
    );
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 429) {
      throw new Error("Too many submissions in a short period. Please wait a few minutes and try again.");
    }
    const firstFieldError =
      typeof data === "object" && data !== null
        ? Object.values(data).flat()[0]
        : null;
    const message =
      (typeof data?.detail === "string" && data.detail) ||
      (typeof firstFieldError === "string" && firstFieldError) ||
      "Unable to submit your enquiry. Please check your details and try again.";
    throw new Error(message);
  }
  return data as { id: number; status: string; message: string };
}
