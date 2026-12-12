from rest_framework import generics

from .models import JobOpening, Leader, Page, PortfolioItem, Post
from .serializers import (
    JobOpeningSerializer,
    LeaderSerializer,
    PageSerializer,
    PortfolioItemSerializer,
    PostSerializer,
)


class LeaderListView(generics.ListAPIView):
    serializer_class = LeaderSerializer
    queryset = Leader.objects.filter(is_published=True).order_by("display_order", "id")


class JobOpeningListView(generics.ListAPIView):
    serializer_class = JobOpeningSerializer
    queryset = JobOpening.objects.filter(is_published=True).select_related("division").order_by(
        "display_order", "id"
    )


class PostListView(generics.ListAPIView):
    serializer_class = PostSerializer
    filterset_fields = ["post_type", "category"]
    queryset = Post.objects.filter(is_published=True).order_by("-published_at", "display_order")


class PostDetailView(generics.RetrieveAPIView):
    serializer_class = PostSerializer
    queryset = Post.objects.filter(is_published=True)
    lookup_field = "slug"


class PortfolioItemListView(generics.ListAPIView):
    serializer_class = PortfolioItemSerializer
    queryset = PortfolioItem.objects.filter(is_published=True).select_related("division").order_by(
        "display_order", "id"
    )


class PageDetailView(generics.RetrieveAPIView):
    serializer_class = PageSerializer
    queryset = Page.objects.filter(is_published=True)
    lookup_field = "slug"
