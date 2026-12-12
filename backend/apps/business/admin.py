from django.contrib import admin

from .models import Business, Division


class BusinessInline(admin.TabularInline):
    model = Business
    extra = 0
    fields = ("name", "slug", "website_url", "is_published", "display_order")


@admin.register(Division)
class DivisionAdmin(admin.ModelAdmin):
    list_display = ("pillar_number", "name", "slug", "accent_style", "is_published", "display_order")
    list_filter = ("is_published", "accent_style")
    list_editable = ("is_published", "display_order")
    prepopulated_fields = {"slug": ("name",)}
    search_fields = ("name", "short_description")
    inlines = [BusinessInline]


@admin.register(Business)
class BusinessAdmin(admin.ModelAdmin):
    list_display = ("name", "division", "website_url", "is_published", "display_order")
    list_filter = ("division", "is_published")
    list_editable = ("is_published", "display_order")
    prepopulated_fields = {"slug": ("name",)}
    search_fields = ("name", "short_description", "full_description")
