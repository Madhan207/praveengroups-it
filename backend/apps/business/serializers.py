from rest_framework import serializers

from .models import Business, Division


class BusinessSummarySerializer(serializers.ModelSerializer):
    division_slug = serializers.CharField(source="division.slug", read_only=True)
    division_name = serializers.CharField(source="division.name", read_only=True)

    class Meta:
        model = Business
        fields = [
            "id",
            "name",
            "slug",
            "subtitle",
            "short_description",
            "full_description",
            "focus_areas",
            "services_offered",
            "planned_digital_capabilities",
            "website_url",
            "facebook_url",
            "instagram_url",
            "support_phones",
            "support_hours",
            "division_slug",
            "division_name",
            "logo",
            "cover_image",
            "display_order",
        ]


class DivisionSerializer(serializers.ModelSerializer):
    businesses = serializers.SerializerMethodField()

    class Meta:
        model = Division
        fields = [
            "id",
            "name",
            "slug",
            "pillar_number",
            "tagline",
            "short_description",
            "overview",
            "industry_focus",
            "core_functions",
            "accent_style",
            "hero_image",
            "meta_title",
            "meta_description",
            "canonical_url",
            "businesses",
        ]

    def get_businesses(self, obj: Division) -> list:
        qs = obj.businesses.filter(is_published=True).order_by("display_order", "id")
        return BusinessSummarySerializer(qs, many=True, context=self.context).data


class BusinessDetailSerializer(serializers.ModelSerializer):
    division_slug = serializers.CharField(source="division.slug", read_only=True)
    division_name = serializers.CharField(source="division.name", read_only=True)
    division_accent = serializers.CharField(source="division.accent_style", read_only=True)
    package_categories = serializers.SerializerMethodField()

    class Meta:
        model = Business
        fields = [
            "id",
            "name",
            "slug",
            "subtitle",
            "short_description",
            "full_description",
            "focus_areas",
            "services_offered",
            "planned_digital_capabilities",
            "website_url",
            "facebook_url",
            "instagram_url",
            "support_phones",
            "support_hours",
            "logo",
            "cover_image",
            "division_slug",
            "division_name",
            "division_accent",
            "meta_title",
            "meta_description",
            "canonical_url",
            "package_categories",
        ]

    def get_package_categories(self, obj: Business) -> list:
        from apps.services.serializers import PackageCategorySerializer

        qs = obj.package_categories.filter(is_published=True).order_by("display_order", "id")
        return PackageCategorySerializer(qs, many=True, context=self.context).data
