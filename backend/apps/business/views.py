from rest_framework import generics

from .models import Business, Division
from .serializers import (
    BusinessDetailSerializer,
    BusinessSummarySerializer,
    DivisionSerializer,
)


class DivisionListView(generics.ListAPIView):
    """List published business divisions with nested published businesses."""

    serializer_class = DivisionSerializer
    queryset = Division.objects.filter(is_published=True).prefetch_related("businesses").order_by(
        "display_order", "pillar_number"
    )


class DivisionDetailView(generics.RetrieveAPIView):
    """Retrieve a single published division by slug."""

    serializer_class = DivisionSerializer
    queryset = Division.objects.filter(is_published=True).prefetch_related("businesses")
    lookup_field = "slug"


class BusinessListView(generics.ListAPIView):
    """List published operating businesses, filterable by division slug."""

    serializer_class = BusinessSummarySerializer
    filterset_fields = ["division__slug"]

    def get_queryset(self):
        return (
            Business.objects.filter(is_published=True, division__is_published=True)
            .select_related("division")
            .order_by("division__display_order", "display_order", "id")
        )


class BusinessDetailView(generics.RetrieveAPIView):
    """Retrieve a single published business profile by slug."""

    serializer_class = BusinessDetailSerializer
    queryset = Business.objects.filter(
        is_published=True, division__is_published=True
    ).select_related("division")
    lookup_field = "slug"
