import styles from "./Skeleton.module.scss";

export default function Skeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div role="status" className={styles.skeleton}>
      <span className="srOnly">Carregando…</span>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className={styles.row} />
      ))}
    </div>
  );
}
