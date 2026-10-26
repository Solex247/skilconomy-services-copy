"use client";

import * as React from "react";
import Image from "next/image";

export interface SkilconomyLogoProps {
  className?: string;
  size?: number;
  src?: string;
  alt?: string;
}

export function SkilconomyLogo({
  className = "h-8 w-8",
  size = 34,
  src = "/logo.png",
  alt = "Skilconomy Logo",
}: SkilconomyLogoProps) {
  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={size}
        height={size}
        priority
        className="h-full w-full object-contain"
      />
    </div>
  );
}