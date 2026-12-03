import { Star } from "lucide-react";
import styles from "./Stars.module.scss";

export default function Stars({ rating }: { rating: number }) {
  return (
    <span className={styles.stars}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={n <= rating ? styles.filled : styles.empty} aria-hidden />
      ))}
      <span className="srOnly">Nota {rating} de 5</span>
    </span>
  );
}
