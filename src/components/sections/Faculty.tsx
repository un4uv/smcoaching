"use client"

import { motion } from "framer-motion"
import { Quote, Clock, Users, Award, Briefcase, GraduationCap } from "lucide-react"
import { GradientBg } from "@/components/effects/GradientBg"
import { GlassCard } from "@/components/ui/GlassCard"

const stats = [
  { icon: Clock, value: "10+", label: "Years Experience" },
  { icon: Users, value: "1000+", label: "Students Taught" },
  { icon: Award, value: "BSc+MSc", label: "Qualification" },
  { icon: Briefcase, value: "Govt Job", label: "Qualified" },
]

export default function Faculty() {
  return (
    <section id="faculty" className="section-padding relative overflow-hidden">
      <GradientBg position="bottom" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 60%)",
          filter: "blur(60px)",
        }}
      />

      <div className="container-premium relative z-10">
        <div className="grid lg:grid-cols-5 gap-24 items-center mb-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2"
          >
            <div className="glass rounded-3xl p-12 md:p-16 text-center group relative min-h-[580px] flex items-center max-w-md mx-auto">
              <div
                className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, rgba(139,92,246,0.1), rgba(96,165,250,0.05))",
                }}
              />
              <div
                className="absolute -inset-[2px] rounded-3xl -z-10 opacity-50 group-hover:opacity-80 transition-opacity duration-700"
                style={{
                  background: "linear-gradient(135deg, rgba(139,92,246,0.3), rgba(96,165,250,0.1), transparent)",
                  filter: "blur(8px)",
                }}
              />
              <div className="relative z-10 w-full">
                <div className="w-28 h-28 mx-auto rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6 ring-4 ring-primary/20 group-hover:ring-primary/40 transition-all duration-500 shadow-[0_0_30px_rgba(139,92,246,0.2)]">
                  <GraduationCap className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-3xl font-heading font-bold text-white mb-3">Ritik Shukla</h3>
                <div className="flex flex-wrap justify-center gap-3 mb-5">
                  <span className="px-4 py-1.5 rounded-full glass text-xs text-primary font-medium">BSc + MSc</span>
                  <span className="px-4 py-1.5 rounded-full glass text-xs text-primary font-medium">Govt Job Selected</span>
                  <span className="px-4 py-1.5 rounded-full glass text-xs text-primary font-medium">Head Faculty</span>
                </div>
                <p className="text-base text-paragraph leading-relaxed max-w-sm mx-auto">
                  10+ Years of Experience in Commerce &amp; 1-12th Education. Expert in Accountancy, Business Studies, and Economics.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3"
          >
            <div className="max-w-xl ml-auto">
            <span className="text-xs text-primary tracking-[0.2em] uppercase font-medium">
              Founder&apos;s Profile
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mt-3 mb-6 leading-[1.1]">
              Meet <span className="text-gradient-primary">Ritik Shukla</span>
            </h2>

            <p className="text-paragraph leading-relaxed mb-6">
              Ritik Shukla is the driving force behind SM Coaching Academic &amp; Computer. With BSc + MSc degrees and being a Government Job Selected professional, he brings both academic excellence and real-world exam expertise. With over 10 years of teaching experience, he has guided thousands of students from Class 1 to Graduate level.
            </p>

            <p className="text-paragraph leading-relaxed mb-8">
              His teaching philosophy centers on conceptual clarity, personalized attention, and exam-oriented preparation. Specializing in Commerce (Accountancy, Business Studies, Economics) and 1-12th coaching, he has helped students excel in CBSE board exams, JEE, NEET, SSC CGL, UPSC, CTET, and other competitive examinations.
            </p>

            <div className="relative pl-6 border-l-2 border-primary/50">
              <Quote className="absolute -left-3 -top-1 w-6 h-6 text-primary" />
              <p className="text-lg md:text-xl text-white/90 font-heading italic leading-relaxed">
                &ldquo;Every student has the potential to excel. The key is finding the right approach
                that unlocks their unique abilities and builds lasting confidence.&rdquo;
              </p>
              <p className="text-sm text-primary mt-3 font-medium">— Ritik Shukla</p>
            </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {stats.map((stat) => (
            <GlassCard key={stat.label} className="p-6 text-center group">
              <stat.icon className="w-6 h-6 mx-auto mb-3 text-primary group-hover:scale-110 transition-transform duration-300" />
              <div className="text-xl md:text-2xl font-heading font-bold text-white mb-1">{stat.value}</div>
              <div className="text-xs text-paragraph">{stat.label}</div>
            </GlassCard>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
