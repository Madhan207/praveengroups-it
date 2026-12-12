from django.db import models

from apps.core.models import TimeStampedModel


class Enquiry(TimeStampedModel):
    """Inbound corporate, service, community, and subscription enquiries."""

    TYPE_CHOICES = [
        ("business", "Business Enquiry"),
        ("service", "Service / Package Enquiry"),
        ("general", "General Enquiry"),
        ("community_collaboration", "Community Collaboration"),
        ("updates_subscription", "Community Updates Subscription"),
        ("custom_quote", "Custom Quotation Request"),
    ]

    STATUS_CHOICES = [
        ("new", "New"),
        ("in_progress", "In Progress"),
        ("closed", "Closed"),
    ]

    enquiry_type = models.CharField(max_length=40, choices=TYPE_CHOICES, default="general")
    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=30, blank=True)
    company = models.CharField(max_length=160, blank=True)
    service_category = models.CharField(max_length=160, blank=True)
    collaboration_type = models.CharField(max_length=120, blank=True)
    subject = models.CharField(max_length=220, blank=True)
    message = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="new", db_index=True)
    email_sent = models.BooleanField(default=False)
    email_error = models.TextField(blank=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Enquiry"
        verbose_name_plural = "Enquiries"

    def __str__(self) -> str:
        return f"[{self.get_enquiry_type_display()}] {self.subject or self.service_category or self.id}"
