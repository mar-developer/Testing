import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-head font-bold text-sm transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // Solid coral accent — the primary CTA across the design.
        default:
          "bg-accent text-accent-ink shadow-[0_16px_30px_-14px_rgba(0,0,0,0.28)] hover:-translate-y-0.5",
        // Outlined / ghost pill used for secondary pricing + rail actions.
        outline:
          "border border-line-strong bg-transparent text-text hover:-translate-y-0.5",
        violet:
          "border border-violet-brd bg-transparent text-text hover:-translate-y-0.5",
        ghost: "bg-transparent text-text hover:bg-panel-hover",
        link: "text-heading underline-offset-4 hover:underline font-semibold",
      },
      size: {
        default: "px-6 py-3.5",
        sm: "px-4 py-2.5 text-[13px]",
        lg: "px-7 py-4 text-[15px]",
        pill: "px-6 py-3.5 rounded-full",
        icon: "h-[38px] w-[38px] rounded-[10px]",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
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
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
