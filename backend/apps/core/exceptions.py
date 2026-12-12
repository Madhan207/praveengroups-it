"""Custom DRF exception handler preventing internal trace leaks."""
import logging

from django.db import DatabaseError
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import exception_handler

logger = logging.getLogger(__name__)


def custom_exception_handler(exc: Exception, context: dict) -> Response | None:
    response = exception_handler(exc, context)

    if response is not None:
        return response

    if isinstance(exc, DatabaseError):
        logger.error("Database operation failed cleanly: %s", exc.__class__.__name__)
        return Response(
            {
                "detail": "The service is temporarily busy. Please try again in a moment.",
            },
            status=status.HTTP_503_SERVICE_UNAVAILABLE,
        )

    logger.error("Unhandled API exception: %s", exc.__class__.__name__)
    return Response(
        {
            "detail": "An unexpected error occurred while processing your request.",
        },
        status=status.HTTP_500_INTERNAL_SERVER_ERROR,
    )
