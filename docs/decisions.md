# Praveen Groups Corporate Website — Implementation Plan & Decisions (Phase 0)

## Architecture Overview

- **Frontend:** Next.js (App Router), TypeScript (strict), Tailwind CSS, Framer Motion, GSAP + ScrollTrigger, Three.js + React Three Fiber + Drei, Lucide React, React Hook Form + Zod.
- **Backend:** Python, Django, Django REST Framework, PostgreSQL, Django Admin.
- **Separation of concerns:** Django owns data modeling, validation, rate-limited enquiry persistence + email dispatch, and CMS administration; Next.js consumes `/api/v1/` with ISR/SSR, SEO metadata, and 3D/motion layers.

---

## Phased Delivery Plan (Per `AGENTS.md` §14)

| Phase | Scope | Exit Gate |
|---|---|---|
| **0** | Read `Website Update.pdf`, create `docs/content-inventory.md` & `docs/decisions.md`, list conflicts & gaps | No code written; owner reviews inventory and resolves conflicts |
| **1** | Monorepo scaffold (`frontend/`, `backend/`, `docker-compose.yml`, `.env.example`), Tailwind design tokens, typography (`Manrope`/`Plus Jakarta Sans` + `Inter`), base UI components | Both apps run locally; lint/typecheck/build pass |
| **2** | Django models (`core`, `business`, `services`, `content`, `enquiries`), Admin config, `/api/v1/` endpoints, idempotent seed command from `docs/content-inventory.md` | API tests pass; content editable in Django Admin; missing items marked `is_published=False` |
| **3** | Sticky Navbar + MegaMenu + Mobile Drawer, Footer, Homepage (all 10 sections without 3D) | Responsive verified at 360, 768, 1024, 1440px |
| **4** | First-visit Loader (≤2s), R3F 3D Hero (5 division nodes, WebGL fallback, pause off-screen/hidden), GSAP/Framer Scroll Motion + `prefers-reduced-motion` | Reduced motion and WebGL-disabled fallback verified |
| **5** | About page, Ecosystem hub, 5 Division pages, 13 Business/Trust/Transport profile pages | All divisions & businesses render from API with official social/web links |
| **6** | Corporate Functions (`/corporate-functions/[service]`) + Plans & Solutions (`/plans`) with comparison view & `/contact?service=<slug>` prefill | Exact package names, prices, ⭐ badges, and conditions match PDF |
| **7** | Community Collaboration (`/community`), Contact (`/contact`), Enquiry forms (Business, Service, General, Trust Collaboration, Updates Subscription), DB save + safe email dispatch | Validation, honeypot, rate limit, success & simulated email-failure states tested |
| **8** | Secondary pages: Leadership, Careers, Blog, Milestones, Industries, Portfolio, Insights, Privacy Policy, Terms, 404/Error | Zero dead links; honest empty states for unpublished CMS items |
| **9** | SEO (`sitemap.xml`, `robots.txt`, canonical, OG, JSON-LD), WCAG 2.1 AA audit, Lighthouse tuning (Perf 85+, A11y 95+, SEO 95+), security hardening | Automated checks + Lighthouse + security checklist pass |
| **10** | Production deployment guide & handover (`README.md`: setup, env vars, DB backup/restore, deploy) | Full final checklist (§15) verified |

---

## Decisions Log

- **2026-12-12 (Phase 0):** Extracted full content inventory from the 86-page `Website Update.pdf`. Identified 7 conflicts between `Website Update.pdf` and `AGENTS.md` (and internal PDF sections) plus 14 CMS/owner information gaps.
- **2026-12-12 (Proceeding through all phases per user instruction):**
  1. **Combo & Service Packages:** Publish all PDF package groups cleanly categorized on `/plans` and Corporate Functions (Digital Marketing, Web Development, App Development, Graphic Design, UI/UX Design, Combo Set A Project Packages, Combo Set B Monthly & Growth Packages, and unpriced Combined Enterprise Digital Solutions), omitting the internal draft note (`"This is where I would make Praveen Groups' strongest offers."`). Publish Praveen DJ Events packages on the `Praveen Events` business page. Keep PDF ⭐ recommended badges exact.
  2. **Canonical Phone Mapping:** Use PDF p. 52 & `AGENTS.md` §11 mapping (`Corporate Office: +91 9488483452`, `Technical Support: +91 8438926321`, `Customer Care: +91 8667786321`, `Accounts & Billing: +91 8675398848`, `Business Enquiries: +91 9344998848`). Keep WhatsApp numbers and Map embed disabled/unpublished until owner confirms.
  3. **Ecosystem Completeness:** Include all 6 E-Commerce businesses (`PraveenMart`, `Praveen Lifestyles`, `Praveen Electro World`, `Praveen Global Enterprises`, `Praveen Spiritual Stores`, `Namma Mannu` — noting PraveenMart also operates the multi-brand marketplace at `www.praveenmart.in`) and all 3 Service businesses (`Praveen Electronics`, `Praveen Events` / `Praveen DJ Events`, `Praveen Studios Entertainment`), plus Trust and Transport divisions.
  4. **Community Collaboration (`/community`):** Combine Trust Division collaboration (with collaboration enquiry form for Educational Institutions, Organizations, Businesses, Volunteers, Donors, Community Groups) and "Stay Connected / Subscribe for Updates" form (persisted to PostgreSQL). No online donation payments.
  5. **Praveen Transports:** Display the 8 future digital capabilities under **"Planned digital capabilities"** (no fake tracking/booking widget), linking to `https://www.praveentransports.in` and `/contact?service=praveen-transports`.
  6. **E-Commerce Storefront Spec (PDF pp. 57–60, 73–80):** Out of scope for the `praveengroups.in` corporate site; external shopping links point to `https://www.praveenmart.in`.
  7. **Missing Data:** Stored in `is_published=False` or empty CMS fields in Django Admin (Leadership, Careers, Blog, Insights, Portfolio, GSTIN/MSME numbers, Praveen Studios prices, WhatsApp, Map coordinates, Legal review status).
