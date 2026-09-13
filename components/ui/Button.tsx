import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "terracotta" | "forest";
  size?: "sm" | "md" | "lg";
  href?: string;
  isExternal?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      href,
      isExternal,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2";

    const variants = {
      primary:
        "bg-[#243e36] text-white hover:bg-[#182d27] active:scale-[0.99] focus-visible:outline-[#243e36]",
      secondary:
        "bg-[#edf4f0] text-[#243e36] hover:bg-[#d8e5df] active:scale-[0.99] focus-visible:outline-[#243e36]",
      terracotta:
        "bg-[#b86847] text-white hover:bg-[#a15536] shadow-sm active:scale-[0.99] focus-visible:outline-[#b86847]",
      forest:
        "bg-[#3c504a] text-white hover:bg-[#2e3e39] active:scale-[0.99] focus-visible:outline-[#3c504a]",
      outline:
        "border border-[#243e36]/30 text-[#243e36] hover:bg-[#243e36]/5 active:scale-[0.99] focus-visible:outline-[#243e36]",
      ghost:
        "text-[#243e36] hover:bg-[#243e36]/10 active:scale-[0.99] focus-visible:outline-[#243e36]",
    };

    const sizes = {
      sm: "text-xs px-3.5 py-2 rounded-full tracking-wide",
      md: "text-sm px-6 py-3 rounded-full tracking-wide",
      lg: "text-base px-8 py-3.5 rounded-full tracking-wide font-semibold",
    };

    const combinedClassName = cn(baseStyles, variants[variant], sizes[size], className);

    if (href) {
      if (isExternal) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={combinedClassName}
          >
            {children}
          </a>
        );
      }
      return (
        <Link href={href} className={combinedClassName}>
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} className={combinedClassName} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
