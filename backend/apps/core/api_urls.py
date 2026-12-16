from django.urls import path

from apps.business.views import (
    BusinessDetailView,
    BusinessListView,
    DivisionDetailView,
    DivisionListView,
)
from apps.content.views import (
    JobOpeningListView,
    LeaderListView,
    PageDetailView,
    PortfolioItemListView,
    PostDetailView,
    PostListView,
)
from apps.core.views import HealthCheckView, PingView, SiteSettingView, TimelineEventListView
from apps.enquiries.views import EnquiryCreateView
from apps.services.views import (
    PackageCategoryListView,
    PackageListView,
    ServiceDetailView,
    ServiceListView,
)

urlpatterns = [
    path("ping/", PingView.as_view(), name="ping"),
    path("health/", HealthCheckView.as_view(), name="health-check"),
    path("site-settings/", SiteSettingView.as_view(), name="site-settings"),
    path("timeline/", TimelineEventListView.as_view(), name="timeline-list"),
    path("divisions/", DivisionListView.as_view(), name="division-list"),
    path("divisions/<slug:slug>/", DivisionDetailView.as_view(), name="division-detail"),
    path("businesses/", BusinessListView.as_view(), name="business-list"),
    path("businesses/<slug:slug>/", BusinessDetailView.as_view(), name="business-detail"),
    path("services/", ServiceListView.as_view(), name="service-list"),
    path("services/<slug:slug>/", ServiceDetailView.as_view(), name="service-detail"),
    path("package-categories/", PackageCategoryListView.as_view(), name="package-category-list"),
    path("packages/", PackageListView.as_view(), name="package-list"),
    path("leaders/", LeaderListView.as_view(), name="leader-list"),
    path("jobs/", JobOpeningListView.as_view(), name="job-list"),
    path("posts/", PostListView.as_view(), name="post-list"),
    path("posts/<slug:slug>/", PostDetailView.as_view(), name="post-detail"),
    path("portfolio/", PortfolioItemListView.as_view(), name="portfolio-list"),
    path("pages/<slug:slug>/", PageDetailView.as_view(), name="page-detail"),
    path("enquiries/", EnquiryCreateView.as_view(), name="enquiry-create"),
]
