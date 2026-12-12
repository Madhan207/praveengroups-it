from django.contrib import admin

from .models import SiteSetting, TimelineEvent


@admin.register(SiteSetting)
class SiteSettingAdmin(admin.ModelAdmin):
    list_display = ("organization_name", "email", "corporate_phone", "show_map_embed", "show_registrations")
    fieldsets = (
        (
            "Corporate Identity",
            {"fields": ("organization_name", "primary_domain", "tagline", "positioning", "logo")},
        ),
        (
            "Headquarters & Map",
            {
                "fields": (
                    "headquarters_location",
                    "street_address",
                    "postal_code",
                    "map_embed_url",
                    "show_map_embed",
                    "office_hours",
                )
            },
        ),
        (
            "Contact Channels",
            {
                "fields": (
                    "email",
                    "corporate_phone",
                    "technical_support_phone",
                    "customer_care_phone",
                    "accounts_billing_phone",
                    "business_enquiries_phone",
                    "whatsapp_number",
                )
            },
        ),
        (
            "Official Registrations (Unpublished Until Verified)",
            {"fields": ("gst_number", "msme_number", "cin_number", "show_registrations")},
        ),
        (
            "Social & Official Websites",
            {
                "fields": (
                    "facebook_url",
                    "instagram_url",
                    "linkedin_url",
                    "youtube_url",
                    "x_url",
                    "official_websites",
                )
            },
        ),
    )


@admin.register(TimelineEvent)
class TimelineEventAdmin(admin.ModelAdmin):
    list_display = ("year_label", "title", "is_future", "is_published", "display_order")
    list_filter = ("is_published", "is_future")
    list_editable = ("is_published", "display_order")
    search_fields = ("year_label", "title", "description")
