"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { milestones } from "@/data/reviews"

export default function JourneyTimeline() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="container-premium">
        <SectionHeading
          label="Our Journey"
          title={<>Milestones of <span className="text-gradient-primary">Excellence</span></>}
          desc="From a vision to a thriving institution — every year has been a step toward redefining quality education."
        />

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-secondary to-primary/20 md:-translate-x-px" />

          {milestones.map((item, i) => {
            const isLeft = i % 2 === 0
            return (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex items-start gap-6 mb-10 md:mb-14 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div
                  className={`flex-1 ${isLeft ? "md:text-right md:pr-10" : "md:text-left md:pl-10"}`}
                >
                  <div className="glass rounded-2xl p-6 glass-hover inline-block max-w-md">
                    <span className="text-xs text-primary font-mono font-bold tracking-wider">
                      {item.year}
                    </span>
                    <h3 className="text-lg font-heading font-semibold text-white mt-1 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-paragraph leading-relaxed">{item.desc}</p>
                  </div>
                </div>

                <div className="relative z-10 flex-shrink-0 hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                  <item.icon className="w-4 h-4 text-white" />
                </div>

                <div className="relative z-10 flex-shrink-0 flex md:hidden items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                  <item.icon className="w-4 h-4 text-white" />
                </div>

                <div className="flex-1 hidden md:block" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
