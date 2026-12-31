import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/88",
        accent: "bg-[#22bccf] text-[#04121c] hover:bg-[#4ccfde]",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/70",
        outline: "border border-input bg-background text-foreground hover:border-foreground/40 hover:bg-accent",
        ghost: "text-foreground hover:bg-accent hover:text-accent-foreground",
        link: "h-auto! p-0! text-foreground underline underline-offset-4 hover:text-teal",
        destructive: "border border-destructive/50 text-destructive hover:bg-destructive/8",
        whatsapp: "border border-input bg-background text-foreground hover:bg-accent [&_svg]:text-[#128c4a]",
      },
      size: { default: "h-10 px-5", sm: "h-9 px-3.5", lg: "h-12 px-7 text-base", icon: "size-10" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export function Button({ className, variant, size, asChild, ...props }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...(!asChild && !props.type ? { type: "button" } : {})}
      {...props}
    />
  );
}
