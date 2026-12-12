"""Development settings for Praveen Groups Corporate Website."""
import os

from .base import *  # noqa: F403, F401

DEBUG = os.environ.get("DEBUG", "True").lower() == "true"

if not SECRET_KEY:  # noqa: F405
    SECRET_KEY = "django-insecure-local-dev-only-change-in-production"

ALLOWED_HOSTS = [
    h.strip()
    for h in os.environ.get("ALLOWED_HOSTS", "localhost,127.0.0.1").split(",")
    if h.strip()
]

USE_SQLITE_FALLBACK = os.environ.get("USE_SQLITE_FALLBACK", "False").lower() == "true"

if USE_SQLITE_FALLBACK:
    DATABASES = {
        "default": {
            "ENGINE": "django.db.backends.sqlite3",
            "NAME": BASE_DIR / "db.sqlite3",  # noqa: F405
        }
    }
else:
    DATABASES = {
        "default": {
            "ENGINE": "django.db.backends.postgresql",
            "NAME": os.environ.get("POSTGRES_DB", "praveengroups"),
            "USER": os.environ.get("POSTGRES_USER", "praveengroups_user"),
            "PASSWORD": os.environ.get("POSTGRES_PASSWORD", "praveengroups_dev_password"),
            "HOST": os.environ.get("POSTGRES_HOST", "localhost"),
            "PORT": os.environ.get("POSTGRES_PORT", "5432"),
        }
    }

CORS_ALLOWED_ORIGINS = [
    origin.strip()
    for origin in os.environ.get(
        "CORS_ALLOWED_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000"
    ).split(",")
    if origin.strip()
]

CSRF_TRUSTED_ORIGINS = [
    origin.strip()
    for origin in os.environ.get(
        "CSRF_TRUSTED_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000"
    ).split(",")
    if origin.strip()
]
