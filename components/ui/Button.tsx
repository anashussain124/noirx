import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap text-sm font-medium tracking-widest uppercase transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-noir text-cream hover:bg-gold hover:text-noir border border-transparent dark:bg-cream dark:text-noir dark:hover:bg-gold dark:hover:text-noir",
        outline: "border border-noir bg-transparent hover:bg-noir hover:text-cream dark:border-cream dark:hover:bg-cream dark:hover:text-noir",
        ghost: "hover:text-gold bg-transparent",
        gold: "bg-gold text-noir hover:bg-noir hover:text-cream dark:hover:bg-cream dark:hover:text-noir",
      },
      size: {
        default: "h-12 px-8 py-3",
        sm: "h-10 px-6 text-xs",
        lg: "h-14 px-10 text-base",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    // Basic implementation since we aren't using Radix Slot directly for asChild in this simple setup
    return (
      <button
        className={buttonVariants({ variant, size, className })}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
