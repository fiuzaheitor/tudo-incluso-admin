import Logo from "@/components/layout/Logo/Logo";
import Button from "@/components/ui/Button/Button";
import styles from "./NotFound.module.scss";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <Logo compact markSize={40} />
      <div>
        <h1 className={styles.title}>Página não encontrada</h1>
        <p className={styles.text}>O endereço não existe no painel. Confira o link ou volte para a visão geral.</p>
      </div>
      <Button href="/">Ir para a visão geral</Button>
    </main>
  );
}
