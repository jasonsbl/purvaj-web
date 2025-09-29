import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 touch-target",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        hero: "bg-secondary text-secondary-foreground border border-primary/20 shadow-sm hover:bg-accent focus-visible:ring-primary",
        saffron: "bg-[hsl(var(--accent-saffron))] text-white hover:bg-[#D2641F] shadow-[inset_0_-2px_4px_rgba(0,0,0,0.2)] hover:shadow-lg hover:scale-[1.02] transition-all duration-200",
        saffronHero: "bg-gradient-to-b from-[hsl(var(--accent-saffron))] to-[#D2641F] text-white hover:from-[#D2641F] hover:to-[#B8571A] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),inset_0_-2px_4px_rgba(0,0,0,0.3)] hover:shadow-xl hover:scale-[1.03] transition-all duration-200",
        saffronOutline: "border-2 border-[hsl(var(--accent-saffron))] text-[hsl(var(--accent-saffron))] bg-transparent hover:bg-[hsl(var(--accent-saffron))] hover:text-white hover:scale-[1.02] transition-all duration-200",
        saffronLight: "bg-[hsl(42_68%_85%)] text-black hover:bg-[hsl(var(--accent-saffron))] hover:text-white hover:scale-[1.02] transition-all duration-200",
        earthy: "bg-[hsl(var(--rich-brown))] text-white hover:bg-[hsl(var(--rich-brown))]/90 shadow-inner hover:shadow-lg hover:scale-[1.02] transition-all duration-200",
        outlined: "border-2 border-[hsl(var(--soft-white))] text-[hsl(var(--soft-white))] bg-transparent hover:bg-[hsl(var(--rich-brown))]/20 hover:border-[hsl(var(--rich-brown))]/40 hover:scale-[1.02] transition-all duration-200",
        navPrimary: "bg-[hsl(var(--rich-brown))] text-white hover:bg-[hsl(var(--rich-brown))]/90 transition-all duration-200",
      },
      size: {
        default: "h-11 px-4 py-2", // Increased from h-10 to meet 44px minimum
        sm: "h-10 px-3", // Increased from h-9 to meet 44px minimum  
        lg: "h-12 px-8", // Increased from h-11 for better touch target
        icon: "h-11 w-11", // Increased from h-10 w-10 to meet 44px minimum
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
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
