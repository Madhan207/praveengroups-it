"""Root URL configuration for Praveen Groups backend."""
import os

from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

admin.site.site_header = "Praveen Groups of Companies — Corporate CMS"
admin.site.site_title = "Praveen Groups Admin"
admin.site.index_title = "Corporate Content & Enquiry Management"

ADMIN_PATH = os.environ.get("DJANGO_ADMIN_URL", "admin/").lstrip("/")
if not ADMIN_PATH.endswith("/"):
    ADMIN_PATH += "/"

urlpatterns = [
    path(ADMIN_PATH, admin.site.urls),
    path("api/v1/", include("apps.core.api_urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
