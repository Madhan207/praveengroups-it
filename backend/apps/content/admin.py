from django.contrib import admin

from .models import JobOpening, Leader, Page, PortfolioItem, Post


@admin.register(Leader)
class LeaderAdmin(admin.ModelAdmin):
    list_display = ("name", "role", "is_published", "display_order")
    list_filter = ("is_published",)
    list_editable = ("is_published", "display_order")
    search_fields = ("name", "role")


@admin.register(JobOpening)
class JobOpeningAdmin(admin.ModelAdmin):
    list_display = ("title", "department", "division", "employment_type", "is_published", "display_order")
    list_filter = ("is_published", "employment_type", "division")
    list_editable = ("is_published", "display_order")
    prepopulated_fields = {"slug": ("title",)}
    search_fields = ("title", "department", "description")


@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ("title", "post_type", "category", "is_published", "published_at", "display_order")
    list_filter = ("post_type", "is_published", "category")
    list_editable = ("is_published", "display_order")
    prepopulated_fields = {"slug": ("title",)}
    search_fields = ("title", "excerpt", "body")


@admin.register(PortfolioItem)
class PortfolioItemAdmin(admin.ModelAdmin):
    list_display = ("title", "client_sector", "division", "is_published", "display_order")
    list_filter = ("is_published", "division")
    list_editable = ("is_published", "display_order")
    prepopulated_fields = {"slug": ("title",)}
    search_fields = ("title", "client_sector", "summary")


@admin.register(Page)
class PageAdmin(admin.ModelAdmin):
    list_display = ("title", "slug", "needs_legal_review", "is_published", "display_order")
    list_filter = ("is_published", "needs_legal_review")
    list_editable = ("needs_legal_review", "is_published", "display_order")
    prepopulated_fields = {"slug": ("title",)}
