from rest_framework import generics

from .models import Package, PackageCategory, Service
from .serializers import (
    PackageCategorySerializer,
    PackageSerializer,
    ServiceSerializer,
)


class ServiceListView(generics.ListAPIView):
    """List published corporate digital & technology services."""

    serializer_class = ServiceSerializer
    queryset = Service.objects.filter(is_published=True).order_by("display_order", "id")


class ServiceDetailView(generics.RetrieveAPIView):
    """Retrieve a corporate service and its associated package tiers."""

    serializer_class = ServiceSerializer
    queryset = Service.objects.filter(is_published=True)
    lookup_field = "slug"


class PackageCategoryListView(generics.ListAPIView):
    """List published package categories with nested packages and features."""

    serializer_class = PackageCategorySerializer
    filterset_fields = ["group_type", "service__slug"]
    queryset = PackageCategory.objects.filter(is_published=True).order_by("display_order", "id")


class PackageListView(generics.ListAPIView):
    """List published packages."""

    serializer_class = PackageSerializer
    filterset_fields = ["category__slug", "billing_cycle", "is_recommended"]
    queryset = (
        Package.objects.filter(is_published=True, category__is_published=True)
        .select_related("category")
        .prefetch_related("features")
        .order_by("category__display_order", "display_order", "id")
    )
