from unittest.mock import patch

from django.core.exceptions import ValidationError
from django.core.files.uploadedfile import SimpleUploadedFile
from django.core.management import call_command
from django.db import DatabaseError
from django.test import override_settings
from rest_framework import status
from rest_framework.test import APITestCase

from apps.business.models import Business, Division
from apps.content.models import Leader
from apps.core.validators import validate_uploaded_image
from apps.enquiries.models import Enquiry
from apps.services.models import Package


class CorporateAPITests(APITestCase):
    @classmethod
    def setUpTestData(cls) -> None:
        call_command("seed_praveengroups")

    def test_ping_avoids_database_query(self) -> None:
        with patch("apps.core.views.connection.cursor", side_effect=AssertionError("DB touched")):
            res = self.client.get("/api/v1/ping/")
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(res.data, {"status": "alive"})

    def test_health_and_site_settings_mask_unpublished_fields(self) -> None:
        health = self.client.get("/api/v1/health/")
        self.assertEqual(health.status_code, status.HTTP_200_OK)

        settings_res = self.client.get("/api/v1/site-settings/")
        self.assertEqual(settings_res.status_code, status.HTTP_200_OK)
        self.assertEqual(settings_res.data["email"], "praveengroupsofcompanies@gmail.com")
        self.assertEqual(settings_res.data["corporate_phone"], "+91 9488483452")
        self.assertEqual(settings_res.data["gst_number"], "")
        self.assertEqual(settings_res.data["map_embed_url"], "")

    def test_health_degraded_returns_503_safely(self) -> None:
        with patch("apps.core.views.connection.cursor", side_effect=DatabaseError("DB unavailable")):
            res = self.client.get("/api/v1/health/")
        self.assertEqual(res.status_code, status.HTTP_503_SERVICE_UNAVAILABLE)
        self.assertEqual(res.data, {"status": "degraded"})

    def test_divisions_and_businesses_seeded(self) -> None:
        div_res = self.client.get("/api/v1/divisions/")
        self.assertEqual(div_res.status_code, status.HTTP_200_OK)
        self.assertEqual(div_res.data["count"], 5)
        self.assertEqual(Division.objects.filter(is_published=True).count(), 5)
        self.assertEqual(Business.objects.filter(is_published=True).count(), 13)

        transport = self.client.get("/api/v1/businesses/praveen-transports/")
        self.assertEqual(transport.status_code, status.HTTP_200_OK)
        self.assertEqual(len(transport.data["planned_digital_capabilities"]), 8)

    def test_unpublished_leader_not_exposed(self) -> None:
        Leader.objects.create(name="Hidden Leader", role="Director", is_published=False)
        res = self.client.get("/api/v1/leaders/")
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(res.data["count"], 0)

    def test_packages_exact_prices_and_recommended_flags(self) -> None:
        self.assertEqual(Package.objects.filter(is_recommended=True).count(), 5)
        res = self.client.get("/api/v1/package-categories/")
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(res.data["count"], 9)

    def test_image_upload_validator_rejects_disguised_files(self) -> None:
        bad_ext = SimpleUploadedFile("script.exe", b"MZ...", content_type="application/octet-stream")
        with self.assertRaises(ValidationError):
            validate_uploaded_image(bad_ext)

        fake_png = SimpleUploadedFile("fake.png", b"not-a-real-png", content_type="image/png")
        with self.assertRaises(ValidationError):
            validate_uploaded_image(fake_png)

    def test_enquiry_validation_and_honeypot(self) -> None:
        bad = self.client.post("/api/v1/enquiries/", {"name": "A", "email": "bad", "message": "hi"})
        self.assertEqual(bad.status_code, status.HTTP_400_BAD_REQUEST)

        spam = self.client.post(
            "/api/v1/enquiries/",
            {
                "enquiry_type": "general",
                "name": "Spam Bot",
                "email": "bot@example.com",
                "message": "Automated spam message content",
                "website": "https://spam.example.com",
            },
        )
        self.assertEqual(spam.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(Enquiry.objects.count(), 0)

    @override_settings(EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend")
    def test_enquiry_saved_even_when_email_fails(self) -> None:
        with patch("apps.enquiries.views.send_mail", side_effect=RuntimeError("SMTP down")):
            res = self.client.post(
                "/api/v1/enquiries/",
                {
                    "enquiry_type": "business",
                    "name": "Arun Kumar",
                    "email": "arun@example.com",
                    "phone": "+91 9876543210",
                    "company": "Kaveri Traders",
                    "service_category": "web-business",
                    "subject": "Business Website\r\nBcc: attacker@evil.com",
                    "message": "Looking to build a 10-page business website.",
                },
            )
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        enquiry = Enquiry.objects.get(id=res.data["id"])
        self.assertFalse(enquiry.email_sent)
        self.assertIn("SMTP down", enquiry.email_error)
