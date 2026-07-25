import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type IconBoxProps = {
  icon: LucideIcon
  className?: string
  size?: "sm" | "md" | "lg"
}

const sizes = {
  sm: "w-10 h-10",
  md: "w-12 h-12",
  lg: "w-14 h-14",
}

const iconSizes = {
  sm: "w-5 h-5",
  md: "w-6 h-6",
  lg: "w-7 h-7",
}

export function IconBox({ icon: Icon, className, size = "md" }: IconBoxProps) {
  return (
    <div
      className={cn(
        "rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center",
        sizes[size],
        className
      )}
    >
      <Icon className={cn("text-primary", iconSizes[size])} />
    </div>
  )
}
