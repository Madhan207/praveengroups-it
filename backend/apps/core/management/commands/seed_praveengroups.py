"""Idempotent seed command populating verified content from Website Update.pdf."""
from django.core.management.base import BaseCommand
from django.db import transaction

from apps.business.models import Business, Division
from apps.content.models import Page
from apps.core.models import SiteSetting, TimelineEvent
from apps.services.models import Package, PackageCategory, PackageFeature, Service


class Command(BaseCommand):
    help = "Seed Praveen Groups database with verified content from Website Update.pdf."

    @transaction.atomic
    def handle(self, *args, **options) -> None:
        self._seed_site_settings()
        self._seed_timeline()
        divisions = self._seed_divisions()
        businesses = self._seed_businesses(divisions)
        services = self._seed_services()
        self._seed_packages(services, businesses)
        self._seed_legal_pages()
        self.stdout.write(self.style.SUCCESS("Seeded Praveen Groups corporate content successfully."))

    def _seed_site_settings(self) -> None:
        setting, _ = SiteSetting.objects.get_or_create(id=1)
        setting.organization_name = "PRAVEEN GROUPS OF COMPANIES"
        setting.primary_domain = "https://praveengroups.in"
        setting.tagline = "One Group. Multiple Businesses. One Commitment To Growth."
        setting.positioning = "Multi-Business Group & Central Corporate Digital Technology Company"
        setting.headquarters_location = "Kattipalayam, Namakkal District, Tamil Nadu, India"
        setting.email = "praveengroupsofcompanies@gmail.com"
        setting.corporate_phone = "+91 9488483452"
        setting.technical_support_phone = "+91 8438926321"
        setting.customer_care_phone = "+91 8667786321"
        setting.accounts_billing_phone = "+91 8675398848"
        setting.business_enquiries_phone = "+91 9344998848"
        setting.facebook_url = "https://www.facebook.com/praveengroupsofcompanies"
        setting.instagram_url = "https://www.instagram.com/praveengroups.in/"
        setting.linkedin_url = "https://www.linkedin.com/company/praveen-groups-of-companies"
        setting.official_websites = [
            {"label": "Praveen Groups (Primary)", "url": "https://www.praveengroups.in"},
            {"label": "Praveen Groups (.co.in)", "url": "https://www.praveengroups.co.in"},
            {"label": "Praveen Transports", "url": "https://www.praveentransports.in"},
            {"label": "PraveenMart", "url": "https://www.praveenmart.in"},
        ]
        setting.save()

    def _seed_timeline(self) -> None:
        events = [
            {
                "year_label": "2020",
                "title": "Business Journey Begins",
                "subtitle": "Foundations in Namakkal District",
                "description": (
                    "Our business journey began in 2020 with initiatives across regional trade, "
                    "electronics, local services, entertainment, and transportation-related activities "
                    "at our headquarters in Kattipalayam, Namakkal District."
                ),
                "is_future": False,
                "display_order": 1,
            },
            {
                "year_label": "2022",
                "title": "Digital & Retail Expansion",
                "subtitle": "Multi-Sector Initiatives",
                "description": (
                    "The business ecosystem expanded through new initiatives in electronics, retail, "
                    "e-commerce, lifestyle, agricultural products, and customer services."
                ),
                "is_future": False,
                "display_order": 2,
            },
            {
                "year_label": "2026",
                "title": "Corporate Holding Unification",
                "subtitle": "Unified Corporate Framework",
                "description": (
                    "Praveen Groups Of Companies was formally established as a centralized holding "
                    "company and corporate IT Management Division, bringing multiple business interests "
                    "and operating divisions under a unified corporate framework."
                ),
                "is_future": False,
                "display_order": 3,
            },
            {
                "year_label": "Our Next Chapter",
                "title": "Continued Ecosystem Development",
                "subtitle": "Technology & Operational Excellence",
                "description": (
                    "We continue to develop our ecosystem through technology, digital transformation, "
                    "customer-focused services, strategic collaboration, operational excellence, and "
                    "responsible business expansion."
                ),
                "is_future": True,
                "display_order": 4,
            },
        ]
        for item in events:
            TimelineEvent.objects.update_or_create(
                year_label=item["year_label"],
                defaults={**item, "is_published": True},
            )

    def _seed_divisions(self) -> dict[str, Division]:
        data = [
            {
                "slug": "holding-corporate-it",
                "name": "Holding Company & Corporate IT Management Division",
                "pillar_number": 1,
                "accent_style": "corporate",
                "tagline": "Centralized Management, Corporate IT & Digital Transformation",
                "short_description": (
                    "Praveen Groups of Companies provides centralized support for group-level corporate "
                    "management, technology, digital infrastructure, strategic planning, brand management, "
                    "business development, and operational coordination."
                ),
                "overview": (
                    "Our corporate division provides centralized management and strategic direction across "
                    "the group while developing technology-driven business solutions for internal operating "
                    "units and external business clients."
                ),
                "industry_focus": [
                    "Corporate Management",
                    "Information Technology",
                    "Digital Marketing",
                    "Software & Platforms",
                    "Business Consulting",
                ],
                "core_functions": [
                    "Corporate Management",
                    "Business Strategy",
                    "Brand Management",
                    "Corporate Administration",
                    "Digital Infrastructure",
                    "Technology Management",
                    "Digital Marketing",
                    "Web & App Development",
                    "UI/UX Design",
                    "Business Development",
                    "Data & Analytics",
                    "Process Management",
                    "Business Consulting",
                    "Business Automation",
                    "Digital Transformation",
                ],
                "display_order": 1,
            },
            {
                "slug": "e-commerce",
                "name": "E-Commerce Division",
                "pillar_number": 2,
                "accent_style": "ecommerce",
                "tagline": "Products, Commerce & Digital Retail.",
                "short_description": (
                    "The E-Commerce Division brings together and connects customers with products and "
                    "commercial services, including a seller ecosystem, through online and offline business channels."
                ),
                "overview": (
                    "Operating across multi-department retail, lifestyle, electronics, construction supplies, "
                    "spiritual essentials, and organic agriculture products."
                ),
                "industry_focus": [
                    "Online Retail",
                    "Electronics",
                    "Lifestyle",
                    "Multi-Category Products",
                    "Trading",
                    "Agriculture & Organic Products",
                    "Customer Commerce",
                    "Spiritual Products",
                    "Seller Ecosystem",
                    "Construction Materials",
                ],
                "core_functions": [],
                "display_order": 2,
            },
            {
                "slug": "service",
                "name": "Service Division",
                "pillar_number": 3,
                "accent_style": "service",
                "tagline": "Creative Services. Events. Media. Sound Systems.",
                "short_description": (
                    "The Service Division provides specialized electronics repair, technical support, "
                    "entertainment, events, media, and creative production services for individuals, "
                    "businesses, and organizations."
                ),
                "overview": (
                    "Delivering dependable technical servicing alongside professional audio, lighting, "
                    "photography, videography, and creative brand media."
                ),
                "industry_focus": [
                    "Electronics & Appliance Service",
                    "Event Management",
                    "Professional Sound Systems & DJ",
                    "Stage Lighting",
                    "Photography & Videography",
                    "Drone & Studio Production",
                    "Commercial Media",
                ],
                "core_functions": [],
                "display_order": 3,
            },
            {
                "slug": "trust",
                "name": "Trust Division",
                "pillar_number": 4,
                "accent_style": "trust",
                "tagline": "Creating Opportunities. Supporting Communities. Building a Better Future.",
                "short_description": (
                    "The Trust Division works to create positive social impact through education, "
                    "social welfare, skill development, youth empowerment, and community development initiatives."
                ),
                "overview": (
                    "Through Praveen Welfare Trust and Praveen Educational Trust, we support individuals, "
                    "students, families, and communities by creating opportunities, providing assistance, "
                    "and welcoming collaboration with institutions, businesses, volunteers, donors, and community groups."
                ),
                "industry_focus": [
                    "Social Welfare",
                    "Education",
                    "Skill Development",
                    "Youth Empowerment",
                    "Women Empowerment",
                    "Community Support",
                    "Charitable Initiatives",
                    "Career Guidance",
                ],
                "core_functions": [],
                "display_order": 4,
            },
            {
                "slug": "travels-transport",
                "name": "Travels & Transport Division",
                "pillar_number": 5,
                "accent_style": "transport",
                "tagline": "Moving People, Parcels & Possibilities.",
                "short_description": (
                    "Focused on safe, reliable, and technology-driven transportation, parcel delivery, "
                    "courier support, logistics, and rental services across India."
                ),
                "overview": (
                    "Praveen Transports combines modern logistics planning with dependable parcel handling "
                    "and passenger mobility while building future digital logistics capabilities."
                ),
                "industry_focus": [
                    "Parcel Delivery",
                    "Logistics",
                    "Transportation Services",
                    "Vehicle Rentals",
                    "Courier Support",
                    "Shipment Management",
                ],
                "core_functions": [],
                "display_order": 5,
            },
        ]
        result: dict[str, Division] = {}
        for item in data:
            obj, _ = Division.objects.update_or_create(
                slug=item["slug"],
                defaults={**item, "is_published": True},
            )
            result[obj.slug] = obj
        return result

    def _seed_businesses(self, divisions: dict[str, Division]) -> dict[str, Business]:
        items = [
            # Division 1: Holding Company
            {
                "division": divisions["holding-corporate-it"],
                "slug": "praveen-groups-of-companies",
                "name": "Praveen Groups of Companies",
                "subtitle": "Parent Holding Company & Corporate IT Management",
                "short_description": (
                    "Centralized holding company overseeing corporate management, strategic planning, "
                    "brand governance, and corporate IT & digital solutions."
                ),
                "full_description": (
                    "Praveen Groups of Companies serves as the centralized corporate headquarters in "
                    "Kattipalayam, Namakkal District, Tamil Nadu. It unifies all five divisions and provides "
                    "enterprise digital services including digital marketing, web & application development, "
                    "UI/UX design, business consulting, automation, and analytics."
                ),
                "focus_areas": [
                    "Corporate Management",
                    "Business Strategy",
                    "Brand Management",
                    "Digital Infrastructure",
                    "Technology Management",
                    "Business Process Management",
                    "Digital Transformation",
                    "Data & Analytics",
                ],
                "services_offered": [
                    "Digital Marketing Services",
                    "Web Development Services",
                    "App Development Services",
                    "Design & UI/UX Services",
                    "Business Consulting & Automation",
                ],
                "website_url": "https://www.praveengroups.in",
                "facebook_url": "https://www.facebook.com/praveengroupsofcompanies",
                "instagram_url": "https://www.instagram.com/praveengroupsofcompanies/",
                "display_order": 1,
            },
            # Division 2: E-Commerce
            {
                "division": divisions["e-commerce"],
                "slug": "praveenmart",
                "name": "PraveenMart",
                "subtitle": "Multi-Department Supermarket & Digital Marketplace",
                "short_description": (
                    "Supermarket, groceries, household essentials, personal care, daily needs, and "
                    "multi-brand e-commerce marketplace connecting buyers and sellers across India."
                ),
                "full_description": (
                    "PraveenMart brings shopping and online selling together in one marketplace at "
                    "praveenmart.in, covering groceries, household essentials, personal care, stationery, "
                    "and specialized partner brand catalogues while supporting businesses and sellers online."
                ),
                "focus_areas": [
                    "Supermarket",
                    "Groceries",
                    "Household Essentials",
                    "Personal Care",
                    "Daily Needs",
                    "Kitchen & Stationery",
                    "Multi-Brand Seller Marketplace",
                ],
                "services_offered": [
                    "Online & Offline Retail",
                    "Seller Onboarding & Dashboard",
                    "India-Wide Delivery",
                ],
                "website_url": "https://www.praveenmart.in",
                "facebook_url": "https://www.facebook.com/praveenmartofc",
                "instagram_url": "https://www.instagram.com/praveenmart/",
                "support_phones": ["+91 8438926321"],
                "support_hours": "Monday–Saturday | 9:30 AM–7:00 PM IST",
                "display_order": 1,
            },
            {
                "division": divisions["e-commerce"],
                "slug": "praveen-lifestyles",
                "name": "Praveen Lifestyles",
                "subtitle": "Fashion, Clothing & Lifestyle Products",
                "short_description": (
                    "Fashion, clothing, men's and women's apparel, kids wear, accessories, footwear, "
                    "and everyday lifestyle products."
                ),
                "full_description": (
                    "Praveen Lifestyles focuses on fashion, clothing, footwear, accessories, personal care, "
                    "and curated lifestyle products designed for everyday comfort and style."
                ),
                "focus_areas": [
                    "Fashion",
                    "Clothing",
                    "Men's & Women's Fashion",
                    "Kids Wear",
                    "Lifestyle Products",
                    "Accessories",
                    "Footwear",
                ],
                "services_offered": ["Apparel Retail", "Accessories & Footwear", "Lifestyle Collections"],
                "facebook_url": "https://www.facebook.com/profile.php?id=61572153236503",
                "instagram_url": "https://www.instagram.com/praveen_lifestyles/",
                "display_order": 2,
            },
            {
                "division": divisions["e-commerce"],
                "slug": "praveen-electro-world",
                "name": "Praveen Electro World",
                "subtitle": "Electronics Retail, Wholesale & Solar Solutions",
                "short_description": (
                    "Electronics retail and wholesale, home appliances, mobiles, smart devices, audio "
                    "systems, security & surveillance, networking, and solar solutions."
                ),
                "full_description": (
                    "Praveen Electro World supplies electronics across retail and wholesale channels, "
                    "covering home and pro audio systems, tools & components, power & solar solutions, "
                    "security & surveillance, networking, and service centre support."
                ),
                "focus_areas": [
                    "Electronics Retail & Wholesale",
                    "Home Appliances",
                    "Mobiles & Smart Devices",
                    "Home & Pro Audio Systems",
                    "Security & Surveillance Systems",
                    "Networking",
                    "Power & Solar Solutions",
                ],
                "services_offered": [
                    "Retail & Wholesale Sales",
                    "Installation",
                    "Warranty Support & AMC",
                    "Customer Service Centre",
                ],
                "facebook_url": "https://www.facebook.com/praveenelectroworldofc",
                "instagram_url": "https://www.instagram.com/praveen_electro_world/",
                "display_order": 3,
            },
            {
                "division": divisions["e-commerce"],
                "slug": "praveen-global-enterprises",
                "name": "Praveen Global Enterprises",
                "subtitle": "Construction Materials, Electricals & Industrial Hardware",
                "short_description": (
                    "Premium construction materials, electrical products, plumbing, building materials, "
                    "and hardware solutions for residential, commercial, and industrial projects."
                ),
                "full_description": (
                    "Praveen Global Enterprises supplies durable construction materials, electrical "
                    "materials, plumbing, hardware, and industrial products tailored for residential, "
                    "commercial, and industrial projects."
                ),
                "focus_areas": [
                    "Construction Materials",
                    "Electrical Products",
                    "Hardware Solutions",
                    "Building Materials",
                    "Plumbing",
                    "Industrial Products",
                ],
                "services_offered": [
                    "Residential Project Supplies",
                    "Commercial Project Supplies",
                    "Industrial Material Supply",
                ],
                "facebook_url": "https://www.facebook.com/profile.php?id=61572156371095",
                "instagram_url": "https://www.instagram.com/praveen_global_enterprises/",
                "display_order": 4,
            },
            {
                "division": divisions["e-commerce"],
                "slug": "praveen-spiritual-stores",
                "name": "Praveen Spiritual Stores",
                "subtitle": "Spiritual Products, Religious Books & Pooja Materials",
                "short_description": (
                    "Authentic spiritual products, religious books, temple essentials, and daily pooja materials."
                ),
                "full_description": (
                    "Praveen Spiritual Stores serves households and temples with spiritual products, "
                    "religious books, temple essentials, and traditional pooja materials."
                ),
                "focus_areas": [
                    "Spiritual Products",
                    "Religious Books",
                    "Temple Essentials",
                    "Pooja Materials",
                ],
                "services_offered": ["Spiritual Retail", "Temple & Pooja Supply"],
                "facebook_url": "https://www.facebook.com/spiritualinformationofc/",
                "instagram_url": "https://www.instagram.com/praveenspiritualstores/",
                "display_order": 5,
            },
            {
                "division": divisions["e-commerce"],
                "slug": "namma-mannu",
                "name": "Namma Mannu",
                "subtitle": "Organic Foods, Agriculture & Natural Living",
                "short_description": (
                    "Organic foods, agricultural products, traditional foods, and natural living essentials."
                ),
                "full_description": (
                    "Namma Mannu promotes natural living by connecting customers with organic foods, "
                    "agricultural products, and traditional food offerings."
                ),
                "focus_areas": [
                    "Organic Foods",
                    "Agricultural Products",
                    "Traditional Foods",
                    "Natural Living",
                ],
                "services_offered": ["Agricultural Product Sales", "Organic & Traditional Food Retail"],
                "facebook_url": "https://www.facebook.com/profile.php?id=61587872822545",
                "instagram_url": "https://www.instagram.com/namma.mannu/",
                "display_order": 6,
            },
            # Division 3: Service Division
            {
                "division": divisions["service"],
                "slug": "praveen-electronics",
                "name": "Praveen Electronics",
                "subtitle": "Electronics Repair & Technical Service Centre",
                "short_description": (
                    "Electronics repair, mobile service, laptop repair, TV repair, technical support, "
                    "and home appliance service."
                ),
                "full_description": (
                    "Praveen Electronics provides reliable diagnostics, repair, and ongoing technical "
                    "support for mobiles, laptops, televisions, and home appliances."
                ),
                "focus_areas": [
                    "Electronics Repair",
                    "Mobile Service",
                    "Laptop Repair",
                    "TV Repair",
                    "Home Appliance Service",
                ],
                "services_offered": [
                    "Electronics Repair",
                    "Mobile Service",
                    "Laptop Repair",
                    "TV Repair",
                    "Technical Support",
                    "Home Appliance Service",
                ],
                "facebook_url": "https://www.facebook.com/praveenelectronicsnkl",
                "instagram_url": "https://www.instagram.com/praveen.electronics/",
                "display_order": 1,
            },
            {
                "division": divisions["service"],
                "slug": "praveen-events",
                "name": "Praveen Events",
                "subtitle": "Praveen DJ Events — Audio, Stage Sound, Lighting & Event Management",
                "short_description": (
                    "Professional audio, DJ services, stage sound systems, lighting solutions, weddings, "
                    "college & corporate events, and festival shows."
                ),
                "full_description": (
                    "Operating as Praveen Events / Praveen DJ Events, we deliver high-quality audio, "
                    "intelligent stage lighting, experienced technicians, and reliable event support "
                    "for family celebrations, corporate functions, college events, and mega concerts."
                ),
                "focus_areas": [
                    "Wedding & Reception DJ",
                    "Corporate Event DJ",
                    "Stage Sound Systems",
                    "Intelligent Lighting Solutions",
                    "College & Festival Shows",
                ],
                "services_offered": [
                    "Wedding DJ",
                    "Reception DJ",
                    "Engagement & Birthday DJ",
                    "Corporate Event DJ",
                    "College & School DJ Nights",
                    "Festival DJ Shows",
                    "Stage Sound & Lighting",
                ],
                "facebook_url": "https://www.facebook.com/praveendjevents",
                "instagram_url": "https://www.instagram.com/praveen_dj_events/",
                "support_phones": ["+91 9344998848"],
                "display_order": 2,
            },
            {
                "division": divisions["service"],
                "slug": "praveen-studios-entertainment",
                "name": "Praveen Studios Entertainment",
                "subtitle": "Capturing Moments. Creating Stories. Building Brands.",
                "short_description": (
                    "Full-service photography, cinematic videography, studio production, drone services, "
                    "creative media, and commercial brand shoots."
                ),
                "full_description": (
                    "Praveen Studios Entertainment transforms ideas into visual experiences through "
                    "event photography, commercial photography, portrait shoots, cinematic videography, "
                    "social media content, drone coverage, and commercial advertising production."
                ),
                "focus_areas": [
                    "Event & Commercial Photography",
                    "Cinematic Videography",
                    "Studio Production",
                    "Drone Services",
                    "Creative Media & Advertising",
                ],
                "services_offered": [
                    "Event Photography",
                    "Commercial Photography",
                    "Portrait Photography",
                    "Event Videography",
                    "Commercial Video Production",
                    "Social Media Content",
                    "Drone Coverage",
                ],
                "facebook_url": "https://www.facebook.com/profile.php?id=61585214127628",
                "instagram_url": "https://www.instagram.com/praveenstudiosentertainment/",
                "display_order": 3,
            },
            # Division 4: Trust Division
            {
                "division": divisions["trust"],
                "slug": "praveen-welfare-trust",
                "name": "Praveen Welfare Trust",
                "subtitle": "Community Welfare, Healthcare, Food Support & Relief",
                "short_description": (
                    "Non-profit organization dedicated to improving the lives of underprivileged individuals "
                    "and communities through healthcare, food support, child welfare, rural development, "
                    "and disaster relief."
                ),
                "full_description": (
                    "Praveen Welfare Trust works to create equal opportunities and build stronger "
                    "communities through compassionate social welfare, livelihood support, and emergency "
                    "assistance programs."
                ),
                "focus_areas": [
                    "Healthcare Services",
                    "Food Support",
                    "Child Welfare",
                    "Rural Development",
                    "Disaster Relief",
                    "Community Welfare Programs",
                ],
                "services_offered": [
                    "Community Welfare",
                    "Social Development",
                    "Charity Initiatives",
                    "Healthcare & Food Support",
                    "Emergency & Disaster Relief",
                ],
                "facebook_url": "https://www.facebook.com/profile.php?id=61573253040430",
                "instagram_url": "https://www.instagram.com/praveenwelfaretrust/",
                "display_order": 1,
            },
            {
                "division": divisions["trust"],
                "slug": "praveen-educational-trust",
                "name": "Praveen Educational Trust",
                "subtitle": "Empowering Minds. Transforming Futures. Building a Better Society.",
                "short_description": (
                    "Non-profit trust focused on education, student support, scholarships, skill "
                    "development, career guidance, women empowerment, and youth empowerment."
                ),
                "full_description": (
                    "Praveen Educational Trust expands access to education, career guidance, skill "
                    "development, rural education support, and youth & women empowerment initiatives."
                ),
                "focus_areas": [
                    "Education",
                    "Skill Development",
                    "Career Guidance & Training",
                    "Youth Empowerment",
                    "Women Empowerment",
                    "Rural Education Development",
                ],
                "services_offered": [
                    "Educational Support & Scholarships",
                    "Skill Development Programs",
                    "Career Guidance",
                    "Youth & Women Empowerment",
                    "Rural Education Development",
                ],
                "facebook_url": "https://www.facebook.com/profile.php?id=61570743060074",
                "instagram_url": "https://www.instagram.com/praveeneducational_trust/",
                "display_order": 2,
            },
            # Division 5: Travels & Transport
            {
                "division": divisions["travels-transport"],
                "slug": "praveen-transports",
                "name": "Praveen Transports",
                "subtitle": "Travels, Transport, Logistics & Courier Services",
                "short_description": (
                    "Trusted logistics, parcel delivery, courier support, passenger transportation, "
                    "and vehicle rental services across India."
                ),
                "full_description": (
                    "Praveen Transports provides safe, reliable, and timely parcel delivery, freight, "
                    "vehicle rentals, and local/long-distance transportation for individuals, families, "
                    "businesses, and institutions."
                ),
                "focus_areas": [
                    "Parcel Delivery",
                    "Logistics",
                    "Transportation Services",
                    "Vehicle Rentals",
                    "Courier Support",
                    "Shipment Management",
                ],
                "services_offered": [
                    "Doorstep Pickup & Delivery",
                    "Business Shipping Solutions",
                    "Commercial Consignments",
                    "Local & Long-Distance Travel",
                    "Vehicle Rental Services",
                ],
                "planned_digital_capabilities": [
                    "Shipment Booking",
                    "Pickup Requests",
                    "Parcel Tracking",
                    "Delivery Status",
                    "Customer Notifications",
                    "Delivery Management",
                    "Route Management",
                    "Transport Administration",
                ],
                "website_url": "https://www.praveentransports.in",
                "facebook_url": "https://www.facebook.com/profile.php?id=61587816761791",
                "instagram_url": "https://www.instagram.com/praveentransportsnkl/",
                "display_order": 1,
            },
        ]
        result: dict[str, Business] = {}
        for item in items:
            obj, _ = Business.objects.update_or_create(
                slug=item["slug"],
                defaults={**item, "is_published": True},
            )
            result[obj.slug] = obj
        return result

    def _seed_services(self) -> dict[str, Service]:
        services_data = [
            {
                "slug": "digital-marketing",
                "name": "Digital Marketing",
                "tagline": "Get Seen. Get Customers. Grow Digitally.",
                "short_description": (
                    "We help businesses improve online visibility, attract the right audience, generate "
                    "leads, increase conversions, and measure digital performance."
                ),
                "overview": (
                    "Structured digital marketing spanning strategy, SEO, social media, Google & Meta Ads, "
                    "content marketing, e-commerce marketing, marketing automation, and analytics."
                ),
                "cta_label": "Grow Your Business Online",
                "icon_name": "Megaphone",
                "sub_services": [
                    {
                        "title": "Digital Marketing Strategy",
                        "items": [
                            "Business analysis",
                            "Competitor research",
                            "Target audience research",
                            "Customer persona",
                            "Market research",
                            "Brand positioning",
                            "Digital presence audit",
                            "Marketing funnel & customer journey mapping",
                            "Lead-generation & conversion strategy",
                            "Monthly marketing & budget planning",
                        ],
                    },
                    {
                        "title": "Search Engine Optimization — SEO",
                        "items": [
                            "On-Page SEO (keyword mapping, titles, schema, landing pages)",
                            "Technical SEO (crawlability, indexing, Core Web Vitals, sitemap, HTTPS)",
                            "Off-Page SEO (backlink strategy, citations, digital PR, authority)",
                            "Local SEO (Google Business Profile, map visibility, NAP consistency)",
                        ],
                    },
                    {
                        "title": "Social Media Marketing & Paid Advertising",
                        "items": [
                            "Instagram, Facebook, LinkedIn, YouTube, X, Pinterest, GBP",
                            "Reels, stories, carousels, content calendars, festival campaigns",
                            "Google Search & Display Ads, YouTube Ads, Meta & Instagram Ads",
                            "Remarketing, A/B testing, conversion tracking",
                        ],
                    },
                    {
                        "title": "Content, E-Commerce & Analytics",
                        "items": [
                            "Website, blog, SEO articles, product copy, video scripts",
                            "Product SEO, Google Merchant optimization, abandoned-cart campaigns",
                            "Google Analytics, Search Console, ROI & lead tracking dashboards",
                            "Marketing automation & conversion rate optimization",
                        ],
                    },
                ],
                "display_order": 1,
            },
            {
                "slug": "website-development",
                "name": "Website Development",
                "tagline": "Websites & Digital Platforms Built Around Your Business.",
                "short_description": (
                    "We create responsive, scalable, and business-focused digital platforms designed "
                    "around your customers and operational requirements."
                ),
                "overview": (
                    "From corporate websites and business portals to multi-vendor marketplaces, custom "
                    "CRM/ERP web applications, and cloud enterprise platforms."
                ),
                "cta_label": "Start Your Website Project",
                "icon_name": "Globe",
                "sub_services": [
                    {
                        "title": "Corporate & Business Websites",
                        "items": [
                            "Corporate Websites (companies, startups, institutions, trusts)",
                            "Business Websites (retail, restaurants, agencies, services, transport)",
                            "CMS & Blog management",
                            "WhatsApp, Google Maps, Lead & Appointment forms",
                        ],
                    },
                    {
                        "title": "E-Commerce & Marketplace Platforms",
                        "items": [
                            "Product catalogue, variations, categories, search & filters",
                            "Shopping cart, wishlist, checkout, online payments, coupons",
                            "Order management, invoice generation, shipping & delivery tracking",
                            "Multi-vendor seller registration, dashboard, verification & payouts",
                        ],
                    },
                    {
                        "title": "Custom Web Applications & Enterprise Platforms",
                        "items": [
                            "CRM, ERP, HR, Inventory, Billing & Booking systems",
                            "Transport management & courier tracking systems",
                            "Customer, Seller & Employee portals",
                            "Role-based access, API integrations, cloud & automated workflows",
                        ],
                    },
                ],
                "display_order": 2,
            },
            {
                "slug": "app-development",
                "name": "App Development",
                "tagline": "Turn Your Business Into A Mobile Experience.",
                "short_description": (
                    "We develop mobile applications for customers, businesses, sellers, employees, "
                    "delivery teams, and enterprise operations."
                ),
                "overview": (
                    "Native Android, iOS, and cross-platform Flutter/React Native applications backed by "
                    "secure APIs, admin dashboards, payment gateways, and real-time notifications."
                ),
                "cta_label": "Build Your App",
                "icon_name": "Smartphone",
                "sub_services": [
                    {
                        "title": "Android, iOS & Cross-Platform Apps",
                        "items": [
                            "Android & iOS (iPhone/iPad) customer and business apps",
                            "Cross-Platform (Flutter / React Native) unified codebase",
                            "OTP authentication, profiles, search, payments, notifications, chat",
                        ],
                    },
                    {
                        "title": "E-Commerce & Business / Enterprise Apps",
                        "items": [
                            "E-Commerce customer apps & seller modules",
                            "Employee management, sales CRM, inventory, attendance & field staff",
                            "Internal operations & enterprise admin dashboards",
                        ],
                    },
                    {
                        "title": "Delivery & Tracking App Suites",
                        "items": [
                            "Customer App (create shipment, pickup request, track parcel, status)",
                            "Delivery Staff App (assigned deliveries, GPS, delivery proof, OTP)",
                            "Admin System (shipment, staff, route, payment & report management)",
                        ],
                    },
                ],
                "display_order": 3,
            },
            {
                "slug": "graphic-design",
                "name": "Graphic Design",
                "tagline": "Visual Brand Identity & High-Impact Marketing Creatives.",
                "short_description": (
                    "Professional brand visual identities, social media creatives, ad creatives, "
                    "corporate presentations, and campaign materials."
                ),
                "overview": (
                    "Consistent brand communication covering logos, brand guidelines, print & digital "
                    "marketing collateral, banners, festival creatives, and social media design retainers."
                ),
                "cta_label": "Get A Design",
                "icon_name": "Palette",
                "sub_services": [
                    {
                        "title": "Brand Identity Design",
                        "items": [
                            "Logo design & variations",
                            "Brand colors, typography & brand guidelines",
                            "Business cards, letterhead, envelope, company profile",
                            "Brand positioning, messaging, tagline & visual consistency",
                        ],
                    },
                    {
                        "title": "Graphic & Campaign Design",
                        "items": [
                            "Social media posts, Instagram/Facebook/LinkedIn creatives, YouTube thumbnails",
                            "Posters, flyers, brochures, catalogues, hoardings & banners",
                            "Product advertisements, festival creatives & corporate presentations",
                        ],
                    },
                ],
                "display_order": 4,
            },
            {
                "slug": "ui-ux-design",
                "name": "UI/UX Design",
                "tagline": "Design That Makes Your Brand Easier To Understand And Use.",
                "short_description": (
                    "User research, personas, journeys, information architecture, wireframes, interactive "
                    "prototypes, UI design systems, and usability testing."
                ),
                "overview": (
                    "UX Goal: Easy to understand → Easy to use → Easy to complete → Easy to convert. "
                    "Unified design systems across websites, mobile apps, and admin dashboards."
                ),
                "cta_label": "Get A Design",
                "icon_name": "Layers",
                "sub_services": [
                    {
                        "title": "UX Research & Architecture",
                        "items": [
                            "User research, personas & customer journeys",
                            "Information architecture & user flows",
                            "Wireframes, interactive prototypes & usability testing",
                        ],
                    },
                    {
                        "title": "Website, App & Dashboard UI",
                        "items": [
                            "Website UI/UX (homepage, landing, product, service, checkout, dashboard)",
                            "App UI/UX (onboarding, login, search, cart, checkout, profile)",
                            "Design Systems (tokens, typography, color, spacing & component libraries)",
                        ],
                    },
                ],
                "display_order": 5,
            },
        ]
        result: dict[str, Service] = {}
        for item in services_data:
            obj, _ = Service.objects.update_or_create(
                slug=item["slug"],
                defaults={**item, "is_published": True},
            )
            result[obj.slug] = obj
        return result

    def _seed_packages(self, services: dict[str, Service], businesses: dict[str, Business]) -> None:
        categories = [
            {
                "slug": "digital-marketing-packages",
                "name": "Digital Marketing Packages",
                "group_type": "corporate_function",
                "service": services["digital-marketing"],
                "description": "Organic + Paid Digital Marketing retainers with transparent scope.",
                "pricing_notes": [
                    "Advertising Spend: Separate From Service Fee.",
                    "GST: Extra, Where Applicable.",
                    "Professional Photography/Video: Separate Quotation.",
                    "Influencer Marketing: Separate Campaign Quotation.",
                    "Website/Landing Page Development: Separate.",
                    "Premium Tools/Software: Charged Separately Where Applicable.",
                    "One-Time Setup: ₹10,000–₹50,000 Depending On Complexity.",
                    "Minimum Engagement: 3 Months for SEO/Organic Campaigns.",
                    "Corporate/Enterprise: Custom Quotation After Digital Audit.",
                ],
                "display_order": 1,
                "packages": [
                    {
                        "slug": "dm-starter",
                        "name": "Starter",
                        "price_display": "₹24,999/Month",
                        "billing_cycle": "monthly",
                        "subtitle": "Organic + Paid Promotion",
                        "target_audience": "Growing businesses starting structured digital promotion",
                        "is_recommended": False,
                        "condition_note": "Recommended Ad Spend: Based On Your Campaign Performance Reports And Creative Needs.",
                        "features": [
                            "Social Media Management",
                            "Facebook + Instagram",
                            "12 Static Posts",
                            "4 Reels",
                            "Caption & Hashtag Research",
                            "Basic Content Calendar",
                            "Google Business Profile",
                            "Basic SEO Recommendations",
                            "Monthly Performance Report",
                            "Meta Ads Management (Facebook Ads + Instagram Ads)",
                            "2 Campaigns",
                            "Audience Targeting & Basic Creative Direction",
                            "Campaign Monitoring & Monthly Report",
                        ],
                    },
                    {
                        "slug": "dm-growth",
                        "name": "Growth",
                        "price_display": "₹49,999/Month",
                        "billing_cycle": "monthly",
                        "subtitle": "Organic + Paid Promotion",
                        "target_audience": "Businesses scaling SEO and multi-channel paid acquisition",
                        "is_recommended": False,
                        "condition_note": "Recommended Ad Spend: Based On Your Campaign Performance Reports And Creative Needs.",
                        "features": [
                            "Everything in Starter, Plus:",
                            "16–20 Social Posts",
                            "6–8 Reels",
                            "Content Strategy",
                            "Keyword Research",
                            "On-Page SEO",
                            "Google Business Profile Optimization",
                            "Competitor Analysis",
                            "Blog/Article Content",
                            "Monthly SEO Report",
                            "Meta Ads + Google Ads (Up To 5 Campaigns)",
                            "Audience Research & Retargeting",
                            "Conversion Tracking",
                            "Ad Copywriting & Creative Optimization",
                            "Weekly Monitoring",
                        ],
                    },
                    {
                        "slug": "dm-professional",
                        "name": "Professional",
                        "price_display": "₹79,999/Month",
                        "billing_cycle": "monthly",
                        "subtitle": "Organic + Paid Promotion",
                        "target_audience": "Established brands needing multi-platform ads and advanced SEO",
                        "is_recommended": False,
                        "condition_note": "Recommended Ad Spend: Based On Your Campaign Performance Reports And Creative Needs.",
                        "features": [
                            "20–24 Posts",
                            "8–10 Reels",
                            "Advanced SEO & Local SEO",
                            "2–4 SEO Articles/Blogs",
                            "Social Media Strategy",
                            "YouTube SEO",
                            "Competitor Monitoring & Content Optimization",
                            "Analytics & Search Console",
                            "Monthly Strategy Review",
                            "Meta Ads, Google Search Ads, Google Display Ads & YouTube Ads",
                            "6–10 Campaigns",
                            "Advanced Audience Targeting & Retargeting",
                            "Landing Page Recommendations & A/B Testing",
                            "Conversion Tracking & Lead Generation",
                            "Weekly Performance Reports",
                        ],
                    },
                    {
                        "slug": "dm-corporate",
                        "name": "Corporate",
                        "price_display": "₹89,999/Month",
                        "billing_cycle": "monthly",
                        "subtitle": "Organic + Paid Digital Marketing",
                        "target_audience": "Designed For Established Businesses, Corporate Companies, And Growing Multi-Brand Businesses.",
                        "is_recommended": False,
                        "condition_note": "Ad Spend: Additional, Based On Campaign Requirements.",
                        "features": [
                            "Complete Digital Marketing Strategy",
                            "24–30 Social Media Posts",
                            "10–12 Reels",
                            "Advanced SEO & Technical SEO",
                            "Local and National SEO",
                            "4–6 SEO Blogs / Content Pieces",
                            "Social Media Management (incl. LinkedIn & YouTube Marketing)",
                            "Content Marketing & Brand Positioning",
                            "Lead-Oriented Content Strategy & Competitor Intelligence",
                            "Meta Ads Management, Google Ads Management & YouTube Ads",
                            "Advanced Retargeting & Audience Segmentation",
                            "Multiple Marketing Funnels & Lead Generation Campaigns",
                            "Creative Testing, CRO & Marketing Funnel Optimization",
                            "Reputation Management",
                            "Analytics & Conversion Tracking + Advanced Monthly Reporting",
                            "Weekly Strategy Review & Dedicated Account Manager",
                        ],
                    },
                    {
                        "slug": "dm-enterprise",
                        "name": "Enterprise",
                        "price_display": "₹125,000+/Month",
                        "billing_cycle": "monthly",
                        "subtitle": "Enterprise Digital Growth & Performance Marketing",
                        "target_audience": "Designed For Large Organizations, Multi-Brand Groups, And Multi-Location Businesses.",
                        "is_recommended": False,
                        "condition_note": "Ad Spend: Additional and Customized According to Business Scale.",
                        "features": [
                            "Enterprise Digital Marketing Strategy",
                            "Multi-Brand & Multi-Location SEO Management",
                            "Advanced Technical SEO",
                            "Complete Social Media Management (incl. LinkedIn & YouTube)",
                            "Enterprise Content Marketing & Content Distribution",
                            "Brand Authority Building & Digital PR Strategy",
                            "Competitor & Market Intelligence",
                            "Google, Meta, YouTube & LinkedIn Ads",
                            "Advanced Lead Generation & Multi-Channel Retargeting",
                            "Advanced Audience Segmentation & Multiple Marketing Funnels",
                            "Conversion Rate Optimization & Marketing Automation Strategy",
                            "CRM & Conversion Tracking + Advanced Analytics & Attribution",
                            "Reputation Management & Executive-Level Reporting",
                            "Dedicated Marketing Team, Account Management & Strategic Growth Reviews",
                        ],
                    },
                ],
            },
            {
                "slug": "web-development-packages",
                "name": "Web Development Packages",
                "group_type": "corporate_function",
                "service": services["website-development"],
                "description": "Responsive websites, CMS platforms, e-commerce systems, and custom web applications.",
                "pricing_notes": [
                    "Requirement-based scope governed by approved quotation. Domain, hosting, SSL, and third-party APIs may be charged separately."
                ],
                "display_order": 2,
                "packages": [
                    {
                        "slug": "web-launch",
                        "name": "Launch Website",
                        "price_display": "₹24,999",
                        "billing_cycle": "one_time",
                        "is_recommended": False,
                        "features": [
                            "Up to 5 pages",
                            "Responsive design",
                            "Mobile friendly",
                            "Contact form",
                            "WhatsApp integration",
                            "Basic SEO",
                            "Google Maps",
                            "Social media integration",
                            "Basic security",
                            "Deployment",
                        ],
                    },
                    {
                        "slug": "web-business",
                        "name": "Business Website",
                        "price_display": "₹49,999",
                        "billing_cycle": "one_time",
                        "is_recommended": True,
                        "features": [
                            "Up to 10 pages",
                            "Custom UI",
                            "Responsive design",
                            "CMS",
                            "Blog",
                            "Advanced SEO setup",
                            "WhatsApp",
                            "Contact forms",
                            "Google Analytics",
                            "Search Console",
                            "Speed optimization",
                            "2 revision rounds",
                        ],
                    },
                    {
                        "slug": "web-professional",
                        "name": "Professional Website",
                        "price_display": "₹89,999",
                        "billing_cycle": "one_time",
                        "is_recommended": False,
                        "features": [
                            "Up to 20 pages",
                            "Premium UI/UX",
                            "Custom animations",
                            "CMS",
                            "Blog",
                            "Advanced SEO",
                            "Lead management",
                            "Analytics",
                            "Advanced forms",
                            "API integration",
                            "Performance optimization",
                            "3 revision rounds",
                        ],
                    },
                    {
                        "slug": "web-ecommerce",
                        "name": "E-Commerce",
                        "price_display": "₹1,49,999+",
                        "billing_cycle": "one_time",
                        "is_recommended": False,
                        "features": [
                            "Product catalogue",
                            "Product search/filter",
                            "Customer accounts",
                            "Cart",
                            "Checkout",
                            "Payment gateway",
                            "Order management",
                            "Coupon system",
                            "Admin dashboard",
                            "Shipping integration",
                            "Notifications",
                            "Analytics",
                        ],
                    },
                    {
                        "slug": "web-enterprise",
                        "name": "Enterprise / Custom Web Platform",
                        "price_display": "₹2,99,999+",
                        "billing_cycle": "one_time",
                        "is_recommended": False,
                        "features": [
                            "Custom architecture",
                            "Multi-user system",
                            "Admin dashboard",
                            "API development",
                            "Database",
                            "Advanced authentication",
                            "Payment systems",
                            "Third-party integrations",
                            "Advanced analytics",
                            "Cloud deployment",
                        ],
                    },
                ],
            },
            {
                "slug": "app-development-packages",
                "name": "App Development Packages",
                "group_type": "corporate_function",
                "service": services["app-development"],
                "description": "Android, iOS, cross-platform, e-commerce, and enterprise mobile applications.",
                "pricing_notes": [
                    "Apple/Google developer accounts, cloud servers, SMS/WhatsApp APIs, and third-party services are billed separately."
                ],
                "display_order": 3,
                "packages": [
                    {
                        "slug": "app-starter",
                        "name": "App Starter",
                        "price_display": "₹79,999",
                        "billing_cycle": "one_time",
                        "is_recommended": False,
                        "features": [
                            "Android app",
                            "Up to 8 screens",
                            "Basic UI",
                            "Login/signup",
                            "API integration",
                            "Push notifications",
                            "Basic backend",
                            "Testing",
                        ],
                    },
                    {
                        "slug": "app-business",
                        "name": "Business App",
                        "price_display": "₹1,49,999",
                        "billing_cycle": "one_time",
                        "is_recommended": True,
                        "features": [
                            "Android + iOS",
                            "Flutter/React Native",
                            "Up to 15 screens",
                            "Custom UI/UX",
                            "Login/signup",
                            "Backend",
                            "API",
                            "Push notifications",
                            "Payment gateway",
                            "Basic admin panel",
                        ],
                    },
                    {
                        "slug": "app-professional",
                        "name": "Professional App",
                        "price_display": "₹2,49,999",
                        "billing_cycle": "one_time",
                        "is_recommended": False,
                        "features": [
                            "Android + iOS",
                            "Up to 25 screens",
                            "Premium UI/UX",
                            "Advanced backend",
                            "Admin dashboard",
                            "Payment gateway",
                            "Notifications",
                            "Analytics",
                            "API integrations",
                            "User management",
                            "Advanced testing",
                        ],
                    },
                    {
                        "slug": "app-ecommerce",
                        "name": "E-Commerce App",
                        "price_display": "₹3,49,999+",
                        "billing_cycle": "one_time",
                        "is_recommended": False,
                        "features": [
                            "Customer app",
                            "Seller module",
                            "Admin panel",
                            "Product management",
                            "Cart",
                            "Checkout",
                            "Payments",
                            "Orders",
                            "Coupons",
                            "Delivery tracking",
                            "Notifications",
                            "Analytics",
                        ],
                    },
                    {
                        "slug": "app-enterprise",
                        "name": "Enterprise App",
                        "price_display": "₹5,99,999+",
                        "billing_cycle": "one_time",
                        "is_recommended": False,
                        "features": [
                            "Custom architecture",
                            "Multi-role system",
                            "Advanced backend",
                            "Admin control panel",
                            "API ecosystem",
                            "Payment integration",
                            "Analytics",
                            "Cloud infrastructure",
                            "Security",
                            "Scalable architecture",
                        ],
                    },
                ],
            },
            {
                "slug": "graphic-design-packages",
                "name": "Graphic Design Packages",
                "group_type": "corporate_function",
                "service": services["graphic-design"],
                "description": "Monthly creative retainers for social media, campaigns, banners, and corporate brand materials.",
                "pricing_notes": ["Monthly graphic design services follow the agreed monthly billing cycle."],
                "display_order": 4,
                "packages": [
                    {
                        "slug": "design-starter",
                        "name": "Design Starter",
                        "price_display": "₹4,999/month",
                        "billing_cycle": "monthly",
                        "is_recommended": False,
                        "features": [
                            "8 social media creatives",
                            "Basic banners",
                            "2 story designs",
                            "Basic captions",
                            "1 revision per design",
                        ],
                    },
                    {
                        "slug": "design-growth",
                        "name": "Design Growth",
                        "price_display": "₹9,999/month",
                        "billing_cycle": "monthly",
                        "is_recommended": True,
                        "features": [
                            "15 social media creatives",
                            "4 story designs",
                            "4 promotional banners",
                            "2 reels covers",
                            "Campaign creatives",
                            "2 revisions",
                        ],
                    },
                    {
                        "slug": "design-professional",
                        "name": "Design Professional",
                        "price_display": "₹19,999/month",
                        "billing_cycle": "monthly",
                        "is_recommended": False,
                        "features": [
                            "25 creatives",
                            "8 stories",
                            "6 promotional banners",
                            "4 reel covers",
                            "Advertisement creatives",
                            "Campaign design",
                            "Brand consistency",
                            "Priority delivery",
                        ],
                    },
                    {
                        "slug": "design-corporate",
                        "name": "Corporate Design",
                        "price_display": "₹39,999+/month",
                        "billing_cycle": "monthly",
                        "is_recommended": False,
                        "features": [
                            "Complete creative management",
                            "Social media designs",
                            "Advertising creatives",
                            "Corporate presentations",
                            "Marketing materials",
                            "Campaign creatives",
                            "Event creatives",
                            "Brand communication design",
                        ],
                    },
                ],
            },
            {
                "slug": "ui-ux-design-packages",
                "name": "UI/UX Design Packages",
                "group_type": "corporate_function",
                "service": services["ui-ux-design"],
                "description": "Structured UX research, wireframing, high-fidelity UI, prototypes, and design systems.",
                "pricing_notes": ["Screen counts and multi-role workflows determine final scope."],
                "display_order": 5,
                "packages": [
                    {
                        "slug": "ui-starter",
                        "name": "UI Starter",
                        "price_display": "₹19,999",
                        "billing_cycle": "one_time",
                        "is_recommended": False,
                        "features": [
                            "Up to 5 screens",
                            "Wireframes",
                            "UI design",
                            "Mobile responsive concept",
                            "Prototype",
                        ],
                    },
                    {
                        "slug": "ui-business",
                        "name": "UI Business",
                        "price_display": "₹39,999",
                        "billing_cycle": "one_time",
                        "is_recommended": True,
                        "features": [
                            "Up to 12 screens",
                            "UX research",
                            "User flow",
                            "Wireframes",
                            "High-fidelity UI",
                            "Prototype",
                            "Design system",
                        ],
                    },
                    {
                        "slug": "ui-professional",
                        "name": "UI Professional",
                        "price_display": "₹79,999",
                        "billing_cycle": "one_time",
                        "is_recommended": False,
                        "features": [
                            "Up to 25 screens",
                            "UX research",
                            "User journey",
                            "Wireframes",
                            "High-fidelity UI",
                            "Interactive prototype",
                            "Design system",
                            "Developer handoff",
                        ],
                    },
                    {
                        "slug": "ui-enterprise",
                        "name": "Enterprise UI/UX",
                        "price_display": "₹1,49,999+",
                        "billing_cycle": "one_time",
                        "is_recommended": False,
                        "features": [
                            "40+ screens",
                            "Complete UX architecture",
                            "Multiple user roles",
                            "Design system",
                            "Dashboard design",
                            "Mobile + web",
                            "Interactive prototype",
                            "Developer specifications",
                        ],
                    },
                ],
            },
            {
                "slug": "launch-project-combos",
                "name": "Launch & Build Combo Packages",
                "group_type": "combo_project",
                "description": "End-to-end bundled launch and digital transformation packages (PDF Pages 19–22).",
                "pricing_notes": ["Third-party costs (domains, hosting, ad spend, APIs) are separate."],
                "display_order": 6,
                "packages": [
                    {
                        "slug": "combo-launch-49999",
                        "name": "Launch Combo Package",
                        "price_display": "₹49,999",
                        "billing_cycle": "one_time",
                        "subtitle": "Start Your Digital Presence",
                        "target_audience": "Best For: Individuals, Freelancers, and Micro Businesses.",
                        "is_recommended": False,
                        "features": [
                            "Basic Digital Marketing Strategy",
                            "3–5 Page Website",
                            "Basic UI Design",
                            "Logo / Brand Starter Design",
                            "5 Social Media Creatives",
                            "Basic SEO Setup",
                            "Google Business Profile Setup",
                            "WhatsApp Integration",
                            "Analytics Setup",
                        ],
                    },
                    {
                        "slug": "combo-starter-99999",
                        "name": "STARTER COMBO",
                        "price_display": "₹99,999",
                        "billing_cycle": "one_time",
                        "subtitle": "Build your business digitally",
                        "target_audience": "Best for: Startups and new businesses.",
                        "is_recommended": False,
                        "features": [
                            "Professional Business Website",
                            "UI/UX Design",
                            "Basic Business App",
                            "Logo & Brand Identity",
                            "10 Social Media Creatives",
                            "Social Media Setup",
                            "Basic SEO",
                            "Google Business Profile",
                            "Meta Ads Setup",
                            "Google Analytics",
                            "WhatsApp Integration",
                            "Lead Form Integration",
                        ],
                    },
                    {
                        "slug": "combo-03-business",
                        "name": "03—BUSINESS COMBO",
                        "price_display": "₹199,999",
                        "billing_cycle": "one_time",
                        "subtitle": "Build and grow your digital business.",
                        "target_audience": "Best for: Growing businesses.",
                        "is_recommended": False,
                        "features": [
                            "Professional Website",
                            "Business Mobile App",
                            "Complete UI/UX Design",
                            "Brand Identity",
                            "Graphic Design Support",
                            "Social Media Marketing",
                            "SEO Optimization",
                            "Meta Ads",
                            "Google Ads Setup",
                            "Lead Generation",
                            "Landing Page",
                            "Analytics & Tracking",
                            "WhatsApp Business Integration",
                            "Basic CRM Integration",
                        ],
                    },
                    {
                        "slug": "combo-04-professional",
                        "name": "04—PROFESSIONAL COMBO",
                        "price_display": "₹3,49,999",
                        "billing_cycle": "one_time",
                        "subtitle": "Complete digital business solution",
                        "target_audience": "Best for: Established businesses and professional brands.",
                        "is_recommended": False,
                        "features": [
                            "Advanced Website",
                            "Android + iOS App",
                            "Complete UI/UX",
                            "Design System",
                            "Professional Branding",
                            "Monthly Graphic Design",
                            "Social Media Management",
                            "Advanced SEO",
                            "Meta Ads",
                            "Google Ads",
                            "Content Marketing",
                            "Lead Generation",
                            "Conversion Optimization",
                            "Landing Pages",
                            "CRM/API Integration",
                            "Advanced Analytics",
                        ],
                    },
                    {
                        "slug": "combo-05-corporate",
                        "name": "05—CORPORATE COMBO",
                        "price_display": "₹599,999",
                        "billing_cycle": "one_time",
                        "subtitle": "Corporate digital transformation",
                        "target_audience": "Best for: Corporate companies and multi-location businesses.",
                        "is_recommended": False,
                        "features": [
                            "Corporate Website",
                            "Custom Web Application",
                            "Android + iOS App",
                            "Enterprise UI/UX",
                            "Complete Design System",
                            "Corporate Branding",
                            "Advanced Graphic Design",
                            "Local + National SEO",
                            "Social Media Marketing",
                            "Meta + Google + YouTube Ads",
                            "Lead Generation Funnels",
                            "Retargeting",
                            "Marketing Automation",
                            "CRM Integration",
                            "Advanced Analytics",
                            "Conversion Optimization",
                            "Dedicated Project Management",
                        ],
                    },
                    {
                        "slug": "combo-06-enterprise",
                        "name": "06—ENTERPRISE COMBO",
                        "price_display": "₹999,999+",
                        "billing_cycle": "one_time",
                        "subtitle": "Complete digital ecosystem",
                        "target_audience": "Best for: Large organizations, business groups, and multi-brand enterprises.",
                        "is_recommended": False,
                        "features": [
                            "Enterprise Website / Platform",
                            "Custom Web Application",
                            "Android + iOS Applications",
                            "Enterprise UI/UX",
                            "Design System",
                            "Brand Architecture",
                            "Full Digital Marketing",
                            "Enterprise SEO",
                            "Paid Advertising",
                            "Content Marketing",
                            "Marketing Automation",
                            "CRM / ERP Integration",
                            "API Development",
                            "Advanced Business Dashboard",
                            "Multi-Brand Management",
                            "Multi-Location Management",
                            "Customer Management System",
                            "Advanced Analytics",
                            "Security & Performance Optimization",
                            "Dedicated Development Team",
                            "Dedicated Marketing Team",
                            "Dedicated Account Manager",
                        ],
                    },
                ],
            },
            {
                "slug": "growth-retainer-combos",
                "name": "Growth & Digitalization Combo Packages",
                "group_type": "combo_retainer",
                "description": "Integrated monthly retainers and digitalization bundles (PDF Pages 31–34).",
                "pricing_notes": ["Ad spend, hosting, domains, paid APIs, and third-party subscriptions are billed separately."],
                "display_order": 7,
                "packages": [
                    {
                        "slug": "digital-starter-combo",
                        "name": "Digital Starter Combo",
                        "price_display": "₹24,999/month",
                        "billing_cycle": "monthly",
                        "subtitle": "Digital Marketing + Graphic Design",
                        "target_audience": "Ideal for: Individuals & small businesses",
                        "is_recommended": False,
                        "features": [
                            "8 posts",
                            "2 reels",
                            "Basic SEO",
                            "Social media management",
                            "8 creative designs",
                            "Monthly report",
                        ],
                    },
                    {
                        "slug": "business-growth-combo",
                        "name": "Business Growth Combo",
                        "price_display": "₹59,999/month",
                        "billing_cycle": "monthly",
                        "subtitle": "Digital Marketing + Design + Website",
                        "target_audience": "Ideal for: Small & medium businesses",
                        "is_recommended": True,
                        "features": [
                            "Digital Marketing Growth",
                            "12 social posts",
                            "4 reels",
                            "SEO",
                            "Google Business Profile",
                            "Competitor analysis",
                            "Business website",
                            "15 marketing creatives",
                            "Analytics",
                            "Monthly report",
                        ],
                    },
                    {
                        "slug": "digital-business-pro",
                        "name": "Digital Business Pro",
                        "price_display": "₹99,999/month + one-time development",
                        "billing_cycle": "monthly",
                        "subtitle": "Marketing + Website + Design + UI/UX",
                        "is_recommended": False,
                        "features": [
                            "Professional Digital Marketing",
                            "Professional Website",
                            "Graphic Design",
                            "UI/UX",
                            "SEO",
                            "Google Ads management",
                            "Meta Ads management",
                            "Analytics",
                            "Lead generation",
                            "Monthly strategy",
                        ],
                    },
                    {
                        "slug": "startup-launch-combo",
                        "name": "STARTUP LAUNCH COMBO",
                        "price_display": "₹1,49,999 one-time",
                        "billing_cycle": "one_time",
                        "subtitle": "Everything required to launch a new brand",
                        "is_recommended": False,
                        "condition_note": "Optional: Digital marketing retainer from ₹19,999/month.",
                        "features": [
                            "Brand identity",
                            "Logo",
                            "UI/UX",
                            "Business website",
                            "Social media setup",
                            "15 launch creatives",
                            "Basic SEO",
                            "Google Business Profile setup",
                            "Analytics",
                            "Lead-generation setup",
                            "WhatsApp integration",
                        ],
                    },
                    {
                        "slug": "business-digitalization-combo",
                        "name": "BUSINESS DIGITALIZATION COMBO",
                        "price_display": "₹2,49,999+",
                        "billing_cycle": "one_time",
                        "subtitle": "For an existing offline business moving online.",
                        "is_recommended": False,
                        "features": [
                            "Professional website",
                            "UI/UX",
                            "Android + iOS starter app",
                            "Admin panel",
                            "Digital marketing setup",
                            "SEO",
                            "Social media setup",
                            "Analytics",
                            "WhatsApp integration",
                            "Payment integration",
                            "Basic CRM/lead management",
                        ],
                    },
                    {
                        "slug": "corporate-enterprise-combo",
                        "name": "CORPORATE ENTERPRISE COMBO",
                        "price_display": "₹4,99,999+",
                        "billing_cycle": "one_time",
                        "subtitle": "Complete Corporate Digital Ecosystem",
                        "is_recommended": False,
                        "condition_note": "Enterprise projects should be quoted after technical discovery.",
                        "features": [
                            "Brand: Corporate brand identity, Brand guidelines, Corporate creatives",
                            "Website: Corporate website, CMS, Blog, SEO architecture, Analytics",
                            "App: Android + iOS, User management, Notifications, API",
                            "UI/UX: Complete UX architecture, Design system, Web + mobile UI",
                            "Marketing: SEO setup, Social media strategy, Lead generation, Google/Meta Ads setup",
                            "Management: Admin dashboard, Analytics dashboard, Centralized management",
                        ],
                    },
                    {
                        "slug": "premium-corporate-digital-partner",
                        "name": "PREMIUM CORPORATE DIGITAL PARTNER",
                        "price_display": "₹1,00,000 – ₹2,50,000/month",
                        "billing_cycle": "monthly",
                        "subtitle": "For larger companies and multi-brand businesses.",
                        "is_recommended": False,
                        "condition_note": "Ad spend, hosting, domains, paid APIs and third-party subscriptions are billed separately.",
                        "features": [
                            "Digital Marketing",
                            "SEO",
                            "Social Media",
                            "Graphic Design",
                            "Reels",
                            "Website management",
                            "App maintenance",
                            "UI/UX support",
                            "Google Ads",
                            "Meta Ads",
                            "Lead generation",
                            "Analytics",
                            "Conversion optimization",
                            "Monthly strategy",
                            "Dedicated account manager",
                        ],
                    },
                ],
            },
            {
                "slug": "combined-enterprise-solutions",
                "name": "Combined Enterprise Digital Solutions",
                "group_type": "enterprise_solution",
                "description": (
                    "Integrated digital systems combining branding, web, mobile apps, CRM/admin panels, "
                    "and marketing — quoted on your specific requirements."
                ),
                "pricing_notes": [
                    "Final project pricing depends on specific requirements, features, integrations, and approved scope of work."
                ],
                "display_order": 8,
                "packages": [
                    {
                        "slug": "solution-business-launch",
                        "name": "Business Launch Package",
                        "price_display": "Custom Quotation",
                        "billing_cycle": "custom",
                        "target_audience": "Suitable for a new business.",
                        "is_recommended": False,
                        "features": ["Branding", "Website", "Digital Marketing"],
                    },
                    {
                        "slug": "solution-business-growth",
                        "name": "Business Growth Package",
                        "price_display": "Custom Quotation",
                        "billing_cycle": "custom",
                        "target_audience": "Suitable for an existing business wanting more customers.",
                        "is_recommended": False,
                        "features": ["Website", "SEO", "Social Media", "Google/Meta Ads", "Analytics"],
                    },
                    {
                        "slug": "solution-ecommerce",
                        "name": "E-commerce Package",
                        "price_display": "Custom Quotation",
                        "billing_cycle": "custom",
                        "target_audience": "Suitable for online sellers and retailers.",
                        "is_recommended": False,
                        "features": ["Branding", "E-commerce Website", "Mobile App", "Payment", "Marketing"],
                    },
                    {
                        "slug": "solution-digital-transformation",
                        "name": "Digital Transformation Package",
                        "price_display": "Custom Quotation",
                        "billing_cycle": "custom",
                        "target_audience": "Suitable for growing companies.",
                        "is_recommended": False,
                        "features": ["Website", "App", "Admin Panel", "CRM", "UI/UX", "Digital Marketing"],
                    },
                    {
                        "slug": "solution-enterprise-technology",
                        "name": "Enterprise Technology Package",
                        "price_display": "Custom Quotation",
                        "billing_cycle": "custom",
                        "target_audience": "Suitable for larger organizations and multi-business groups.",
                        "is_recommended": False,
                        "features": [
                            "UI/UX",
                            "Web Platform",
                            "Mobile Apps",
                            "Admin Panel",
                            "API",
                            "Cloud",
                            "Security",
                            "Analytics",
                            "Digital Marketing",
                        ],
                    },
                ],
            },
            {
                "slug": "praveen-dj-events-packages",
                "name": "Praveen DJ Events Packages",
                "group_type": "event_service",
                "business": businesses["praveen-events"],
                "description": "Audio, DJ console, lighting, and stage sound packages from Praveen Events.",
                "pricing_notes": [
                    "Prices are indicative and may vary depending on event location, audience size, equipment requirements, event duration, transportation, and customization."
                ],
                "display_order": 9,
                "packages": [
                    {
                        "slug": "dj-basic-package",
                        "name": "Basic Package",
                        "price_display": "₹7,999",
                        "billing_cycle": "indicative",
                        "target_audience": "Birthday Parties, House Functions",
                        "is_recommended": False,
                        "features": [
                            "DJ Console",
                            "2 Speakers",
                            "1 Wireless Mic",
                            "DJ Operator (3-4 Hours)",
                        ],
                    },
                    {
                        "slug": "dj-standard-package",
                        "name": "Standard Package",
                        "price_display": "₹14,999",
                        "billing_cycle": "indicative",
                        "target_audience": "Engagement, Reception, Small Wedding",
                        "is_recommended": False,
                        "features": [
                            "DJ Console",
                            "4 Speakers",
                            "2 Wireless Mics",
                            "LED Party Lights",
                            "DJ (4-5 Hours)",
                        ],
                    },
                    {
                        "slug": "dj-premium-package",
                        "name": "Premium Package",
                        "price_display": "₹24,999",
                        "billing_cycle": "indicative",
                        "target_audience": "Weddings, College Events, Corporate Events",
                        "is_recommended": False,
                        "features": [
                            "DJ Setup",
                            "2 Bass Speakers",
                            "4 Top Speakers",
                            "LED Lighting",
                            "Smoke Machine",
                            "DJ & MC",
                        ],
                    },
                    {
                        "slug": "dj-luxury-package",
                        "name": "Luxury Package",
                        "price_display": "₹39,999",
                        "billing_cycle": "indicative",
                        "target_audience": "Grand Wedding & Large Events",
                        "is_recommended": False,
                        "features": [
                            "Professional Sound System",
                            "Intelligent Moving Lights",
                            "LED Wall Support",
                            "Smoke Effects",
                            "CO₂ Gun",
                            "DJ & Event Technician",
                        ],
                    },
                    {
                        "slug": "dj-platinum-package",
                        "name": "Platinum Package",
                        "price_display": "Starting from ₹75,000",
                        "billing_cycle": "indicative",
                        "target_audience": "Concerts & Mega Events",
                        "is_recommended": False,
                        "features": [
                            "Line Array Sound System",
                            "Professional Stage Audio",
                            "Premium Lighting",
                            "Laser Show",
                            "LED Wall",
                            "DJ Team",
                        ],
                    },
                ],
            },
        ]

        for cat_data in categories:
            packages_data = cat_data.pop("packages")
            cat, _ = PackageCategory.objects.update_or_create(
                slug=cat_data["slug"],
                defaults={**cat_data, "is_published": True},
            )
            for idx, pkg_data in enumerate(packages_data, start=1):
                features = pkg_data.pop("features")
                pkg, _ = Package.objects.update_or_create(
                    slug=pkg_data["slug"],
                    defaults={
                        **pkg_data,
                        "category": cat,
                        "enquiry_slug": pkg_data["slug"],
                        "display_order": idx,
                        "is_published": True,
                    },
                )
                pkg.features.all().delete()
                PackageFeature.objects.bulk_create(
                    [
                        PackageFeature(package=pkg, text=feat, display_order=f_idx)
                        for f_idx, feat in enumerate(features, start=1)
                    ]
                )

    def _seed_legal_pages(self) -> None:
        pages = [
            {
                "slug": "privacy-policy",
                "title": "Privacy Policy",
                "summary": "Draft privacy policy for Praveen Groups of Companies — marked for legal review.",
                "needs_legal_review": True,
                "body": (
                    "## Draft Privacy Policy (Pending Legal Review)\n\n"
                    "Praveen Groups of Companies (Kattipalayam, Namakkal District, Tamil Nadu, India) "
                    "collects contact and business requirement details submitted voluntarily through our "
                    "enquiry, community collaboration, and update subscription forms solely to respond to "
                    "your request and coordinate services.\n\n"
                    "### Information We Collect\n"
                    "- Name, email address, phone number, organization name, and enquiry details submitted via forms.\n\n"
                    "### Contact for Privacy Questions\n"
                    "Please contact `praveengroupsofcompanies@gmail.com` or `+91 9488483452` for data inquiries or updates."
                ),
                "display_order": 1,
            },
            {
                "slug": "terms",
                "title": "Terms & Conditions",
                "summary": "Draft terms and conditions for Praveen Groups of Companies — marked for legal review.",
                "needs_legal_review": True,
                "body": (
                    "## Draft Terms & Conditions (Pending Legal Review)\n\n"
                    "This website is operated by Praveen Groups of Companies (`https://praveengroups.in`).\n\n"
                    "### Quotations, Scope & Third-Party Costs\n"
                    "Every technology, marketing, design, or event project is governed by an approved quotation, "
                    "scope of work, or service agreement. Applicable taxes (including GST where applicable) "
                    "and external third-party costs (domains, hosting, cloud servers, APIs, advertising spend, "
                    "licenses) may be billed separately as specified in the approved quotation.\n\n"
                    "### Revisions, Timelines & Refunds\n"
                    "Included revisions, milestone payment terms, and cancellation/refund rules are defined in "
                    "each project agreement."
                ),
                "display_order": 2,
            },
        ]
        for page_data in pages:
            Page.objects.update_or_create(
                slug=page_data["slug"],
                defaults={**page_data, "is_published": True},
            )
