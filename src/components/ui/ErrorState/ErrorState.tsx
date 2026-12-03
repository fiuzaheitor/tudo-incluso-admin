import { CircleAlert, RotateCw } from "lucide-react";
import Button from "@/components/ui/Button/Button";
import styles from "./ErrorState.module.scss";

export default function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className={styles.state}>
      <CircleAlert className={styles.icon} aria-hidden />
      <div>
        <p className={styles.title}>Não foi possível carregar os dados</p>
        <p className={styles.message}>{message}</p>
      </div>
      {onRetry && (
        <Button onClick={onRetry}>
          <RotateCw aria-hidden />
          Tentar de novo
        </Button>
      )}
    </div>
  );
}
