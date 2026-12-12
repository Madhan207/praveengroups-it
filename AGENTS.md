# AGENTS.md: Praveen Groups Corporate Website

This file is the full specification. Read all of it before writing code.
Build **one phase at a time** (Section 14) and stop for approval after each.

---

## 0. Role and hard rules

Act as a senior full-stack developer, enterprise UI/UX designer, 3D web developer, software architect and SEO specialist.

**Project:** a complete, production-quality, multi-page corporate website for **PRAVEEN GROUPS OF COMPANIES**.
**Domain:** https://praveengroups.in
**It is:** a diversified multi-business group site with five divisions, centralised corporate management and corporate IT.
**It is NOT:** a portfolio site, a marketing agency site or a shopping site.
**Feel:** dynamic, immersive, premium, professional, technology-driven.

### Always
1. Treat `docs/Website Update.pdf` as the primary source of truth. Read all of it first.
2. If the PDF and this file disagree, list the conflict and ask. Do not guess.
3. Use exact package names, prices, features and conditions from the PDF.
4. Put missing information in an **unpublished** CMS field.
5. Keep all secrets in environment variables, never in frontend code or Git.
6. Run lint, type check, tests and build before saying a phase is done.

### Never
- Invent statistics, achievements, awards, certifications, leaders, testimonials, registration numbers, clients, jobs, charity events, donations or beneficiaries.
- Add fake discounts, offers or countdowns.
- Show a success message when a submission failed.
- Build fake tracking or booking features.
- Leave dead links, lorem ipsum or "coming soon" buttons that do nothing.

---

## 1. Technology stack

| Layer | Use |
|---|---|
| Frontend | Next.js (App Router), TypeScript (strict), React, Tailwind CSS |
| Motion | Framer Motion, GSAP + ScrollTrigger |
| 3D | Three.js, React Three Fiber, Drei |
| Icons | Lucide React |
| Forms | React Hook Form + Zod |
| Backend | Python, Django, Django REST Framework |
| Database | PostgreSQL |
| Admin | Django Admin |

Use current stable, mutually compatible versions and pin them.

### Folder structure
```
/
├── AGENTS.md
├── docs/                  Website Update.pdf, content inventory, decisions
├── frontend/
│   ├── app/               routes
│   ├── components/        ui/, layout/, sections/, three/, forms/
│   ├── lib/               API client, validation, SEO helpers
│   └── public/
├── backend/
│   ├── config/            settings/base.py, dev.py, prod.py
│   ├── apps/              core, business, services, content, enquiries
│   └── media/
├── docker-compose.yml     local PostgreSQL
├── .env.example
└── README.md
```

---

## 2. Design system

### Colours (define as Tailwind tokens)
| Token | Hex |
|---|---|
| Deep Navy | #071426 |
| Dark Blue | #0B1F3A |
| Royal Blue | #174EA6 |
| Electric Blue | #3478F6 |
| White | #FFFFFF |
| Soft White | #F5F7FB |
| Metallic Gold | #C9A45C |
| Slate Grey | #65748B |

- Dark backgrounds: hero and selected feature sections only.
- Light backgrounds: descriptions, service lists, forms.
- Gold is an accent, not body text on white.

### Typography
Headings: Manrope or Plus Jakarta Sans. Body: Inter. Load with `next/font`.
Define a clear scale for hero, section heading, business name, paragraph, button and navigation.

### UI
Generous spacing, consistent alignment, rounded corners, subtle shadows, one icon style, high-quality photography, refined glass effects used sparingly.
Avoid generic template looks, heavy gradients, random floating shapes and decoration without purpose.

### Reusable components
Button, Card, SectionHeading, DivisionCard, BusinessCard, PricingCard, Timeline, FAQ, Breadcrumbs, EnquiryForm, Modal, Navbar, MegaMenu, Footer.
Every interactive component needs hover, focus, active, disabled, loading and error states where relevant.

---

## 3. Motion and 3D

### Loader
- Animated Praveen Groups logo reveal with a subtle 3D background.
- First visit per session only. Maximum about 2 seconds. Never block on the 3D scene.

### Homepage hero (React Three Fiber)
- Abstract globe or connected digital network.
- **Five** highlighted nodes, one per division.
- Light trails, gentle particles, depth, mouse parallax, slow camera movement, elegant lighting.
- Animated headline and CTA entrance.
- No robots, game scenes or unrelated sci-fi objects.

### Scroll effects
Section and text reveals, image transitions, parallax, timeline drawing, card hovers, interactive ecosystem. Counters only for verified numbers.

### Performance and accessibility
- Load 3D with `next/dynamic` and `ssr: false`.
- Show a static fallback when WebGL is unavailable.
- Respect `prefers-reduced-motion`.
- Pause rendering when the scene is off screen or the tab is hidden.
- Use fewer particles on mobile.
- All content and navigation must work with animation disabled.

---

## 4. Navigation and routes

| Menu item | Route |
|---|---|
| Home | `/` |
| About Our Group | `/about` |
| Ecosystem | `/ecosystem`, `/ecosystem/[division]`, `/businesses/[slug]` |
| Corporate Functions | `/corporate-functions/[service]` |
| Plans & Solutions | `/plans` |
| Community Collaboration | `/community` |
| Get In Touch | `/contact` |

Secondary (dropdowns and footer): `/leadership`, `/careers`, `/blog`, `/milestones`, `/industries`, `/portfolio`, `/insights`, `/privacy-policy`, `/terms`.

- Desktop: logo, main menu, mega menus, contact button, sticky header with scroll effect.
- Mobile: smooth drawer, nested menus, touch targets of at least 44px, closes on navigation and Escape.

---

## 5. Homepage (in this order)

**1. Hero**
- Name: PRAVEEN GROUPS OF COMPANIES
- Positioning: Multi-Business Group & Central Corporate Digital Technology Company
- Headline: "One Group. Multiple Businesses. One Commitment to Growth."
- Text: "Praveen Groups connects business capabilities with technology, digital solutions, product services and customer-focused operations across multiple industries."
- Buttons: Explore Our Business Divisions, Explore Digital & Tech Services, Talk To Our Team

**2. Corporate Overview**
- Heading: "Building, Connecting and Growing Businesses Through Technology"
- Show business model, corporate function, headquarters (Kattipalayam, Namakkal District, Tamil Nadu, India), operating model and business approach.

**3. Five Corporate Pillars:** interactive 3D-depth cards linking to each division.
Holding Company & Corporate IT Management, E-Commerce, Service, Trust, Travels & Transport.

**4. Philosophy:** "Build → Connect → Serve → Grow". Cover strong foundations, connected operations, quality service, technology and continuous improvement.

**5. Ecosystem Preview:** network from headquarters to five divisions to their businesses.

**6. Corporate Functions:** Digital Marketing, IT Services, Website Development, Application Development, UI/UX Design, Business Consulting, Business Automation, Digital Transformation, Business Process Management, Data & Analytics.

**7. Company Evolution (animated timeline, PDF information only)**
- 2020: Business Journey Begins
- 2022: Digital & Retail Expansion
- 2026: Corporate Holding Unification
- Our Next Chapter: continued ecosystem development through technology, customer-focused services, strategic collaboration and operational excellence

**8. Why Choose Praveen Groups?** Multi-Business Ecosystem; Technology-Driven Solutions; Customer-Centric Approach; Professional Execution; Digital-First Growth; Professional & Experienced Team; Reliable Products & Quality Services; Affordable Pricing & Value for Money; Trust, Quality & Long-Term Relationships.

**9. Final CTA**
- Heading: "Your Business. Our Technology. Shared Growth."
- Text: "Whether you are launching a business, building your digital presence, developing an application, starting an online store, improving your marketing or transforming existing operations, Praveen Groups can help build the right digital foundation."
- Buttons: Start Your Journey, Discuss Your Requirement, Explore Our Business Ecosystem

**10. Footer:** introduction, navigation, five divisions, corporate functions, contacts, social links, business website links, copyright, Privacy Policy, Terms & Conditions.

---

## 6. About page

- Corporate overview from the PDF: who the group is, multi-business model, centralised corporate and IT management, business development, technology-driven operations, industries.
- Timeline: 2020, 2022, 2026, Future.
- **Mission:** "To Provide Quality Products, Innovative Services, And Reliable Business Solutions That Improve Everyday Life While Creating Sustainable Growth For Our Customers, Employees, Partners, And Society."
- **Vision:** "To Become One Of India's Most Trusted Multi-Industry Business Groups By Delivering Excellence Through Innovation, Technology, Customer Satisfaction, And Continuous Business Development."
- **Values:** Integrity & Transparency; Customer First Approach; Innovation & Technology; Quality Without Compromise; Professional Excellence; Social Responsibility; Sustainable Growth; Continuous Improvement.

---

## 7. Ecosystem pages (high priority)

Each division shows heading, short description, businesses, industry focus, services, visuals and official links (only those supplied). Each business gets its own card and profile page.

### Division 1: Holding Company & Corporate IT Management
**Praveen Groups of Companies:** centralised support for corporate management, technology, digital infrastructure, strategic planning, brand management, business development and operational coordination.
Functions: Corporate Management, Business Strategy, Brand Management, Corporate Administration, Digital Infrastructure, Technology Management, Digital Marketing, Web & App Development, UI/UX Design, Business Development, Data & Analytics, Process Management.

### Division 2: E-Commerce
| Business | Focus |
|---|---|
| PraveenMart | Supermarket, Groceries, Household Essentials, Personal Care, Daily Needs |
| Praveen Lifestyles | Fashion, Clothing, Lifestyle Products, Accessories, Footwear |
| Praveen Electro World | Electronics Retail, Wholesale, Home Appliances, Mobiles, Smart Devices, Audio, Security, Networking, Solar Solutions |
| Praveen Global Enterprises | Premium Construction Materials, Electrical Products, Hardware; residential, commercial and industrial project supplies |
| Praveen Spiritual Stores | Spiritual Products, Religious Books, Temple Essentials, Pooja Materials |
| Namma Mannu | Organic Foods, Agricultural Products, Traditional Foods, Natural Living |

### Division 3: Service
| Business | Services |
|---|---|
| Praveen Electronics | Electronics, Mobile, Laptop and TV Repair; Technical Support; Home Appliance Service |
| Praveen Events | Audio, Professional DJ, Stage Sound, Lighting, Weddings, Corporate Events |
| Praveen Studios Entertainment | Photography, Videography, Studio Production, Drone Services, Creative Media, Commercial Shoots |

### Division 4: Trust (distinct, respectful design)
| Organisation | Focus |
|---|---|
| Praveen Welfare Trust | Community Welfare, Healthcare Support, Food Support, Child Welfare, Rural Development, Disaster Relief, Charity |
| Praveen Educational Trust | Education, Skill Development, Career Guidance, Youth Empowerment, Women Empowerment, Rural Education |

### Division 5: Travels & Transport
**Praveen Transports:** Parcel Delivery, Logistics, Transportation, Rentals, Courier Support, Shipment Management.

Show these in a separate block labelled **"Planned digital capabilities"**: Shipment Booking, Pickup Requests, Parcel Tracking, Delivery Status, Customer Notifications, Delivery Management, Route Management, Transport Administration.

---

## 8. Corporate Functions

Heading: "Technology That Helps Businesses Move Forward."
Explain that the central digital and technology function helps launch, operate, market, automate and grow businesses. One section or page per service:

- **Digital Marketing** ("Get Seen. Get Customers. Grow Digitally."): Strategy, SEO, Local SEO, Social Media, Google Ads, Meta Ads, Content, E-Commerce Marketing, Lead Generation, Conversion Optimisation, Google Business Profile, Analytics & Reporting, Automation. CTA: Grow Your Business Online.
- **Website Development:** business sites, e-commerce sites, custom platforms. PDF packages.
- **App Development:** Android, iOS, Cross-Platform, Backend, API Integration, Admin Dashboards, Payments, Notifications, Analytics. PDF packages.
- **Graphic Design:** Social Creatives, Banners, Ad Creatives, Campaigns, Presentations, Marketing Materials, Event Creatives, Brand Communication. PDF pricing.
- **UI/UX Design:** Research, Personas, Journeys, Information Architecture, User Flows, Wireframes, Prototypes, UI, Usability Testing, Improvements.

---

## 9. Plans & Solutions

Groups: Website packages, App packages, Graphic Design packages, Combined Enterprise Solutions.

| Combined solution | Includes |
|---|---|
| Business Launch | Branding, Website, Digital Marketing |
| Business Growth | Website, SEO, Social Media, Advertising, Analytics |
| E-Commerce | Branding, E-Commerce Website, Mobile App, Payment, Marketing |
| Digital Transformation | Website, App, Admin Panel, CRM, UI/UX, Digital Marketing |
| Enterprise Technology | UI/UX, Web Platform, Mobile Apps, Admin Panel, API, Cloud, Security, Analytics, Digital Marketing |

- Package cards, feature lists and comparison view.
- Mark "recommended" only if the PDF does.
- Custom work uses a quotation form.
- Each enquiry button opens `/contact?service=<slug>` with the service prefilled.

---

## 10. Community Collaboration

Feature both trusts and their areas: Education, Social Welfare, Skill Development, Youth Empowerment, Community Support, Charity, Career Guidance, Community Development.
Collaboration options: Educational Institutions, Organisations, Businesses, Volunteers, Donors, Community Groups.
Include a working collaboration form. Do not add online donation payments unless asked.

---

## 11. Contact

**Praveen Groups of Companies**, Kattipalayam, Namakkal District, Tamil Nadu, India
**Email:** admin@praveengroups.in

| Department | Phone |
|---|---|
| Corporate Office | +91 9488483452 |
| Technical Support | +91 8438926321 |
| Customer Care | +91 8667786321 |
| Accounts & Billing | +91 8675398848 |
| Business Enquiries | +91 9344998848 |

- Click-to-call, click-to-email and WhatsApp (only on numbers the owner confirms).
- Map embed only after the owner confirms the exact office location.
- Business, service and general enquiry forms.
- Fields: Name, Email, Phone, Company, Service category, Subject, Message.

---

## 12. Other pages
*(Sections 12 and 13 are proposed additions. Check them against the PDF.)*

- **Leadership:** professional layout driven by the CMS. No invented names, photos or positions.
- **Careers:** published openings from the CMS, with an honest empty state.
- **Blog / Insights:** CMS posts with slug, category, cover image, SEO fields and draft/publish.
- **Milestones:** the documented timeline, extendable in Admin.
- **Industries:** industries covered by the five divisions.
- **Portfolio:** only real, approved work.
- **Privacy Policy / Terms:** editable drafts, marked for legal review before publishing.
- **404 and error pages:** branded, with a route home.

---

## 13. Backend, security, SEO and quality

### Models
Division, Business, Service, PackageCategory, Package, PackageFeature, TimelineEvent, Leader, JobOpening, Post, PortfolioItem, Page, SiteSetting, Enquiry.
Public content has `is_published`, `display_order`, timestamps and SEO fields where relevant.
`Enquiry` has type, form fields, status (new, in progress, closed) and created date.

### API (`/api/v1/`)
Read-only endpoints for published content, plus `POST /enquiries/`. Paginate lists. Return clear validation errors.

### Security
Server-side validation, rate limiting, honeypot field, CSRF and CORS allow-list, secure headers, restricted uploads, HTTPS in production, `DEBUG=False`, no personal data in logs.

### Enquiry flow
Validate, save to PostgreSQL, then send email if configured. An email failure must not lose a saved enquiry.

### SEO
Unique title and description per page, canonical URLs, Open Graph, `sitemap.xml`, `robots.txt`, breadcrumbs, JSON-LD (Organization, BreadcrumbList, Service, Article). Use only verified facts.

### Targets
- Lighthouse on mobile: Performance 85+, Accessibility 95+, SEO 95+.
- WCAG 2.1 AA: keyboard access, visible focus, labels, alt text, contrast.
- Test widths: 360, 768, 1024, 1440px.
- Tests: API and form tests, plus browser checks of navigation and enquiries.

---

## 14. Build phases

After each phase: run checks, verify in the browser, report what was done with screenshots, list missing information, then **stop**.

| Phase | Build | Done when |
|---|---|---|
| 0 | Read PDF; write `docs/content-inventory.md`; plan | All packages, prices, links and gaps are listed; no code yet |
| 1 | Project setup, database, design tokens, base components | Both apps run locally |
| 2 | Models, Admin, API, seed data from inventory | Content is editable in Admin |
| 3 | Navbar, footer, Homepage without 3D | All sections responsive |
| 4 | Loader, 3D hero, scroll motion | Fallback and reduced motion work |
| 5 | About, Ecosystem, business profiles | All divisions and businesses have pages |
| 6 | Corporate Functions, Plans | Prices match the PDF exactly |
| 7 | Community, Contact, forms, email | Success and failure both tested |
| 8 | Remaining pages | No dead links |
| 9 | SEO, accessibility, performance, security | Targets met |
| 10 | Deployment guide and handover | README covers setup, environment, backup and deploy |

---

## 15. Final checklist
- [ ] Every route and link works
- [ ] Prices and contacts match the PDF
- [ ] No invented content or placeholders are public
- [ ] Forms save to the database and appear in Admin
- [ ] No secrets in the repository
- [ ] Mobile, keyboard and reduced-motion checks pass
- [ ] Production build succeeds
