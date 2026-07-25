"use client"

import { SectionHeading } from "@/components/ui/SectionHeading"
import { GlassCard } from "@/components/ui/GlassCard"
import { IconBox } from "@/components/ui/IconBox"
import { GradientBg } from "@/components/effects/GradientBg"
import { reasons } from "@/data/site"

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-padding relative">
      <GradientBg position="top" />

      <div className="container-premium relative z-10">
        <SectionHeading
          label="Why Choose Us"
          title={<>Why SM Coaching Is Your <span className="text-gradient-primary">Best Choice</span></>}
          desc="If you are looking for the best COMMERCE CLASSES, 1-12th COACHING near you then you are at the right place."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((reason, i) => (
            <GlassCard key={reason.title} delay={i * 0.08} className="p-6 group">
              <IconBox icon={reason.icon} size="sm" className="mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-lg font-heading font-semibold text-white mb-2">
                {reason.title}
              </h3>
              <p className="text-sm text-paragraph leading-relaxed">{reason.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
