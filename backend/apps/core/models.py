from django.db import models

from .validators import validate_uploaded_image


class TimeStampedModel(models.Model):
    """Abstract base model with creation and update timestamps."""

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class PublishableModel(TimeStampedModel):
    """Abstract base model supporting CMS publish status and manual ordering."""

    is_published = models.BooleanField(default=True, db_index=True)
    display_order = models.PositiveIntegerField(default=0, db_index=True)

    class Meta:
        abstract = True
        ordering = ["display_order", "id"]


class SEOMixin(models.Model):
    """Abstract mixin providing optional SEO metadata overrides."""

    meta_title = models.CharField(max_length=160, blank=True)
    meta_description = models.TextField(max_length=320, blank=True)
    canonical_url = models.URLField(blank=True)

    class Meta:
        abstract = True


class SiteSetting(TimeStampedModel):
    """Singleton corporate settings editable via Django Admin."""

    organization_name = models.CharField(max_length=200, default="PRAVEEN GROUPS OF COMPANIES")
    primary_domain = models.URLField(default="https://praveengroups.in")
    tagline = models.CharField(
        max_length=255,
        default="One Group. Multiple Businesses. One Commitment To Growth.",
    )
    positioning = models.CharField(
        max_length=255,
        default="Multi-Business Group & Central Corporate Digital Technology Company",
    )
    headquarters_location = models.CharField(
        max_length=255,
        default="Kattipalayam, Namakkal District, Tamil Nadu, India",
    )
    street_address = models.CharField(
        max_length=255,
        blank=True,
        help_text="Unpublished until exact street address is confirmed by owner.",
    )
    postal_code = models.CharField(max_length=20, blank=True)
    map_embed_url = models.URLField(
        blank=True,
        help_text="Populate and enable only after owner confirms exact office coordinates.",
    )
    show_map_embed = models.BooleanField(default=False)
    office_hours = models.CharField(
        max_length=120,
        blank=True,
        help_text="Unpublished until Corporate Office hours are confirmed.",
    )
    email = models.EmailField(default="praveengroupsofcompanies@gmail.com")
    corporate_phone = models.CharField(
        "Corporate Office (Praveen Groups of Companies)",
        max_length=30,
        default="+91 9488483452",
    )
    technical_support_phone = models.CharField(
        "Praveen Mart (Technical & Customer Support)",
        max_length=30,
        default="+91 8438926321",
    )
    customer_care_phone = models.CharField(
        "Transports & Travels",
        max_length=30,
        default="+91 8667786321",
    )
    accounts_billing_phone = models.CharField(
        "Accounts & Billing (All Divisions)",
        max_length=30,
        default="+91 8675398848",
    )
    business_enquiries_phone = models.CharField(
        "Events & Studio",
        max_length=30,
        default="+91 9344998848",
    )
    whatsapp_number = models.CharField(
        max_length=30,
        blank=True,
        help_text="Only populate after owner confirms which number supports WhatsApp.",
    )
    gst_number = models.CharField(max_length=50, blank=True)
    msme_number = models.CharField(max_length=50, blank=True)
    cin_number = models.CharField(max_length=50, blank=True)
    show_registrations = models.BooleanField(
        default=False,
        help_text="Enable only once verified registration numbers are entered.",
    )
    facebook_url = models.URLField(blank=True)
    instagram_url = models.URLField(blank=True)
    linkedin_url = models.URLField(blank=True)
    youtube_url = models.URLField(blank=True)
    x_url = models.URLField(blank=True)
    official_websites = models.JSONField(default=list, blank=True)
    logo = models.ImageField(
        upload_to="brand/",
        blank=True,
        null=True,
        validators=[validate_uploaded_image],
    )

    class Meta:
        verbose_name = "Site Settings"
        verbose_name_plural = "Site Settings"

    def __str__(self) -> str:
        return self.organization_name


class TimelineEvent(PublishableModel):
    """Documented company milestones and roadmap entries."""

    year_label = models.CharField(max_length=60)
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=255, blank=True)
    description = models.TextField()
    is_future = models.BooleanField(default=False)

    class Meta(PublishableModel.Meta):
        verbose_name = "Timeline Event"
        verbose_name_plural = "Timeline Events"

    def __str__(self) -> str:
        return f"{self.year_label} — {self.title}"
