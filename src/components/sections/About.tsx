"use client"

import { SectionHeading } from "@/components/ui/SectionHeading"
import { GlassCard } from "@/components/ui/GlassCard"
import { IconBox } from "@/components/ui/IconBox"
import { values } from "@/data/site"

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-premium">
        <SectionHeading
          label="About Us"
          title="Empowering the Next Generation"
          desc="At SM Coaching Academic & Computer, founded by Ritik Shukla, we believe in nurturing young minds with a perfect blend of academic rigor and technological expertise."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {values.map((value, i) => (
            <GlassCard key={value.title} delay={i * 0.1} className="p-8">
              <IconBox icon={value.icon} size="md" className="mb-5" />
              <h3 className="text-xl font-heading font-semibold text-white mb-3">
                {value.title}
              </h3>
              <p className="text-paragraph leading-relaxed">{value.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
