"use client"

import { motion } from "framer-motion"
import type { SectionHeadingProps } from "@/types"

export function SectionHeading({ label, title, desc }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="text-center mb-16"
    >
      <span className="text-xs text-primary tracking-[0.2em] uppercase font-medium">
        {label}
      </span>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mt-4 mb-6">
        {title}
      </h2>
      <p className="text-paragraph text-lg max-w-2xl mx-auto leading-relaxed">
        {desc}
      </p>
    </motion.div>
  )
}
