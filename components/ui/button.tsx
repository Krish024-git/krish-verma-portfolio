import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({ className, variant = "primary", ...props }: Props) {
  return (
    <button
      className={cn(
        "focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition duration-300 disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-primary text-white shadow-glow hover:-translate-y-0.5 hover:brightness-110",
        variant === "secondary" && "glass text-foreground hover:-translate-y-0.5 hover:border-primary/50",
        variant === "ghost" && "hover:bg-foreground/10",
        className
      )}
      {...props}
    />
  );
}
