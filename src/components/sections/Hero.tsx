"use client"

import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"
import { MouseGlow } from "@/components/effects/MouseGlow"
import { AuroraBackground } from "@/components/effects/AuroraBackground"
import { FloatingOrbs } from "@/components/effects/FloatingOrbs"
import { GradientButton } from "@/components/ui/GradientButton"
import { CountUp } from "@/components/ui/CountUp"
import { stats } from "@/data/site"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <MouseGlow />
      <AuroraBackground />
      <FloatingOrbs />

      <div className="relative z-10 container-premium px-6 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          >
            <Sparkles size={14} className="text-primary" />
            <span className="text-xs text-paragraph tracking-wider uppercase font-medium">
              Premium Coaching Since 2020
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-bold leading-[1.05] tracking-tight mb-6"
          >
            <span className="text-gradient">SM</span>
            <br />
            <span className="text-white">COACHING</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-paragraph max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Empowering students with academic mastery and cutting-edge computer skills.
            Join SM Coaching Academic & Computer — where potential meets opportunity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <GradientButton href="#courses">Explore Programs</GradientButton>
            <GradientButton href="#why-choose-us" variant="glass">Learn More</GradientButton>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-8 max-w-2xl mx-auto">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <div className="text-2xl md:text-3xl font-heading font-bold text-white">
                  <CountUp value={stat.value} delay={i * 0.12} />
                </div>
                <div className="text-xs text-paragraph mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg to-transparent pointer-events-none" />
    </section>
  )
}
