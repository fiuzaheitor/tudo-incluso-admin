import Image from "next/image";
import styles from "./Logo.module.scss";

export default function Logo({ compact, markSize = 32 }: { compact?: boolean; markSize?: number }) {
  return (
    <span className={styles.logo}>
      <Image
        src="/brand/marca.png"
        alt=""
        width={160}
        height={160}
        loading="eager"
        className={styles.mark}
        style={{ width: markSize, height: markSize }}
      />
      {!compact && (
        <span className={styles.wordmark}>
          <Image
            src="/brand/letreiro.png"
            alt="Tudo Incluso Store"
            width={753}
            height={85}
            loading="eager"
            className={styles.lettering}
          />
          <span className={styles.pill}>Admin</span>
        </span>
      )}
    </span>
  );
}
