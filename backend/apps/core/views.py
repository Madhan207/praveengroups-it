from django.db import connection
from rest_framework import generics, status
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import SiteSetting, TimelineEvent
from .serializers import SiteSettingSerializer, TimelineEventSerializer


class PingView(APIView):
    """Lightweight keep-alive endpoint that avoids waking serverless PostgreSQL."""

    authentication_classes: list = []
    permission_classes: list = []
    throttle_classes: list = []

    def get(self, request: Request) -> Response:
        return Response({"status": "alive"}, status=status.HTTP_200_OK)


class HealthCheckView(APIView):
    """Lightweight readiness probe verifying database connectivity without leaking errors."""

    authentication_classes: list = []
    permission_classes: list = []
    throttle_classes: list = []

    def get(self, request: Request) -> Response:
        try:
            with connection.cursor() as cursor:
                cursor.execute("SELECT 1")
            return Response({"status": "ok"}, status=status.HTTP_200_OK)
        except Exception:  # noqa: BLE001
            return Response(
                {"status": "degraded"},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )


class SiteSettingView(APIView):
    """Return the singleton corporate site settings."""

    def get(self, request: Request) -> Response:
        setting = SiteSetting.objects.first()
        if not setting:
            setting = SiteSetting.objects.create()
        serializer = SiteSettingSerializer(setting, context={"request": request})
        return Response(serializer.data)


class TimelineEventListView(generics.ListAPIView):
    """List published company evolution milestones."""

    serializer_class = TimelineEventSerializer
    queryset = TimelineEvent.objects.filter(is_published=True).order_by("display_order", "id")
