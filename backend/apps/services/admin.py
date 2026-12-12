from django.contrib import admin

from .models import Package, PackageCategory, PackageFeature, Service


class PackageFeatureInline(admin.TabularInline):
    model = PackageFeature
    extra = 1
    fields = ("text", "group_label", "display_order")


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "cta_label", "is_published", "display_order")
    list_filter = ("is_published",)
    list_editable = ("is_published", "display_order")
    prepopulated_fields = {"slug": ("name",)}
    search_fields = ("name", "tagline", "short_description")


@admin.register(PackageCategory)
class PackageCategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "group_type", "service", "business", "is_published", "display_order")
    list_filter = ("group_type", "is_published")
    list_editable = ("is_published", "display_order")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Package)
class PackageAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "category",
        "price_display",
        "billing_cycle",
        "is_recommended",
        "is_published",
        "display_order",
    )
    list_filter = ("category", "billing_cycle", "is_recommended", "is_published")
    list_editable = ("is_recommended", "is_published", "display_order")
    prepopulated_fields = {"slug": ("name",)}
    search_fields = ("name", "price_display", "target_audience")
    inlines = [PackageFeatureInline]
