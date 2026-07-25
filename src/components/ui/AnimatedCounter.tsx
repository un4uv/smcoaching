"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"

type AnimatedCounterProps = {
  icon: LucideIcon
  value: string
  label: string
  delay?: number
}

export function AnimatedCounter({ icon: Icon, value, label, delay = 0 }: AnimatedCounterProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className="text-center"
    >
      <Icon className="w-6 h-6 mx-auto mb-2 text-primary" />
      <div className="text-2xl md:text-3xl font-heading font-bold text-white">{value}</div>
      <div className="text-xs text-paragraph mt-1">{label}</div>
    </motion.div>
  )
}
