import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "outline";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-claw-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-950 disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-claw-600 text-white hover:bg-claw-500 active:bg-claw-700":
              variant === "primary",
            "bg-surface-800 text-surface-200 hover:bg-surface-700 active:bg-surface-800":
              variant === "secondary",
            "text-surface-400 hover:text-surface-200 hover:bg-surface-800/50":
              variant === "ghost",
            "bg-red-600/10 text-red-400 border border-red-600/20 hover:bg-red-600/20":
              variant === "danger",
            "border border-surface-700 text-surface-300 hover:bg-surface-800 hover:text-surface-100":
              variant === "outline",
          },
          {
            "h-8 px-3 text-sm": size === "sm",
            "h-10 px-4 text-sm": size === "md",
            "h-12 px-6 text-base": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
