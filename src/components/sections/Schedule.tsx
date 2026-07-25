"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Clock, Sun, CalendarDays, Calendar, MapPin } from "lucide-react"
import { IconBox } from "@/components/ui/IconBox"

const STORAGE_KEY = "admin_content"

function loadSchedule() {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!data.scheduleTitle) return null
    return data
  } catch { return null }
}

const defaultWeekly = [
  { day: "Monday - Friday", time: "7:00 AM - 8:00 PM", label: "Regular Classes" },
  { day: "Saturday", time: "7:00 AM - 6:00 PM", label: "Weekend Batches + Regular" },
  { day: "Sunday", time: "By Appointment", label: "Doubt Sessions / Special Classes" },
]

const defaultBatches = [
  { name: "Morning Batch", detail: "1-12th All Subjects", time: "7:00 AM - 9:00 AM" },
  { name: "Day Batch", detail: "Commerce / Graduate", time: "10:00 AM - 2:00 PM" },
  { name: "Evening Batch", detail: "1-12th + Competitive", time: "3:00 PM - 6:00 PM" },
  { name: "Weekend Batch", detail: "All Courses (Sat)", time: "9:00 AM - 5:00 PM" },
]

const weekIcons = [CalendarDays, Sun, Calendar]
const batchIcons = [Clock, Clock, Clock, Clock]

export default function Schedule() {
  const [schedule, setSchedule] = useState<any>(null)

  useEffect(() => {
    const s = loadSchedule()
    if (s) setSchedule(s)
  }, [])

  const s = schedule || {}
  const weekly = s.weekly || defaultWeekly
  const batches = s.batches || defaultBatches
  const location = s.location || "Gali No.12, Near Shiv Mandir Road, Wazirabad, Delhi - 110084"

  return (
    <section id="schedule" className="section-padding relative">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="text-xs text-primary tracking-[0.2em] uppercase font-medium">
            {s.scheduleSubtitle || "Class Timetable"}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mt-4 mb-6">
            <span className="text-gradient-primary">Schedule</span>
          </h2>
          <p className="text-paragraph text-lg max-w-2xl mx-auto leading-relaxed">
            {s.scheduleDesc || "Flexible batch timings designed to fit every student's schedule."}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="text-lg font-heading font-semibold text-white mb-6">Weekly Schedule</h3>
            <div className="space-y-4">
              {weekly.map((item: any, i: number) => {
                const Icon = weekIcons[i] || CalendarDays
                return (
                  <div key={i} className="glass rounded-2xl p-6 glass-hover flex items-start gap-4">
                    <IconBox icon={Icon} size="sm" className="mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm text-white font-medium">{item.day}</p>
                      <p className="text-lg text-primary font-semibold mt-1">{item.time}</p>
                      <p className="text-xs text-paragraph mt-1">{item.label}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="text-lg font-heading font-semibold text-white mb-6">Batch Timings</h3>
            <div className="space-y-4">
              {batches.map((item: any, i: number) => (
                <div key={i} className="glass rounded-2xl p-6 glass-hover flex items-start gap-4">
                  <IconBox icon={batchIcons[i] || Clock} size="sm" className="mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm text-white font-medium">{item.name}</p>
                    <p className="text-xs text-paragraph mt-0.5">{item.detail}</p>
                    <p className="text-lg text-primary font-semibold mt-1">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 max-w-5xl mx-auto"
        >
          <div className="glass rounded-2xl p-6 flex items-center gap-4">
            <IconBox icon={MapPin} size="sm" className="flex-shrink-0" />
            <p className="text-sm text-paragraph">{location}</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
