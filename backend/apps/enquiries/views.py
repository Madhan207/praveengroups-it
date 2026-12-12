import logging
import re

from django.conf import settings
from django.core.mail import send_mail
from django.db import transaction
from rest_framework import generics, status
from rest_framework.response import Response

from .models import Enquiry
from .serializers import EnquiryCreateSerializer

logger = logging.getLogger(__name__)


def _sanitize_header_text(value: str) -> str:
    """Strip CR/LF characters to prevent email header injection."""
    return re.sub(r"[\r\n]+", " ", value).strip()


class EnquiryCreateView(generics.CreateAPIView):
    """Persist validated enquiries atomically before attempting email notification."""

    queryset = Enquiry.objects.all()
    serializer_class = EnquiryCreateSerializer
    throttle_scope = "enquiries"
    authentication_classes: list = []
    permission_classes: list = []

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        with transaction.atomic():
            enquiry: Enquiry = serializer.save()

        # Email delivery must never lose an already persisted enquiry.
        try:
            raw_topic = _sanitize_header_text(
                enquiry.subject or enquiry.service_category or f"Enquiry #{enquiry.id}"
            )
            subject_line = f"[Praveen Groups] {enquiry.get_enquiry_type_display()}: {raw_topic}"[:200]
            body = (
                f"Enquiry ID: {enquiry.id}\n"
                f"Type: {enquiry.get_enquiry_type_display()}\n"
                f"Service Category: {enquiry.service_category or '-'}\n"
                f"Collaboration Type: {enquiry.collaboration_type or '-'}\n"
                f"Company: {enquiry.company or '-'}\n"
                f"Submitted At: {enquiry.created_at.isoformat()}\n\n"
                f"View full details in Django Admin (/admin/enquiries/enquiry/{enquiry.id}/change/).\n"
            )
            send_mail(
                subject=subject_line,
                message=body,
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[settings.ENQUIRY_RECIPIENT_EMAIL],
                fail_silently=False,
            )
            enquiry.email_sent = True
            enquiry.save(update_fields=["email_sent"])
        except Exception as exc:  # noqa: BLE001
            enquiry.email_sent = False
            enquiry.email_error = str(exc)[:500]
            enquiry.save(update_fields=["email_sent", "email_error"])
            logger.warning(
                "Enquiry saved (id=%s, type=%s) but email notification failed.",
                enquiry.id,
                enquiry.enquiry_type,
            )

        logger.info("Enquiry recorded (id=%s, type=%s).", enquiry.id, enquiry.enquiry_type)
        return Response(
            {
                "id": enquiry.id,
                "status": "received",
                "message": "Your enquiry has been recorded. Our team will respond shortly.",
            },
            status=status.HTTP_201_CREATED,
        )
