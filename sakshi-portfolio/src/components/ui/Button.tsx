"use client";

import Link from "next/link";
import { cn } from "@/src/lib/utils";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: Variant;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-[var(--on-accent)] shadow-soft transition hover:-translate-y-0.5 hover:shadow-xl",
  secondary:
    "border border-[var(--border)] bg-[var(--glass)] text-[var(--text)] shadow-soft transition hover:border-[var(--primary)] hover:bg-[var(--surface)]",
  ghost:
    "text-[var(--text)] bg-transparent border border-transparent hover:bg-[var(--surface)] transition",
};

export function Button({ href, variant = "primary", className, children, ...props }: ButtonProps) {
  const styles = cn(
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-all hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]/40",
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={styles} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}
