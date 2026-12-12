"""File upload validators protecting media storage and image decoders."""
from pathlib import Path

from django.core.exceptions import ValidationError
from PIL import Image, UnidentifiedImageError

ALLOWED_IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024  # 5 MB


def validate_uploaded_image(file_obj) -> None:
    """Ensure uploaded images are valid raster formats within strict size limits."""
    if not file_obj:
        return

    if file_obj.size > MAX_IMAGE_SIZE_BYTES:
        raise ValidationError("Image file size must not exceed 5 MB.")

    ext = Path(file_obj.name).suffix.lower()
    if ext not in ALLOWED_IMAGE_EXTENSIONS:
        raise ValidationError(
            "Unsupported image format. Allowed formats: JPG, JPEG, PNG, WEBP."
        )

    pos = file_obj.tell()
    try:
        img = Image.open(file_obj)
        img.verify()
    except (UnidentifiedImageError, OSError) as exc:
        raise ValidationError("Uploaded file is not a valid image.") from exc
    finally:
        file_obj.seek(pos)
