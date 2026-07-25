import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"

type GradientButtonProps = {
  children: React.ReactNode
  href?: string
  className?: string
  showArrow?: boolean
  variant?: "primary" | "glass"
  onClick?: () => void
}

export function GradientButton({
  children,
  href,
  className,
  showArrow = true,
  variant = "primary",
  onClick,
}: GradientButtonProps) {
  const base =
    "group relative inline-flex items-center gap-2 px-8 py-4 text-base font-medium text-white rounded-full overflow-hidden transition-all duration-300"

  const variants = {
    primary:
      "bg-gradient-to-r from-primary to-secondary hover:shadow-[0_0_40px_rgba(139,92,246,0.3)]",
    glass:
      "glass hover:bg-white/10 hover:border-primary/30",
  }

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <ArrowRight
          size={18}
          className="relative z-10 group-hover:translate-x-1 transition-transform"
        />
      )}
      {variant === "primary" && (
        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
      )}
      {variant === "glass" && (
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      )}
    </>
  )

  if (href) {
    return (
      <a href={href} className={cn(base, variants[variant], className)}>
        {content}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={cn(base, variants[variant], className)}>
      {content}
    </button>
  )
}
