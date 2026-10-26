import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer select-none",
  {
    variants: {
      variant: {
        /* Primary — indigo fill */
        default:
          "bg-[var(--color-brand-primary)] text-white shadow-sm hover:bg-[var(--color-brand-primary-hover)] active:bg-[var(--color-brand-primary-active)] rounded-[var(--sk-radius-4)]",
        /* Secondary — teal fill */
        secondary:
          "bg-[var(--color-brand-secondary)] text-white shadow-sm hover:bg-[var(--color-brand-secondary-hover)] active:opacity-90 rounded-[var(--sk-radius-4)]",
        /* Outlined — indigo border */
        outline:
          "border border-[var(--color-brand-primary)] bg-transparent text-[var(--color-brand-primary)] hover:bg-[var(--color-brand-primary-muted)] active:opacity-90 rounded-[var(--sk-radius-4)]",
        /* Outlined teal */
        "outline-teal":
          "border border-[var(--color-brand-secondary)] bg-transparent text-[var(--color-brand-secondary)] hover:bg-[var(--color-brand-secondary-muted)] active:opacity-90 rounded-[var(--sk-radius-4)]",
        /* Ghost — no border, subtle bg on hover */
        ghost:
          "bg-transparent text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)] rounded-[var(--sk-radius-4)]",
        /* Ghost brand — ghost with brand colour text */
        "ghost-brand":
          "bg-transparent text-[var(--color-brand-primary)] hover:bg-[var(--color-brand-primary-muted)] rounded-[var(--sk-radius-4)]",
        /* Destructive */
        destructive:
          "bg-[var(--color-error)] text-white shadow-sm hover:opacity-90 active:opacity-80 rounded-[var(--sk-radius-4)]",
        /* Text link */
        link:
          "text-[var(--color-brand-primary)] underline-offset-4 hover:underline p-0 h-auto rounded-none",
      },
      size: {
        default: "h-9 px-4 py-2 text-sm",
        sm:      "h-8 px-3 text-xs rounded-[var(--sk-radius-4)]",
        lg:      "h-11 px-6 text-base rounded-[var(--sk-radius-8)]",
        xl:      "h-12 px-8 text-base rounded-[var(--sk-radius-8)]",
        icon:    "h-9 w-9 rounded-[var(--sk-radius-4)]",
        "icon-sm":"h-8 w-8 rounded-[var(--sk-radius-4)]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
