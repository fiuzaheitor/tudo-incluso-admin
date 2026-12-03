import { CircleAlert } from "lucide-react";
import styles from "./FormError.module.scss";

export default function FormError({ message }: { message: string }) {
  if (!message) return null;
  return (
    <p role="alert" className={styles.error}>
      <CircleAlert aria-hidden />
      {message}
    </p>
  );
}
