"use client";

import { useState } from "react";

interface CharacterImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function CharacterImage({ src, alt, className = "" }: CharacterImageProps) {
  const [imageSrc, setImageSrc] = useState(src);

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      onError={() => {
        setImageSrc(
          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect width='200' height='200' fill='%23ddd'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='24' fill='%23999'%3E%3F%3C/text%3E%3C/svg%3E"
        );
      }}
    />
  );
}
