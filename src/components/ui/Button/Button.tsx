import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cx } from "@/utils/classNames";
import styles from "./Button.module.scss";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "icon" | "iconDanger";
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; href?: undefined };
type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; href: string };

export default function Button({ variant = "secondary", className, ...props }: ButtonProps | LinkProps) {
  const classes = cx(styles.button, styles[variant], className);
  if (props.href !== undefined) {
    const { href, ...rest } = props;
    return /^(https?:|mailto:)/.test(href) ? (
      <a href={href} className={classes} {...rest} />
    ) : (
      <Link href={href} className={classes} {...rest} />
    );
  }
  return <button type="button" className={classes} {...props} />;
}
