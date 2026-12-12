from rest_framework import serializers

from .models import JobOpening, Leader, Page, PortfolioItem, Post


class LeaderSerializer(serializers.ModelSerializer):
    class Meta:
        model = Leader
        fields = ["id", "name", "role", "bio", "photo", "linkedin_url", "display_order"]


class JobOpeningSerializer(serializers.ModelSerializer):
    division_name = serializers.CharField(source="division.name", read_only=True, default=None)

    class Meta:
        model = JobOpening
        fields = [
            "id",
            "title",
            "slug",
            "department",
            "division_name",
            "location",
            "employment_type",
            "description",
            "requirements",
        ]


class PostSerializer(serializers.ModelSerializer):
    class Meta:
        model = Post
        fields = [
            "id",
            "title",
            "slug",
            "post_type",
            "category",
            "excerpt",
            "body",
            "cover_image",
            "published_at",
            "meta_title",
            "meta_description",
            "canonical_url",
        ]


class PortfolioItemSerializer(serializers.ModelSerializer):
    division_name = serializers.CharField(source="division.name", read_only=True, default=None)

    class Meta:
        model = PortfolioItem
        fields = [
            "id",
            "title",
            "slug",
            "client_sector",
            "division_name",
            "summary",
            "deliverables",
            "project_url",
            "cover_image",
            "meta_title",
            "meta_description",
            "canonical_url",
        ]


class PageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Page
        fields = [
            "id",
            "title",
            "slug",
            "summary",
            "body",
            "needs_legal_review",
            "meta_title",
            "meta_description",
            "canonical_url",
            "updated_at",
        ]
