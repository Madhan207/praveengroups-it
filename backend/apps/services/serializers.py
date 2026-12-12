from rest_framework import serializers

from .models import Package, PackageCategory, PackageFeature, Service


class PackageFeatureSerializer(serializers.ModelSerializer):
    class Meta:
        model = PackageFeature
        fields = ["id", "text", "group_label", "display_order"]


class PackageSerializer(serializers.ModelSerializer):
    features = PackageFeatureSerializer(many=True, read_only=True)
    category_slug = serializers.CharField(source="category.slug", read_only=True)
    category_name = serializers.CharField(source="category.name", read_only=True)

    class Meta:
        model = Package
        fields = [
            "id",
            "name",
            "slug",
            "price_display",
            "billing_cycle",
            "subtitle",
            "target_audience",
            "is_recommended",
            "condition_note",
            "enquiry_slug",
            "category_slug",
            "category_name",
            "features",
            "display_order",
        ]


class PackageCategorySerializer(serializers.ModelSerializer):
    packages = serializers.SerializerMethodField()
    service_slug = serializers.CharField(source="service.slug", read_only=True, default=None)

    class Meta:
        model = PackageCategory
        fields = [
            "id",
            "name",
            "slug",
            "group_type",
            "service_slug",
            "description",
            "pricing_notes",
            "packages",
            "display_order",
        ]

    def get_packages(self, obj: PackageCategory) -> list:
        qs = obj.packages.filter(is_published=True).prefetch_related("features").order_by(
            "display_order", "id"
        )
        return PackageSerializer(qs, many=True, context=self.context).data


class ServiceSerializer(serializers.ModelSerializer):
    package_categories = serializers.SerializerMethodField()

    class Meta:
        model = Service
        fields = [
            "id",
            "name",
            "slug",
            "tagline",
            "short_description",
            "overview",
            "cta_label",
            "icon_name",
            "sub_services",
            "meta_title",
            "meta_description",
            "canonical_url",
            "package_categories",
            "display_order",
        ]

    def get_package_categories(self, obj: Service) -> list:
        qs = obj.package_categories.filter(is_published=True).order_by("display_order", "id")
        return PackageCategorySerializer(qs, many=True, context=self.context).data
