"""Production settings for Praveen Groups Corporate Website."""
import os
from urllib.parse import parse_qs, unquote, urlparse

from django.core.exceptions import ImproperlyConfigured

from .base import *  # noqa: F403, F401

DEBUG = False

if not SECRET_KEY or SECRET_KEY.startswith("replace-with"):  # noqa: F405
    raise ImproperlyConfigured("SECRET_KEY environment variable must be set in production.")

ALLOWED_HOSTS = [
    h.strip()
    for h in os.environ.get("ALLOWED_HOSTS", "praveengroups.in,www.praveengroups.in").split(",")
    if h.strip()
]

for platform_host_var in ("RENDER_EXTERNAL_HOSTNAME", "KOYEB_PUBLIC_DOMAIN"):
    platform_host = os.environ.get(platform_host_var, "").strip()
    if platform_host and platform_host not in ALLOWED_HOSTS:
        ALLOWED_HOSTS.append(platform_host)


def _build_postgres_config() -> dict:
    db_url = os.environ.get("DATABASE_URL", "").strip()
    if db_url:
        parsed = urlparse(db_url)
        query = parse_qs(parsed.query)
        host = parsed.hostname or "localhost"
        options: dict[str, str] = {"connect_timeout": "5"}
        sslmode = query.get("sslmode", [os.environ.get("POSTGRES_SSLMODE", "")])[0]
        if sslmode:
            options["sslmode"] = sslmode
        if (
            os.environ.get("USE_DB_STATEMENT_TIMEOUT", "False").lower() == "true"
            and "-pooler." not in host
        ):
            options["options"] = "-c statement_timeout=15000"

        return {
            "ENGINE": "django.db.backends.postgresql",
            "NAME": unquote(parsed.path.lstrip("/")),
            "USER": unquote(parsed.username or ""),
            "PASSWORD": unquote(parsed.password or ""),
            "HOST": host,
            "PORT": str(parsed.port or 5432),
            "CONN_MAX_AGE": 60,
            "CONN_HEALTH_CHECKS": True,
            "OPTIONS": options,
        }

    host = os.environ.get("POSTGRES_HOST", "localhost")
    options = {"connect_timeout": "5"}
    sslmode = os.environ.get("POSTGRES_SSLMODE", "").strip()
    if sslmode:
        options["sslmode"] = sslmode
    if (
        os.environ.get("USE_DB_STATEMENT_TIMEOUT", "True").lower() == "true"
        and "-pooler." not in host
    ):
        options["options"] = "-c statement_timeout=15000"

    return {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": os.environ["POSTGRES_DB"],
        "USER": os.environ["POSTGRES_USER"],
        "PASSWORD": os.environ["POSTGRES_PASSWORD"],
        "HOST": host,
        "PORT": os.environ.get("POSTGRES_PORT", "5432"),
        "CONN_MAX_AGE": 60,
        "CONN_HEALTH_CHECKS": True,
        "OPTIONS": options,
    }


DATABASES = {
    "default": _build_postgres_config(),
}

CORS_ALLOWED_ORIGINS = [
    origin.strip()
    for origin in os.environ.get("CORS_ALLOWED_ORIGINS", "https://praveengroups.in").split(",")
    if origin.strip()
]

CSRF_TRUSTED_ORIGINS = [
    origin.strip()
    for origin in os.environ.get("CSRF_TRUSTED_ORIGINS", "https://praveengroups.in").split(",")
    if origin.strip()
]

for platform_host_var in ("RENDER_EXTERNAL_HOSTNAME", "KOYEB_PUBLIC_DOMAIN"):
    platform_host = os.environ.get(platform_host_var, "").strip()
    if platform_host:
        https_origin = f"https://{platform_host}"
        if https_origin not in CSRF_TRUSTED_ORIGINS:
            CSRF_TRUSTED_ORIGINS.append(https_origin)

SECURE_SSL_REDIRECT = os.environ.get("SECURE_SSL_REDIRECT", "True").lower() == "true"
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
SECURE_HSTS_SECONDS = 31536000
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_HSTS_PRELOAD = True
STORAGES = {
    "default": {
        "BACKEND": "django.core.files.storage.FileSystemStorage",
    },
    "staticfiles": {
        "BACKEND": "whitenoise.storage.CompressedManifestStaticFilesStorage",
    },
}
