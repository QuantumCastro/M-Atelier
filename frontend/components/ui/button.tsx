"use client";

import { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils/cn";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  fullWidth?: boolean;
};

export function Button({
  className,
  variant = "primary",
  fullWidth = false,
  type = "button",
  ...props
}: ButtonProps) {
  const base =
    "rounded-full px-6 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring";
  const variants: Record<typeof variant, string> = {
    primary: "bg-brand text-white hover:bg-brand/90 focus-visible:ring-brand/40",
    secondary: "bg-surface text-foreground hover:bg-surface/80 focus-visible:ring-brand/30",
    ghost: "bg-transparent text-foreground hover:bg-surface focus-visible:ring-brand/30",
  };

  return (
    <button
      type={type}
      className={cn(base, variants[variant], fullWidth && "w-full justify-center", className)}
      {...props}
    />
  );
}

