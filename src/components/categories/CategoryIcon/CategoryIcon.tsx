import { CircleHelp } from "lucide-react";
import { DynamicIcon, iconNames, type IconName } from "lucide-react/dynamic";
import styles from "./CategoryIcon.module.scss";

export const isIconName = (name: string): name is IconName => (iconNames as string[]).includes(name);

export default function CategoryIcon({ name, size = 16 }: { name: string; size?: number }) {
  return (
    <span className={styles.icon} style={{ width: size, height: size }} aria-hidden>
      {isIconName(name) ? <DynamicIcon key={name} name={name} className={styles.svg} /> : <CircleHelp className={styles.unknown} />}
    </span>
  );
}
