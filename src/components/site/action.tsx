import { cva, type VariantProps } from "class-variance-authority";
import { Link } from "@tanstack/react-router";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const actionVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-primary text-primary-foreground shadow-soft hover:-translate-y-0.5 hover:shadow-lift",
        outline:
          "border border-border bg-background text-foreground hover:border-primary hover:text-primary-deep hover:-translate-y-0.5",
        soft: "bg-primary-soft text-primary-deep hover:bg-primary hover:text-primary-foreground",
        ghost: "text-primary-deep hover:bg-primary-soft",
        onDark:
          "bg-background text-primary-deep shadow-soft hover:-translate-y-0.5 hover:shadow-lift",
        outlineOnDark:
          "border border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10",
      },
      size: {
        sm: "h-10 px-5 text-sm",
        md: "h-12 px-7 text-sm",
        lg: "h-14 px-8 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ActionProps = VariantProps<typeof actionVariants>;

export function ActionLink({
  variant,
  size,
  className,
  ...props
}: ComponentProps<typeof Link> & ActionProps) {
  return <Link className={cn(actionVariants({ variant, size }), className)} {...props} />;
}

export function ActionAnchor({
  variant,
  size,
  className,
  ...props
}: ComponentProps<"a"> & ActionProps) {
  return <a className={cn(actionVariants({ variant, size }), className)} {...props} />;
}

export function ActionButton({
  variant,
  size,
  className,
  ...props
}: ComponentProps<"button"> & ActionProps) {
  return (
    <button className={cn(actionVariants({ variant, size }), className)} {...props} />
  );
}
