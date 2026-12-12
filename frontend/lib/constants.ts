export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://praveengroups.in";

export const CORPORATE_HIGHLIGHTS = [
  {
    label: "Business Model",
    value: "Holding Company & Multi-Business Group",
  },
  {
    label: "Corporate Function",
    value: "Centralized Management & Corporate IT Company",
  },
  {
    label: "Headquarters",
    value: "Corporate Office at Kattipalayam, Namakkal District, Tamil Nadu",
  },
  {
    label: "Operating Model",
    value: "Multiple Business Units With Centralized Corporate Functions",
  },
  {
    label: "Business Approach",
    value: "Technology-Driven • Customer-Focused • Growth-Oriented",
  },
];

export const PHILOSOPHY_STEPS = [
  {
    step: "Build",
    description:
      "Establish strong operational foundations, brand architecture, and digital infrastructure across every venture.",
  },
  {
    step: "Connect",
    description:
      "Unify multiple business units, teams, and customer channels under one centralized corporate framework.",
  },
  {
    step: "Serve",
    description:
      "Deliver reliable products, quality services, and clear communication with a customer-first mindset.",
  },
  {
    step: "Grow",
    description:
      "Accelerate sustainable expansion through technology, analytics, digital marketing, and continuous improvement.",
  },
];

export const CORPORATE_FUNCTIONS_GRID = [
  { name: "Digital Marketing", slug: "digital-marketing" },
  { name: "IT Services", slug: "website-development" },
  { name: "Website Development", slug: "website-development" },
  { name: "Application Development", slug: "app-development" },
  { name: "UI/UX Design", slug: "ui-ux-design" },
  { name: "Graphic Design", slug: "graphic-design" },
  { name: "Business Consulting", slug: "digital-marketing" },
  { name: "Business Automation", slug: "website-development" },
  { name: "Digital Transformation", slug: "website-development" },
  { name: "Business Process Management", slug: "website-development" },
  { name: "Data & Analytics", slug: "digital-marketing" },
];

export const WHY_CHOOSE_POINTS = [
  "Multi-Business Ecosystem",
  "Technology-Driven Solutions",
  "Customer-Centric Approach",
  "Professional Execution",
  "Digital-First Growth",
  "Professional & Experienced Team",
  "Reliable Products & Quality Services",
  "Affordable Pricing & Value For Money",
  "Strong Focus on Trust, Quality & Long-Term Relationships",
];

export const TRUST_AND_QUALITY_PILLARS = [
  {
    title: "Multi-Division Business Ecosystem",
    description: "A growing business ecosystem operating across multiple sectors.",
  },
  {
    title: "GST Compliance",
    description: "Applicable GST registration and invoicing requirements are followed where applicable.",
  },
  {
    title: "MSME",
    description:
      "MSME recognition and registration details can be displayed based on the organization's current official registration status.",
  },
  {
    title: "Customer-Focused Operations",
    description:
      "We focus on clear communication, reliable delivery, professional service, and long-term relationships.",
  },
];

export const MISSION_TEXT =
  "To Provide Quality Products, Innovative Services, And Reliable Business Solutions That Improve Everyday Life While Creating Sustainable Growth For Our Customers, Employees, Partners, And Society.";

export const VISION_TEXT =
  "To Become One Of India's Most Trusted Multi-Industry Business Groups By Delivering Excellence Through Innovation, Technology, Customer Satisfaction, And Continuous Business Development.";

export const CORE_VALUES = [
  "Integrity & Transparency",
  "Customer First Approach",
  "Innovation & Technology",
  "Quality Without Compromise",
  "Professional Excellence",
  "Social Responsibility",
  "Sustainable Growth",
  "Continuous Improvement",
];

export const CLIENT_PROJECT_PROCESS = [
  { number: "01", title: "Discovery", detail: "Understand your business, goals, challenges, audience, and requirements." },
  { number: "02", title: "Research", detail: "Study your market, competitors, customers, and technology requirements." },
  { number: "03", title: "Strategy", detail: "Define the digital, technology, design, and marketing strategy." },
  { number: "04", title: "Planning", detail: "Finalize scope, features, milestones, timeline, resources, and deliverables." },
  { number: "05", title: "UI/UX Design", detail: "Wireframes → UI Design → Prototype → Approval." },
  { number: "06", title: "Development", detail: "Frontend → Backend → Database → APIs → Integrations." },
  { number: "07", title: "Testing", detail: "Functional → Responsive → Security → Performance → User Testing." },
  { number: "08", title: "Launch", detail: "Deployment → Configuration → Domain → Hosting → Publishing." },
  { number: "09", title: "Marketing", detail: "SEO → Content → Social Media → Advertising → Lead Generation." },
  { number: "10", title: "Analytics", detail: "Track traffic, leads, sales, conversions, and campaign performance." },
  { number: "11", title: "Maintenance", detail: "Updates → Security → Backups → Monitoring → Technical Support." },
  { number: "12", title: "Growth", detail: "Optimization → New Features → New Campaigns → Digital Expansion." },
];

export const PRICING_FACTORS = [
  "Business Requirements",
  "Project Scope",
  "Number of Pages",
  "Number of Screens",
  "Features & Functionalities",
  "Design Complexity",
  "Customization",
  "User Roles",
  "Database Requirements",
  "API Integrations",
  "Payment Gateway",
  "Hosting & Servers",
  "Domain & SSL",
  "Content Requirements",
  "SEO Requirements",
  "Advertising Requirements",
  "Security Requirements",
  "Maintenance Requirements",
  "Delivery Timeline",
];

export const THIRD_PARTY_COSTS = [
  "Domain Registration",
  "Hosting & Cloud Servers",
  "Premium Plugins & Themes",
  "Software Licenses & APIs",
  "SMS, WhatsApp & Email Services",
  "Payment Gateway Charges",
  "Google & Apple Services",
  "Advertising Spend",
  "Stock Images, Videos, Music & Fonts",
  "Other External Services",
];

export const COMMUNITY_COLLABORATION_OPTIONS = [
  "Educational Institutions",
  "Organisations",
  "Businesses",
  "Volunteers",
  "Donors",
  "Community Groups",
];

export const COMMUNITY_FOCUS_AREAS = [
  "Education",
  "Social Welfare",
  "Skill Development",
  "Youth Empowerment",
  "Community Support",
  "Charity",
  "Career Guidance",
  "Community Development",
];

export const PLANS_WHATSAPP_NUMBER = "918675398848";

export function buildPlanWhatsAppUrl(
  pkg: {
    name: string;
    price_display: string;
    subtitle?: string;
    target_audience?: string;
    category_name?: string;
    condition_note?: string;
    features?: Array<{ text: string }>;
  },
  categoryName?: string
): string {
  const lines: string[] = [
    "Hello Praveen Groups Team,",
    "",
    "I would like to enquire about the following plan:",
  ];

  const resolvedCategory = categoryName || pkg.category_name;
  if (resolvedCategory) {
    lines.push(`*Category:* ${resolvedCategory}`);
  }
  lines.push(`*Plan:* ${pkg.name}`);
  lines.push(`*Price:* ${pkg.price_display}`);

  const scope = pkg.target_audience || pkg.subtitle;
  if (scope) {
    lines.push(`*Scope:* ${scope}`);
  }

  const features = pkg.features ?? [];
  if (features.length > 0) {
    lines.push("", "*Included Features:*");
    const visible = features.slice(0, 10);
    for (const feat of visible) {
      lines.push(`• ${feat.text}`);
    }
    if (features.length > 10) {
      lines.push(`(+${features.length - 10} more deliverables)`);
    }
  }

  if (pkg.condition_note) {
    lines.push("", `*Note:* ${pkg.condition_note}`);
  }

  lines.push("", "Please share the next steps and quotation details.");

  return `https://wa.me/${PLANS_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}
