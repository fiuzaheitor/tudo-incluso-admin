"use client";

import { ImageOff } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { cx } from "@/utils/classNames";
import { imageSrc } from "@/utils/store";
import { isImageUrl } from "@/utils/validation";
import styles from "./Thumb.module.scss";

export default function Thumb({ src, alt = "", className, eager }: { src: string; alt?: string; className?: string; eager?: boolean }) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const show = isImageUrl(src) && failedSrc !== src;
  return (
    <span className={cx(styles.thumb, !className && styles.small, className)}>
      {show ? (
        <Image
          src={imageSrc(src.trim())}
          alt={alt}
          fill
          sizes="320px"
          unoptimized
          loading={eager ? "eager" : undefined}
          className={styles.image}
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <ImageOff className={styles.placeholder} aria-hidden />
      )}
    </span>
  );
}
