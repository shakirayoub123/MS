import Image from "next/image";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import s from "./Button.module.css";

type Icon = "play" | "arrow";

type Props = {
  children: ReactNode;
  /** primary = navy→blue gradient pill · soft = frosted white pill */
  variant?: "primary" | "soft";
  size?: "sm" | "md";
  /** Round photo on the right (primary only). `true` = founder photo, or pass an image path. Off by default. */
  avatar?: string | boolean;
  /** Leading icon (defaults to "play" on soft buttons). Pass `null` for none. */
  icon?: Icon | null;
  className?: string;
} & (
  | { href: string; type?: never; onClick?: never; disabled?: never }
  | ({ href?: undefined } & Pick<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onClick" | "disabled">)
);

const FOUNDER = "/images/team/founder.jpg";

function IconSvg({ name }: { name: Icon }) {
  return name === "play" ? (
    <svg className={s.icon} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" />
    </svg>
  ) : (
    <svg className={cn(s.icon, s.arrow)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/**
 * The site's button.
 *   <Button href="/contact">Schedule a call</Button>            // gradient
 *   <Button href="/contact" avatar>Schedule a call</Button>     // gradient + photo
 *   <Button href="/work" variant="soft">View Our Work</Button>  // frosted + play icon
 *   <Button type="submit">Subscribe</Button>                     // form button
 * Internal links use <Link>; external links open in a new tab.
 */
export default function Button(props: Props) {
  const { children, variant = "primary", size = "md", className } = props;
  const avatar = props.avatar === true ? FOUNDER : props.avatar || false;
  const icon = props.icon === undefined ? (variant === "soft" ? "play" : null) : props.icon;

  const cls = cn(
    s.btn,
    variant === "primary" ? s.primary : s.soft,
    size === "sm" && s.sm,
    variant === "primary" && !avatar && s.noAvatar,
    className,
  );
  const inner = (
    <>
      {icon && <IconSvg name={icon} />}
      {children}
      {variant === "primary" && avatar && (
        <span className={s.avatar} aria-hidden>
          <Image src={avatar} alt="" width={72} height={72} />
        </span>
      )}
    </>
  );

  if (props.href === undefined)
    return (
      <button type={props.type ?? "button"} onClick={props.onClick} disabled={props.disabled} className={cls}>
        {inner}
      </button>
    );

  const href = props.href;
  return href.startsWith("/") || href.startsWith("#") ? (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  );
}
