"use client";

import Image from "next/image";
import { useState } from "react";
import { imageSizes, profile } from "@/lib/content";

export function Photo({ file, alt, className = "", priority = false }: {
  file: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const [width, height] = imageSizes[file];

  if (failed) {
    return (
      <div className={`grid min-h-28 place-items-center bg-soft p-4 text-center text-sm text-ink ${className}`}>
        {alt} · Image unavailable
      </div>
    );
  }

  const autoHeight = className.includes("h-[") || className.includes("h-full") ? "" : "h-auto";
  const autoWidth = file === profile.portrait && !className.includes("w-[") ? "w-auto" : "";

  return (
    <Image
      src={`/assets/${file}`}
      alt={alt}
      width={width}
      height={height}
      sizes="(max-width: 767px) 89vw, 650px"
      className={`${className} ${autoHeight} ${autoWidth}`}
      loading={priority ? "eager" : "lazy"}
      onError={() => setFailed(true)}
    />
  );
}
