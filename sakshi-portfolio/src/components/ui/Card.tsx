import { cn } from "@/src/lib/utils";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return <div className={cn("glass rounded-[28px] border border-white/80 p-6", className)}>{children}</div>;
}
