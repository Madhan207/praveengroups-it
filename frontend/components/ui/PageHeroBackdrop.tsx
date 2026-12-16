import React from "react";
import Image from "next/image";

interface PageHeroBackdropProps {
  imageSrc: string;
  alt?: string;
  priority?: boolean;
}

export function PageHeroBackdrop({
  imageSrc,
  alt = "Praveen Groups corporate backdrop",
  priority = true,
}: PageHeroBackdropProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <Image
        src={imageSrc}
        alt={alt}
        fill
        sizes="100vw"
        quality={75}
        priority={priority}
        className="object-cover object-center opacity-95"
      />
      {/* Light directional scrim only behind text so natural photography stays clearly visible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(95deg, rgba(7, 20, 38, 0.78) 0%, rgba(7, 20, 38, 0.42) 52%, rgba(7, 20, 38, 0.14) 100%)",
        }}
      />
    </div>
  );
}
