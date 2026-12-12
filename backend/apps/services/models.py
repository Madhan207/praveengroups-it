from django.db import models

from apps.business.models import Business
from apps.core.models import PublishableModel, SEOMixin


class Service(PublishableModel, SEOMixin):
    """Corporate digital & technology service line."""

    name = models.CharField(max_length=200)
    slug = models.SlugField(max_length=120, unique=True)
    tagline = models.CharField(max_length=255, blank=True)
    short_description = models.TextField()
    overview = models.TextField(blank=True)
    cta_label = models.CharField(max_length=120, default="Discuss Your Requirement")
    icon_name = models.CharField(max_length=60, default="Code2")
    sub_services = models.JSONField(default=list, blank=True)

    class Meta(PublishableModel.Meta):
        verbose_name = "Corporate Service"
        verbose_name_plural = "Corporate Services"

    def __str__(self) -> str:
        return self.name


class PackageCategory(PublishableModel):
    """Logical group of packages (e.g. Web Development, App Development, Combos)."""

    GROUP_TYPES = [
        ("corporate_function", "Corporate Function"),
        ("combo_project", "Combo Package (Project / Launch)"),
        ("combo_retainer", "Combo Package (Monthly / Growth)"),
        ("enterprise_solution", "Combined Enterprise Digital Solution"),
        ("event_service", "Division Service Package"),
    ]

    name = models.CharField(max_length=200)
    slug = models.SlugField(max_length=120, unique=True)
    group_type = models.CharField(max_length=40, choices=GROUP_TYPES, default="corporate_function")
    service = models.ForeignKey(
        Service,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="package_categories",
    )
    business = models.ForeignKey(
        Business,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="package_categories",
    )
    description = models.TextField(blank=True)
    pricing_notes = models.JSONField(default=list, blank=True)

    class Meta(PublishableModel.Meta):
        verbose_name = "Package Category"
        verbose_name_plural = "Package Categories"

    def __str__(self) -> str:
        return self.name


class Package(PublishableModel):
    """Individual pricing package matching exact PDF names, prices, and conditions."""

    BILLING_CYCLES = [
        ("one_time", "One-Time / Project"),
        ("monthly", "Monthly"),
        ("custom", "Custom Quotation"),
        ("indicative", "Indicative"),
    ]

    category = models.ForeignKey(
        PackageCategory,
        on_delete=models.CASCADE,
        related_name="packages",
    )
    name = models.CharField(max_length=200)
    slug = models.SlugField(max_length=140, unique=True)
    price_display = models.CharField(max_length=120)
    billing_cycle = models.CharField(max_length=30, choices=BILLING_CYCLES, default="one_time")
    subtitle = models.CharField(max_length=255, blank=True)
    target_audience = models.CharField(max_length=255, blank=True)
    is_recommended = models.BooleanField(
        default=False,
        help_text="Only enable when marked as recommended in the PDF.",
    )
    condition_note = models.TextField(blank=True)
    enquiry_slug = models.SlugField(max_length=140, blank=True)

    class Meta(PublishableModel.Meta):
        verbose_name = "Package"
        verbose_name_plural = "Packages"

    def __str__(self) -> str:
        return f"{self.name} — {self.price_display}"


class PackageFeature(models.Model):
    """Feature bullet line belonging to a Package."""

    package = models.ForeignKey(
        Package,
        on_delete=models.CASCADE,
        related_name="features",
    )
    text = models.CharField(max_length=255)
    group_label = models.CharField(max_length=100, blank=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["display_order", "id"]
        verbose_name = "Package Feature"
        verbose_name_plural = "Package Features"

    def __str__(self) -> str:
        return self.text
