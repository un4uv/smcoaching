"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { fadeUpItem } from "@/lib/animations"

type GlassCardProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  as?: "div" | "button"
  onClick?: () => void
}

export function GlassCard({ children, className, delay = 0, as = "div", onClick }: GlassCardProps) {
  const Tag = as === "button" ? motion.button : motion.div

  return (
    <Tag
      variants={fadeUpItem}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-50px" }}
      custom={delay}
      onClick={onClick}
      className={cn(
        "glass rounded-2xl glass-hover",
        as === "button" && "cursor-pointer text-left",
        className
      )}
    >
      {children}
    </Tag>
  )
}
