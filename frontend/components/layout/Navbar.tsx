"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";

import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import type { Division, ServiceItem } from "@/lib/types";
import { MegaMenu, type MegaMenuItem } from "./MegaMenu";

interface NavbarProps {
  divisions: Division[];
  services: ServiceItem[];
}

type MenuKey = "about" | "ecosystem" | "functions" | "community" | null;

export function Navbar({ divisions, services }: NavbarProps) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<MenuKey>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveMega(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMega(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMega(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  const divisionImages: Record<string, string> = {
    "holding-corporate-it": "/images/divisions/holding-corporate-it.jpg",
    "e-commerce": "/images/divisions/e-commerce.jpg",
    service: "/images/divisions/service.jpg",
    trust: "/images/divisions/trust.jpg",
    "travels-transport": "/images/divisions/travels-transport.jpg",
  };

  const aboutItems: MegaMenuItem[] = [
    {
      label: "About Our Group",
      href: "/about",
      description: "Corporate overview, mission, vision, core values, and centralized holding framework.",
      imageSrc: "/images/heroes/about.jpg",
    },
    {
      label: "Company Milestones",
      href: "/milestones",
      description: "Documented evolution from 2020 through 2026 corporate holding unification.",
      imageSrc: "/images/heroes/milestones.jpg",
    },
    {
      label: "Leadership",
      href: "/leadership",
      description: "Corporate leadership directory managed via the Praveen Groups CMS.",
      imageSrc: "/images/heroes/home-cta.jpg",
    },
    {
      label: "Careers",
      href: "/careers",
      description: "Explore published openings across our divisions and corporate IT team.",
      imageSrc: "/images/heroes/corporate-functions-studio.jpg",
    },
  ];

  const ecosystemItems: MegaMenuItem[] = [
    ...divisions.map((div) => ({
      label: div.name,
      href: `/ecosystem/${div.slug}`,
      description: div.tagline || div.short_description,
      imageSrc: div.hero_image || divisionImages[div.slug] || "/images/divisions/holding-corporate-it.jpg",
    })),
    {
      label: "Industries We Serve",
      href: "/industries",
      description: "Sectors spanning technology, e-commerce, services, trusts, and transport.",
      imageSrc: "/images/heroes/corporate-functions.jpg",
    },
  ];

  const functionItems: MegaMenuItem[] = [
    ...services.map((srv) => ({
      label: srv.name,
      href: `/corporate-functions/${srv.slug}`,
      description: srv.tagline,
      imageSrc: "/images/heroes/corporate-functions.jpg",
    })),
    {
      label: "Portfolio",
      href: "/portfolio",
      description: "Approved client work and corporate digital implementations.",
      imageSrc: "/images/divisions/holding-corporate-it.jpg",
    },
  ];

  const communityItems: MegaMenuItem[] = [
    {
      label: "Community Collaboration",
      href: "/community",
      description: "Partner with Praveen Welfare Trust & Educational Trust or subscribe for updates.",
      imageSrc: "/images/divisions/trust.jpg",
    },
    {
      label: "Blog",
      href: "/blog",
      description: "Articles on digital growth, SEO, web platforms, and business transformation.",
      imageSrc: "/images/heroes/corporate-functions.jpg",
    },
    {
      label: "Insights & Updates",
      href: "/insights",
      description: "Announcements, corporate initiatives, and ecosystem growth stories.",
      imageSrc: "/images/divisions/holding-corporate-it.jpg",
    },
  ];

  const megaMap: Record<
    Exclude<MenuKey, null>,
    {
      title: string;
      subtitle: string;
      previewImage: string;
      items: MegaMenuItem[];
      footerLink: { label: string; href: string };
    }
  > = {
    about: {
      title: "About Praveen Groups",
      subtitle:
        "A diversified multi-business holding company headquartered in Kattipalayam, Namakkal District, Tamil Nadu.",
      previewImage: "/images/heroes/about.jpg",
      items: aboutItems,
      footerLink: { label: "Explore About Our Group", href: "/about" },
    },
    ecosystem: {
      title: "Five Corporate Pillars",
      subtitle:
        "Connected operations across Holding & Corporate IT, E-Commerce, Service, Trust, and Travels & Transport.",
      previewImage: "/images/divisions/e-commerce.jpg",
      items: ecosystemItems,
      footerLink: { label: "View Full Ecosystem Hub", href: "/ecosystem" },
    },
    functions: {
      title: "Corporate Digital & Tech Functions",
      subtitle:
        "Central technology capabilities helping businesses launch, operate, market, automate, and scale.",
      previewImage: "/images/heroes/corporate-functions-studio.jpg",
      items: functionItems,
      footerLink: { label: "Compare Plans & Solutions", href: "/plans" },
    },
    community: {
      title: "Community & Publications",
      subtitle:
        "Social impact through our Trusts alongside corporate announcements and digital insights.",
      previewImage: "/images/divisions/trust.jpg",
      items: communityItems,
      footerLink: { label: "Collaborate With Us", href: "/community" },
    },
  };

  const navLinkClass = (active: boolean) =>
    `inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg px-1.5 xl:px-2.5 py-2 text-[13px] xl:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue ${
      active ? "text-royal-blue font-semibold" : "text-deep-navy hover:text-royal-blue"
    }`;

  const renderDropdownTrigger = (
    key: Exclude<MenuKey, null>,
    label: string,
    href: string,
    isActive: boolean
  ) => {
    const isOpen = activeMega === key;
    return (
      <div
        className="inline-flex shrink-0 items-center whitespace-nowrap"
        onMouseEnter={() => setActiveMega(key)}
      >
        <Link
          href={href}
          onClick={() => setActiveMega(null)}
          className={navLinkClass(isActive || isOpen)}
        >
          {label}
        </Link>
        <button
          type="button"
          aria-label={`Toggle ${label} submenu`}
          aria-expanded={isOpen}
          onClick={() => setActiveMega(isOpen ? null : key)}
          className={`-ml-0.5 inline-flex h-8 w-5 shrink-0 items-center justify-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue ${
            isOpen ? "text-royal-blue" : "text-slate-grey hover:text-royal-blue"
          }`}
        >
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      </div>
    );
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "border-b border-slate-grey/15 bg-white/95 shadow-sm backdrop-blur-md"
          : "border-b border-slate-grey/10 bg-white"
      }`}
      onMouseLeave={() => setActiveMega(null)}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 xl:gap-4">
        <Link
          href="/"
          aria-label="Praveen Groups of Companies Home"
          className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue"
        >
          <BrandLogo variant="dark" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1.5">
          <Link
            href="/"
            onMouseEnter={() => setActiveMega(null)}
            className={navLinkClass(pathname === "/")}
          >
            Home
          </Link>

          {renderDropdownTrigger(
            "about",
            "About Our Group",
            "/about",
            pathname.startsWith("/about") ||
              pathname.startsWith("/milestones") ||
              pathname.startsWith("/leadership") ||
              pathname.startsWith("/careers")
          )}

          {renderDropdownTrigger(
            "ecosystem",
            "Ecosystem",
            "/ecosystem",
            pathname.startsWith("/ecosystem") ||
              pathname.startsWith("/businesses") ||
              pathname.startsWith("/industries")
          )}

          {renderDropdownTrigger(
            "functions",
            "Corporate Functions",
            "/corporate-functions/digital-marketing",
            pathname.startsWith("/corporate-functions") || pathname.startsWith("/portfolio")
          )}

          <Link
            href="/plans"
            onMouseEnter={() => setActiveMega(null)}
            className={navLinkClass(pathname.startsWith("/plans"))}
          >
            Plans &amp; Solutions
          </Link>

          {renderDropdownTrigger(
            "community",
            "Community Collaboration",
            "/community",
            pathname.startsWith("/community") ||
              pathname.startsWith("/blog") ||
              pathname.startsWith("/insights")
          )}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden lg:block" onMouseEnter={() => setActiveMega(null)}>
            <Button href="/contact" variant="primary" size="sm">
              Get In Touch
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-grey/20 text-deep-navy transition-colors hover:bg-soft-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop MegaMenu */}
      {activeMega && (
        <MegaMenu
          {...megaMap[activeMega]}
          onNavigate={() => setActiveMega(null)}
        />
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-grey/15 bg-white px-4 pb-6 pt-4 shadow-xl lg:hidden">
          <nav aria-label="Mobile navigation" className="space-y-1">
            <Link
              href="/"
              className="flex min-h-[44px] items-center rounded-xl px-3 font-medium text-deep-navy hover:bg-soft-white"
            >
              Home
            </Link>

            {(["about", "ecosystem", "functions", "community"] as const).map((key) => {
              const section = megaMap[key];
              const isOpen = mobileGroup === key;
              return (
                <div key={key} className="rounded-xl border border-slate-grey/10">
                  <button
                    type="button"
                    onClick={() => setMobileGroup(isOpen ? null : key)}
                    aria-expanded={isOpen}
                    className="flex min-h-[44px] w-full items-center justify-between px-3 text-left font-medium text-deep-navy"
                  >
                    <span>{section.title}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="space-y-1 border-t border-slate-grey/10 bg-soft-white px-3 py-2">
                      {section.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex min-h-[44px] items-center rounded-lg px-2 text-sm text-deep-navy hover:text-royal-blue"
                        >
                          {item.label}
                        </Link>
                      ))}
                      <Link
                        href={section.footerLink.href}
                        className="flex min-h-[44px] items-center rounded-lg px-2 text-sm font-semibold text-royal-blue"
                      >
                        {section.footerLink.label}
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              href="/plans"
              className="flex min-h-[44px] items-center rounded-xl px-3 font-medium text-deep-navy hover:bg-soft-white"
            >
              Plans &amp; Solutions
            </Link>

            <div className="pt-3">
              <Button href="/contact" variant="primary" className="w-full">
                Get In Touch
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
