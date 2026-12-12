from django.contrib import admin

from .models import Enquiry


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "enquiry_type",
        "name",
        "email",
        "service_category",
        "status",
        "email_sent",
        "created_at",
    )
    list_filter = ("status", "enquiry_type", "email_sent", "created_at")
    list_editable = ("status",)
    search_fields = ("name", "email", "phone", "company", "subject", "service_category")
    readonly_fields = ("created_at", "updated_at", "email_sent", "email_error")
