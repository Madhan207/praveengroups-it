from django.db import models

from apps.business.models import Division
from apps.core.models import PublishableModel, SEOMixin
from apps.core.validators import validate_uploaded_image


class Leader(PublishableModel):
    """Group leadership profile — unpublished until real names/photos are supplied."""

    name = models.CharField(max_length=160)
    role = models.CharField(max_length=160)
    bio = models.TextField(blank=True)
    photo = models.ImageField(
        upload_to="leaders/",
        blank=True,
        null=True,
        validators=[validate_uploaded_image],
    )
    linkedin_url = models.URLField(blank=True)

    class Meta(PublishableModel.Meta):
        verbose_name = "Leader"
        verbose_name_plural = "Leaders"

    def __str__(self) -> str:
        return f"{self.name} ({self.role})"


class JobOpening(PublishableModel):
    """Published career opportunities across Praveen Groups."""

    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=140, unique=True)
    department = models.CharField(max_length=140)
    division = models.ForeignKey(
        Division,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="job_openings",
    )
    location = models.CharField(max_length=160, default="Kattipalayam, Namakkal District, Tamil Nadu")
    employment_type = models.CharField(max_length=80, default="Full-time")
    description = models.TextField()
    requirements = models.JSONField(default=list, blank=True)

    class Meta(PublishableModel.Meta):
        verbose_name = "Job Opening"
        verbose_name_plural = "Job Openings"

    def __str__(self) -> str:
        return self.title


class Post(PublishableModel, SEOMixin):
    """Blog articles and Insights & Updates posts."""

    POST_TYPES = [
        ("blog", "Blog"),
        ("insight", "Insight & Update"),
    ]

    title = models.CharField(max_length=220)
    slug = models.SlugField(max_length=160, unique=True)
    post_type = models.CharField(max_length=20, choices=POST_TYPES, default="blog")
    category = models.CharField(max_length=100, blank=True)
    excerpt = models.TextField(blank=True)
    body = models.TextField()
    cover_image = models.ImageField(
        upload_to="posts/",
        blank=True,
        null=True,
        validators=[validate_uploaded_image],
    )
    published_at = models.DateTimeField(null=True, blank=True)

    class Meta(PublishableModel.Meta):
        ordering = ["-published_at", "display_order", "-id"]
        verbose_name = "Post"
        verbose_name_plural = "Posts"

    def __str__(self) -> str:
        return self.title


class PortfolioItem(PublishableModel, SEOMixin):
    """Approved portfolio / case study items only."""

    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=140, unique=True)
    client_sector = models.CharField(max_length=160, blank=True)
    division = models.ForeignKey(
        Division,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="portfolio_items",
    )
    summary = models.TextField()
    deliverables = models.JSONField(default=list, blank=True)
    project_url = models.URLField(blank=True)
    cover_image = models.ImageField(
        upload_to="portfolio/",
        blank=True,
        null=True,
        validators=[validate_uploaded_image],
    )

    class Meta(PublishableModel.Meta):
        verbose_name = "Portfolio Item"
        verbose_name_plural = "Portfolio Items"

    def __str__(self) -> str:
        return self.title


class Page(PublishableModel, SEOMixin):
    """CMS-managed static/legal pages (e.g. Privacy Policy, Terms & Conditions)."""

    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=140, unique=True)
    summary = models.TextField(blank=True)
    body = models.TextField()
    needs_legal_review = models.BooleanField(
        default=True,
        help_text="Displays legal-review draft notice when enabled.",
    )

    class Meta(PublishableModel.Meta):
        verbose_name = "CMS Page"
        verbose_name_plural = "CMS Pages"

    def __str__(self) -> str:
        return self.title
