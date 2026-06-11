"use client";

import Image from "next/image";
import { useState } from "react";

interface Props {
  src: string;
  alt: string;
}

export function PhotoWithFallback({ src, alt }: Props) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className="absolute inset-0 flex items-center justify-center text-5xl font-semibold select-none"
        style={{
          backgroundColor: "var(--accent)",
          color: "var(--accent-fg)",
          fontFamily: "var(--font-fraunces)",
        }}
        aria-label={alt}
      >
        MD
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className="object-cover"
      priority
      onError={() => setError(true)}
    />
  );
}
