from rest_framework import serializers

from .models import SiteSetting, TimelineEvent


class SiteSettingSerializer(serializers.ModelSerializer):
    """Public serializer that masks unpublished registration/map fields."""

    map_embed_url = serializers.SerializerMethodField()
    gst_number = serializers.SerializerMethodField()
    msme_number = serializers.SerializerMethodField()
    cin_number = serializers.SerializerMethodField()

    class Meta:
        model = SiteSetting
        fields = [
            "organization_name",
            "primary_domain",
            "tagline",
            "positioning",
            "headquarters_location",
            "street_address",
            "postal_code",
            "map_embed_url",
            "show_map_embed",
            "office_hours",
            "email",
            "corporate_phone",
            "technical_support_phone",
            "customer_care_phone",
            "accounts_billing_phone",
            "business_enquiries_phone",
            "whatsapp_number",
            "gst_number",
            "msme_number",
            "cin_number",
            "show_registrations",
            "facebook_url",
            "instagram_url",
            "linkedin_url",
            "youtube_url",
            "x_url",
            "official_websites",
            "logo",
        ]

    def get_map_embed_url(self, obj: SiteSetting) -> str:
        return obj.map_embed_url if obj.show_map_embed else ""

    def get_gst_number(self, obj: SiteSetting) -> str:
        return obj.gst_number if obj.show_registrations else ""

    def get_msme_number(self, obj: SiteSetting) -> str:
        return obj.msme_number if obj.show_registrations else ""

    def get_cin_number(self, obj: SiteSetting) -> str:
        return obj.cin_number if obj.show_registrations else ""


class TimelineEventSerializer(serializers.ModelSerializer):
    class Meta:
        model = TimelineEvent
        fields = [
            "id",
            "year_label",
            "title",
            "subtitle",
            "description",
            "is_future",
            "display_order",
        ]
