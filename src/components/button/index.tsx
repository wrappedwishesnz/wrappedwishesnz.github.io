import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { SectionLink } from "../SectionLink";
import styles from "./button.module.scss";

type SharedProps = {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "light";
  size?: "default" | "small";
  fullWidth?: boolean;
};

type LinkButtonProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string };
type NativeButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

export function Button({
  children,
  className,
  variant = "primary",
  size = "default",
  fullWidth = false,
  ...props
}: ButtonProps) {
  const buttonClassName = [
    styles.button,
    styles[variant],
    size === "small" ? styles.small : "",
    fullWidth ? styles.fullWidth : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in props && props.href) {
    const { href, ...anchorProps } = props;
    const Anchor =
      href.startsWith("#") || href.startsWith("/#") ? SectionLink : Link;
    return (
      <Anchor href={href} className={buttonClassName} {...anchorProps}>
        {children}
      </Anchor>
    );
  }

  const buttonProps = props as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button className={buttonClassName} {...buttonProps}>
      {children}
    </button>
  );
}
