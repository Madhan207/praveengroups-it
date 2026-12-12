import re

from rest_framework import serializers

from .models import Enquiry


class EnquiryCreateSerializer(serializers.ModelSerializer):
    """Validates inbound enquiries and blocks automated spam via honeypot."""

    website = serializers.CharField(required=False, allow_blank=True, write_only=True)

    class Meta:
        model = Enquiry
        fields = [
            "id",
            "enquiry_type",
            "name",
            "email",
            "phone",
            "company",
            "service_category",
            "collaboration_type",
            "subject",
            "message",
            "website",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]

    def validate_website(self, value: str) -> str:
        if value and value.strip():
            raise serializers.ValidationError("Invalid form submission.")
        return ""

    def validate_name(self, value: str) -> str:
        cleaned = value.strip()
        if len(cleaned) < 2:
            raise serializers.ValidationError("Please enter your full name (at least 2 characters).")
        return cleaned

    def validate_phone(self, value: str) -> str:
        cleaned = value.strip()
        if cleaned and not re.match(r"^[+\d\s()-]{7,25}$", cleaned):
            raise serializers.ValidationError("Please enter a valid phone number.")
        return cleaned

    def validate(self, attrs: dict) -> dict:
        enquiry_type = attrs.get("enquiry_type", "general")
        message = (attrs.get("message") or "").strip()
        collaboration_type = (attrs.get("collaboration_type") or "").strip()

        if enquiry_type != "updates_subscription" and len(message) < 10:
            raise serializers.ValidationError(
                {"message": "Please share a brief description of your requirement (at least 10 characters)."}
            )
        if enquiry_type == "community_collaboration" and not collaboration_type:
            raise serializers.ValidationError(
                {"collaboration_type": "Please select how you would like to collaborate."}
            )
        attrs.pop("website", None)
        return attrs
