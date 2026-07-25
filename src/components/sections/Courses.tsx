"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { GlassCard } from "@/components/ui/GlassCard"
import { IconBox } from "@/components/ui/IconBox"
import { cn } from "@/lib/utils"
import { courses } from "@/data/courses"
import { k12Classes } from "@/data/k12"
import { commerceCourses } from "@/data/commerce"
import { graduateCourses } from "@/data/graduate"
import { jeeNeetCourses } from "@/data/jee-neet"
import { govtExamCourses } from "@/data/govt-exams"
import type { K12Class } from "@/types"

const tabs = [
  "1-12th Coaching",
  "Commerce",
  "Graduate",
  "JEE / NEET",
  "Govt Exams",
]

function CardGrid({ items }: { items: K12Class[] }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {items.map((cls, i) => (
        <motion.div
          key={cls.class}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
          className="glass rounded-2xl p-5 glass-hover group relative overflow-hidden flex flex-col mx-auto w-full max-w-[300px] min-h-[320px]"
        >
          {cls.icon && (
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
              <cls.icon className="w-5 h-5 text-primary" />
            </div>
          )}

          <h3 className="text-base font-heading font-semibold text-white mb-1">
            {cls.class}
          </h3>
          <span className="text-[11px] font-medium bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-1">{cls.title}</span>
          <p className="text-xs text-paragraph leading-relaxed mb-3 line-clamp-2">{cls.desc}</p>

          <div className="flex items-center gap-2 text-[11px] text-paragraph mb-3 flex-wrap">
            <span className="px-2 py-0.5 rounded-full glass">{cls.duration}</span>
            <span className="px-2 py-0.5 rounded-full glass">{cls.prerequisite}</span>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {cls.subjects.map((s) => (
              <span key={s} className="px-2 py-0.5 text-[10px] rounded-md bg-white/5 text-paragraph">
                {s}
              </span>
            ))}
          </div>

          <div className="mt-auto">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-secondary transition-colors group/link"
            >
              Enroll Now
              <ArrowRight size={12} className="group-hover/link:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default function Courses() {
  const [activeTab, setActiveTab] = useState("1-12th Coaching")

  return (
    <section id="courses" className="section-padding relative">
      <div className="container-premium">
        <SectionHeading
          label="Our Programs"
          title={<>Explore Our <span className="text-gradient-primary">Courses</span></>}
          desc="Comprehensive programs from Class 1 to Graduate level, Commerce specialization, and competitive exam preparation."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "relative px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300",
                activeTab === tab
                  ? "text-white bg-gradient-to-r from-primary to-secondary shadow-[0_0_20px_rgba(139,92,246,0.2)]"
                  : "text-paragraph glass hover:text-white hover:bg-white/10"
              )}
            >
              {tab}
            </button>
          ))}
        </motion.div>

        {activeTab === "1-12th Coaching" ? (
          <CardGrid items={k12Classes} />
        ) : activeTab === "Commerce" ? (
          <CardGrid items={commerceCourses} />
        ) : activeTab === "Graduate" ? (
          <CardGrid items={graduateCourses} />
        ) : activeTab === "JEE / NEET" ? (
          <CardGrid items={jeeNeetCourses} />
        ) : activeTab === "Govt Exams" ? (
          <CardGrid items={govtExamCourses} />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {courses.map((course, i) => (
              <GlassCard key={course.title} delay={i * 0.08} className="p-6 group relative overflow-hidden">
                <div className="absolute top-0 right-0 px-3 py-1 text-[10px] font-medium text-white rounded-bl-xl rounded-tr-2xl bg-gradient-to-r from-primary/80 to-secondary/80">
                  {course.tag}
                </div>
                <IconBox icon={course.icon} size="sm" className="mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-lg font-heading font-semibold text-white mb-2">
                  {course.title}
                </h3>
                <p className="text-sm text-paragraph leading-relaxed">{course.desc}</p>
              </GlassCard>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
