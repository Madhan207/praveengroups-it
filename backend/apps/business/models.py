from django.db import models

from apps.core.models import PublishableModel, SEOMixin
from apps.core.validators import validate_uploaded_image


class Division(PublishableModel, SEOMixin):
    """One of the five corporate pillars/divisions of Praveen Groups."""

    ACCENT_CHOICES = [
        ("corporate", "Holding & Corporate IT"),
        ("ecommerce", "E-Commerce"),
        ("service", "Service"),
        ("trust", "Trust"),
        ("transport", "Travels & Transport"),
    ]

    name = models.CharField(max_length=200)
    slug = models.SlugField(max_length=120, unique=True)
    pillar_number = models.PositiveSmallIntegerField(default=1)
    tagline = models.CharField(max_length=255, blank=True)
    short_description = models.TextField()
    overview = models.TextField(blank=True)
    industry_focus = models.JSONField(default=list, blank=True)
    core_functions = models.JSONField(default=list, blank=True)
    accent_style = models.CharField(max_length=30, choices=ACCENT_CHOICES, default="corporate")
    hero_image = models.ImageField(
        upload_to="divisions/",
        blank=True,
        null=True,
        validators=[validate_uploaded_image],
    )

    class Meta(PublishableModel.Meta):
        verbose_name = "Division"
        verbose_name_plural = "Divisions"

    def __str__(self) -> str:
        return self.name


class Business(PublishableModel, SEOMixin):
    """Operating business, brand, or trust under a division."""

    division = models.ForeignKey(
        Division,
        on_delete=models.CASCADE,
        related_name="businesses",
    )
    name = models.CharField(max_length=200)
    slug = models.SlugField(max_length=120, unique=True)
    subtitle = models.CharField(max_length=255, blank=True)
    short_description = models.TextField()
    full_description = models.TextField(blank=True)
    focus_areas = models.JSONField(default=list, blank=True)
    services_offered = models.JSONField(default=list, blank=True)
    planned_digital_capabilities = models.JSONField(default=list, blank=True)
    website_url = models.URLField(blank=True)
    facebook_url = models.URLField(blank=True)
    instagram_url = models.URLField(blank=True)
    support_phones = models.JSONField(default=list, blank=True)
    support_hours = models.CharField(max_length=120, blank=True)
    logo = models.ImageField(
        upload_to="businesses/logos/",
        blank=True,
        null=True,
        validators=[validate_uploaded_image],
    )
    cover_image = models.ImageField(
        upload_to="businesses/covers/",
        blank=True,
        null=True,
        validators=[validate_uploaded_image],
    )

    class Meta(PublishableModel.Meta):
        verbose_name = "Business / Entity"
        verbose_name_plural = "Businesses / Entities"

    def __str__(self) -> str:
        return f"{self.name} ({self.division.name})"
