"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  Save, LogOut, ImagePlus, Trash2, ArrowLeft, PartyPopper, Pencil, Plus, X, GripVertical, Shield
} from "lucide-react"
import { useAdmin } from "@/lib/AdminContext"
import { reasons } from "@/data/site"
import { milestones, galleryData } from "@/data/reviews"
import { k12Classes } from "@/data/k12"
import { commerceCourses } from "@/data/commerce"
import { graduateCourses } from "@/data/graduate"
import { jeeNeetCourses } from "@/data/jee-neet"
import { govtExamCourses } from "@/data/govt-exams"

const STORAGE_KEY = "admin_content"

function loadSaved() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") } catch { return {} }
}

const sections = [
  { id: "why", label: "Why Choose Us", icon: Shield },
  { id: "courses", label: "Courses", icon: Shield },
  { id: "faculty", label: "Faculty Intro", icon: Shield },
  { id: "milestones", label: "Milestones", icon: Shield },
  { id: "gallery", label: "Gallery", icon: Shield },
  { id: "schedule", label: "Schedule", icon: Shield },
  { id: "faq", label: "FAQ", icon: Shield },
  { id: "contact", label: "Contact", icon: Shield },
]

function CardEditor({ items, onChange }: { items: any[]; onChange: (d: any[]) => void }) {
  const [expanded, setExpanded] = useState<number | null>(null)

  const update = (i: number, field: string, val: any) => {
    const next = [...items]
    next[i] = { ...next[i], [field]: val }
    onChange(next)
  }

  const remove = (i: number) => {
    if (confirm("Remove this item?")) onChange(items.filter((_, idx) => idx !== i))
  }

  const add = (template?: any) => {
    onChange([...items, template || { title: "New Item", desc: "Description" }])
    setExpanded(items.length)
  }

  const label = (item: any) => item.class || item.question || item.title || item.year || item.name || "Untitled"

  const fields = (item: any, i: number) => {
    const all: { key: string; label: string; big?: boolean; split?: boolean }[] = []
    if (item.class !== undefined) all.push({ key: "class", label: "Class / Label" })
    if (item.title !== undefined) all.push({ key: "title", label: "Title" })
    if (item.year !== undefined) all.push({ key: "year", label: "Year" })
    if (item.desc !== undefined) all.push({ key: "desc", label: "Description", big: true })
    if (item.duration !== undefined) all.push({ key: "duration", label: "Duration" })
    if (item.prerequisite !== undefined) all.push({ key: "prerequisite", label: "Prerequisite" })
    if (item.subjects !== undefined) all.push({ key: "subjects", label: "Subjects (comma separated)", split: true })
    return all
  }

  return (
    <div className="space-y-0">
      {items.map((item, i) => (
        <div key={i}>
          <div
            onClick={() => setExpanded(expanded === i ? null : i)}
            className="group flex items-center justify-between px-0 py-3 cursor-pointer"
          >
            <span className="flex items-center gap-3 text-sm text-white/80 group-hover:text-white transition-colors">
              <span className="text-primary/60 text-lg leading-none">•</span>
              {label(item)}
            </span>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={(e) => { e.stopPropagation(); setExpanded(expanded === i ? null : i) }}
                className="text-paragraph hover:text-white transition-colors p-0.5">
                <Pencil size={12} />
              </button>
              <button onClick={(e) => { e.stopPropagation(); remove(i) }}
                className="text-paragraph hover:text-red-400 transition-colors p-0.5">
                <Trash2 size={12} />
              </button>
            </div>
          </div>
          <AnimatePresence>
            {expanded === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pl-5 pr-0 pb-4 space-y-3">
                  {fields(item, i).map((f) => (
                    <div key={f.key}>
                      <label className="block text-[10px] text-paragraph mb-1">{f.label}</label>
                      {f.split ? (
                        <input value={item.subjects?.join(", ")}
                          onChange={(e) => update(i, "subjects", e.target.value.split(", "))}
                          className="w-full px-3 py-1.5 rounded-lg bg-white/5 text-white text-xs outline-none focus:ring-1 focus:ring-primary/50" />
                      ) : f.big ? (
                        <textarea value={item[f.key]} onChange={(e) => update(i, f.key, e.target.value)} rows={2}
                          className="w-full px-3 py-1.5 rounded-lg bg-white/5 text-white text-xs outline-none focus:ring-1 focus:ring-primary/50 resize-none" />
                      ) : (
                        <input value={item[f.key]} onChange={(e) => update(i, f.key, e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg bg-white/5 text-white text-xs outline-none focus:ring-1 focus:ring-primary/50" />
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {i < items.length - 1 && <div className="border-t border-white/5" />}
        </div>
      ))}
      <button onClick={() => add(items.length > 0 ? { ...items[0] } : { title: "New Item", desc: "Description" })}
        className="flex items-center gap-2 px-0 py-3 w-full text-xs text-primary/60 hover:text-primary transition-all duration-200">
        <Plus size={13} /> Add New
      </button>
    </div>
  )
}

export default function AdminPage() {
  const router = useRouter()
  const { authed, logout } = useAdmin()
  const [active, setActive] = useState("why")
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [data, setData] = useState<any>({})
  const [welcome, setWelcome] = useState(false)

  useEffect(() => {
    if (!authed) { router.push("/"); return }
    if (!sessionStorage.getItem("admin_welcome_shown")) {
      sessionStorage.setItem("admin_welcome_shown", "1")
      setWelcome(true)
    }
    setData({
      whyTitle: "Why SM Coaching Is Your Best Choice",
      whyDesc: "If you are looking for the best COMMERCE CLASSES, 1-12th COACHING near you then you are at the right place.",
      whyCards: reasons.map((r) => ({ icon: r.icon.name || "Star", title: r.title, desc: r.desc })),
      coursesTitle: "Explore Our Courses",
      coursesDesc: "Comprehensive programs from Class 1 to Graduate level, Commerce specialization, and competitive exam preparation.",
      k12: k12Classes.map((c) => ({ class: c.class, title: c.title, desc: c.desc, duration: c.duration, prerequisite: c.prerequisite, subjects: c.subjects })),
      commerce: commerceCourses.map((c) => ({ class: c.class, title: c.title, desc: c.desc, duration: c.duration, prerequisite: c.prerequisite, subjects: c.subjects })),
      graduate: graduateCourses.map((c) => ({ class: c.class, title: c.title, desc: c.desc, duration: c.duration, prerequisite: c.prerequisite, subjects: c.subjects })),
      jeeNeet: jeeNeetCourses.map((c) => ({ class: c.class, title: c.title, desc: c.desc, duration: c.duration, prerequisite: c.prerequisite, subjects: c.subjects })),
      govt: govtExamCourses.map((c) => ({ class: c.class, title: c.title, desc: c.desc, duration: c.duration, prerequisite: c.prerequisite, subjects: c.subjects })),
      facultyName: "Ritik Shukla",
      facultyDesc: "Ritik Shukla is the driving force behind SM Coaching Academic & Computer. With BSc + MSc degrees and being a Government Job Selected professional...",
      facultyQuote: "Education is not just about passing exams — it's about building confident, capable individuals ready to take on the world.",
      milestonesTitle: "Milestones of Excellence",
      milestonesDesc: "From a vision to a thriving institution — every year has been a step toward redefining quality education.",
      milestones: milestones.map((m) => ({ year: m.year, title: m.title, desc: m.desc, icon: m.icon.name || "Star" })),
      galleryTitle: "Life At SM Coaching",
      galleryDesc: "A glimpse into our learning environment, facilities, and student life.",
      images: [...galleryData],
      contactTitle: "Contact Us",
      contactDesc: "Have questions? We'd love to hear from you. Reach out and let us help you start your journey.",
      contactAddress: "123 Education Hub, Near City Center,\nYour City, State - 000000",
      contactPhone: "+91 98765 43210",
      contactEmail: "info@smcoaching.com",
      scheduleTitle: "Schedule",
      scheduleSubtitle: "Class Timetable",
      scheduleDesc: "Flexible batch timings designed to fit every student's schedule.",
      scheduleWeekly: [
        { day: "Monday - Friday", time: "7:00 AM - 8:00 PM", label: "Regular Classes" },
        { day: "Saturday", time: "7:00 AM - 6:00 PM", label: "Weekend Batches + Regular" },
        { day: "Sunday", time: "By Appointment", label: "Doubt Sessions / Special Classes" },
      ],
      scheduleBatches: [
        { name: "Morning Batch", detail: "1-12th All Subjects", time: "7:00 AM - 9:00 AM" },
        { name: "Day Batch", detail: "Commerce / Graduate", time: "10:00 AM - 2:00 PM" },
        { name: "Evening Batch", detail: "1-12th + Competitive", time: "3:00 PM - 6:00 PM" },
        { name: "Weekend Batch", detail: "All Courses (Sat)", time: "9:00 AM - 5:00 PM" },
      ],
      scheduleLocation: "Gali No.12, Near Shiv Mandir Road, Wazirabad, Delhi - 110084",
      faqTitle: "FAQ",
      faqSubtitle: "Frequently Asked Questions",
      faqDesc: "Everything you need to know about SM Coaching Academic & Computer.",
      faqItems: [
        { question: "Which classes do you teach?", answer: "We teach from Class 1 to 12 (all subjects), Commerce, Graduate-level courses, and competitive exam preparation." },
        { question: "What is the fee structure?", answer: "Our fee structure varies by course and duration. Please contact us directly for detailed fee information." },
        { question: "Do you provide online classes?", answer: "Yes, we offer both online and on-site classes with a hybrid approach for flexible learning." },
        { question: "Who is the main faculty?", answer: "SM Coaching is founded and led by Ritik Shukla (BSc, MSc) with over 10 years of teaching experience." },
        { question: "Do you provide study material?", answer: "Yes, comprehensive study material is provided for all courses including notes and practice papers." },
        { question: "Is there any demo class available?", answer: "Absolutely! We offer free demo classes before enrollment." },
        { question: "Do you help with competitive exams?", answer: "Yes, we provide specialized coaching for JEE, NEET, SSC CGL, UPSC, CTET, IBPS Clerk, UGC NET and more." },
      ],
      ...loadSaved(),
    })
  }, [authed, router])

  const handleSave = () => {
    setSaving(true)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    setTimeout(() => { setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 2000) }, 500)
  }

  if (!authed) return null

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Welcome Popup */}
      <AnimatePresence>
        {welcome && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm"
            onClick={() => setWelcome(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-2xl p-8 max-w-sm mx-4 text-center"
            >
              <motion.div animate={{ rotate: [0, -10, 10, -10, 0] }} transition={{ duration: 0.6, delay: 0.2 }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-4">
                <PartyPopper size={28} className="text-white" />
              </motion.div>
              <h2 className="text-2xl font-heading font-bold text-white mb-2">Welcome Admin!</h2>
              <p className="text-sm text-paragraph mb-6">You have full control. Edit any section, card, or content below.</p>
              <button onClick={() => setWelcome(false)}
                className="px-6 py-2.5 text-sm font-medium text-white rounded-full bg-gradient-to-r from-primary to-secondary hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]">
                Get Started
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-bg/80 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <button onClick={() => router.push("/")} className="w-9 h-9 rounded-full glass flex items-center justify-center text-paragraph hover:text-white">
            <ArrowLeft size={16} />
          </button>
          <div className="flex items-center gap-2">
            <Shield size={18} className="text-primary" />
            <h1 className="text-lg font-heading font-semibold text-white">Admin Panel</h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <motion.button whileTap={{ scale: 0.95 }} onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2 text-sm font-medium text-white rounded-full bg-gradient-to-r from-primary to-secondary hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]">
            <Save size={16} /> {saving ? "Saving..." : saved ? "Saved!" : "Save Changes"}
          </motion.button>
          <button onClick={() => { logout(); router.push("/") }}
            className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-full glass text-paragraph hover:text-white">
            <LogOut size={14} /> Logout
          </button>
        </div>
      </div>

      {/* Sidebar + Content */}
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-56 shrink-0 border-r border-border p-4 space-y-1 bg-bg/50 overflow-y-auto">
          {sections.map((sec) => (
            <button key={sec.id} onClick={() => setActive(sec.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 text-left ${
                active === sec.id
                  ? "text-white bg-gradient-to-r from-primary/20 to-secondary/10 border border-primary/20"
                  : "text-paragraph hover:text-white hover:bg-white/5"
              }`}
            >
              <sec.icon size={16} />
              <span className="flex-1">{sec.label}</span>
            </button>
          ))}
        </aside>

        <main className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
              {/* Why Choose Us */}
              {active === "why" && (
                <div className="glass rounded-2xl p-6 max-w-3xl">
                  <h2 className="text-lg font-heading font-semibold text-white mb-5 pb-3 border-b border-border">Why Choose Us</h2>
                  <Field label="Section Title" value={data.whyTitle || ""} onChange={(v) => setData({...data, whyTitle: v})} />
                  <Field label="Description" value={data.whyDesc || ""} onChange={(v) => setData({...data, whyDesc: v})} big />
                  <div className="mt-6">
                    <p className="text-xs text-paragraph mb-3 font-medium">Reason Cards</p>
                    <CardEditor items={data.whyCards || []} onChange={(d) => setData({...data, whyCards: d})} />
                  </div>
                </div>
              )}

              {/* Courses */}
              {active === "courses" && (
                <div className="glass rounded-2xl p-6 max-w-4xl">
                  <h2 className="text-lg font-heading font-semibold text-white mb-5 pb-3 border-b border-border">Courses</h2>
                  <Field label="Section Title" value={data.coursesTitle || ""} onChange={(v) => setData({...data, coursesTitle: v})} />
                  <Field label="Description" value={data.coursesDesc || ""} onChange={(v) => setData({...data, coursesDesc: v})} big />
                  <div className="mt-6 space-y-6">
                    <div>
                      <p className="text-xs text-paragraph mb-3 font-medium">1-12th Coaching Classes</p>
                      <CardEditor items={data.k12 || []} onChange={(d) => setData({...data, k12: d})} />
                    </div>
                    <div>
                      <p className="text-xs text-paragraph mb-3 font-medium">Commerce</p>
                      <CardEditor items={data.commerce || []} onChange={(d) => setData({...data, commerce: d})} />
                    </div>
                    <div>
                      <p className="text-xs text-paragraph mb-3 font-medium">Graduate</p>
                      <CardEditor items={data.graduate || []} onChange={(d) => setData({...data, graduate: d})} />
                    </div>
                    <div>
                      <p className="text-xs text-paragraph mb-3 font-medium">JEE / NEET</p>
                      <CardEditor items={data.jeeNeet || []} onChange={(d) => setData({...data, jeeNeet: d})} />
                    </div>
                    <div>
                      <p className="text-xs text-paragraph mb-3 font-medium">Govt Exams</p>
                      <CardEditor items={data.govt || []} onChange={(d) => setData({...data, govt: d})} />
                    </div>
                  </div>
                </div>
              )}

              {/* Faculty */}
              {active === "faculty" && (
                <div className="glass rounded-2xl p-6 max-w-3xl">
                  <h2 className="text-lg font-heading font-semibold text-white mb-5 pb-3 border-b border-border">Faculty / Ritik Sir Introduction</h2>
                  <Field label="Name" value={data.facultyName || ""} onChange={(v) => setData({...data, facultyName: v})} />
                  <Field label="Description" value={data.facultyDesc || ""} onChange={(v) => setData({...data, facultyDesc: v})} big />
                  <Field label="Quote" value={data.facultyQuote || ""} onChange={(v) => setData({...data, facultyQuote: v})} big />
                </div>
              )}

              {/* Milestones */}
              {active === "milestones" && (
                <div className="glass rounded-2xl p-6 max-w-3xl">
                  <h2 className="text-lg font-heading font-semibold text-white mb-5 pb-3 border-b border-border">Milestones</h2>
                  <Field label="Section Title" value={data.milestonesTitle || ""} onChange={(v) => setData({...data, milestonesTitle: v})} />
                  <Field label="Description" value={data.milestonesDesc || ""} onChange={(v) => setData({...data, milestonesDesc: v})} big />
                  <div className="mt-6">
                    <p className="text-xs text-paragraph mb-3 font-medium">Milestone Items</p>
                    <CardEditor items={data.milestones || []} onChange={(d) => setData({...data, milestones: d})} />
                  </div>
                </div>
              )}

              {/* Gallery */}
              {active === "gallery" && (
                <div className="glass rounded-2xl p-6 max-w-3xl">
                  <h2 className="text-lg font-heading font-semibold text-white mb-5 pb-3 border-b border-border">Gallery</h2>
                  <Field label="Section Title" value={data.galleryTitle || ""} onChange={(v) => setData({...data, galleryTitle: v})} />
                  <Field label="Description" value={data.galleryDesc || ""} onChange={(v) => setData({...data, galleryDesc: v})} big />
                  <div className="mt-6">
                    <p className="text-xs text-paragraph mb-3 font-medium">Images</p>
                    <div className="space-y-0">
                      {(data.images || []).map((img: any, i: number) => (
                        <div key={i}>
                          <label className="group flex items-center justify-between py-3 cursor-pointer">
                            <span className="flex items-center gap-3 text-sm text-white/80 group-hover:text-white transition-colors">
                              <span className="text-primary/60 text-lg leading-none">•</span>
                              <span className="flex items-center gap-2">
                                Item {i + 1}
                                <span className="text-[10px] text-paragraph/50 group-hover:text-primary/50 transition-colors">(tap to change)</span>
                              </span>
                            </span>
                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <input type="file" accept="image/*" className="hidden"
                                onChange={(e) => {
                                  const file = e.target.files?.[0]
                                  if (!file) return
                                  const reader = new FileReader()
                                  reader.onload = () => {
                                    const next = [...data.images]
                                    next[i] = reader.result as string
                                    setData({...data, images: next})
                                  }
                                  reader.readAsDataURL(file)
                                  e.target.value = ""
                                }}
                                id={`gallery-upload-${i}`} />
                              <label htmlFor={`gallery-upload-${i}`}
                                className="text-paragraph hover:text-white transition-colors p-0.5 cursor-pointer">
                                <ImagePlus size={13} />
                              </label>
                              <button onClick={() => {
                                const next = [...data.images]
                                next.splice(i, 1)
                                setData({...data, images: next})
                              }}
                                className="text-paragraph hover:text-red-400 transition-colors p-0.5">
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </label>
                          {i < data.images.length - 1 && <div className="border-t border-white/5" />}
                        </div>
                      ))}
                    </div>
                    <div className="mt-4">
                      <input type="file" accept="image/*" multiple
                        onChange={(e) => {
                          const files = Array.from(e.target.files || [])
                          Promise.all(files.map((f) => new Promise<string>((resolve) => {
                            const reader = new FileReader()
                            reader.onload = () => resolve(reader.result as string)
                            reader.readAsDataURL(f)
                          }))).then((urls) => {
                            setData({...data, images: [...(data.images || []), ...urls]})
                          })
                          e.target.value = ""
                        }}
                        className="w-full text-xs text-paragraph file:mr-3 file:py-1.5 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-medium file:bg-primary/20 file:text-primary hover:file:bg-primary/30 file:cursor-pointer cursor-pointer" />
                    </div>
                  </div>
                </div>
              )}

              {/* Contact */}
              {active === "contact" && (
                <div className="glass rounded-2xl p-6 max-w-3xl">
                  <h2 className="text-lg font-heading font-semibold text-white mb-5 pb-3 border-b border-border">Contact</h2>
                  <Field label="Section Title" value={data.contactTitle || ""} onChange={(v) => setData({...data, contactTitle: v})} />
                  <Field label="Description" value={data.contactDesc || ""} onChange={(v) => setData({...data, contactDesc: v})} big />
                  <div className="mt-6 pt-5 border-t border-border space-y-4">
                    <p className="text-xs text-paragraph font-medium">Contact Details</p>
                    <Field label="Address" value={data.contactAddress || ""} onChange={(v) => setData({...data, contactAddress: v})} big />
                    <Field label="Phone" value={data.contactPhone || ""} onChange={(v) => setData({...data, contactPhone: v})} />
                    <Field label="Email" value={data.contactEmail || ""} onChange={(v) => setData({...data, contactEmail: v})} />
                  </div>
                </div>
              )}

              {/* Schedule */}
              {active === "schedule" && (
                <div className="glass rounded-2xl p-6 max-w-4xl">
                  <h2 className="text-lg font-heading font-semibold text-white mb-5 pb-3 border-b border-border">Schedule</h2>
                  <Field label="Section Title" value={data.scheduleTitle || ""} onChange={(v) => setData({...data, scheduleTitle: v})} />
                  <Field label="Subtitle" value={data.scheduleSubtitle || ""} onChange={(v) => setData({...data, scheduleSubtitle: v})} />
                  <Field label="Description" value={data.scheduleDesc || ""} onChange={(v) => setData({...data, scheduleDesc: v})} big />
                  <div className="mt-6 space-y-6">
                    <div>
                      <p className="text-xs text-paragraph mb-3 font-medium">Weekly Schedule</p>
                      <CardEditor items={data.scheduleWeekly || []} onChange={(d) => setData({...data, scheduleWeekly: d})} />
                    </div>
                    <div>
                      <p className="text-xs text-paragraph mb-3 font-medium">Batch Timings</p>
                      <CardEditor items={data.scheduleBatches || []} onChange={(d) => setData({...data, scheduleBatches: d})} />
                    </div>
                    <Field label="Location" value={data.scheduleLocation || ""} onChange={(v) => setData({...data, scheduleLocation: v})} big />
                  </div>
                </div>
              )}

              {/* FAQ */}
              {active === "faq" && (
                <div className="glass rounded-2xl p-6 max-w-4xl">
                  <h2 className="text-lg font-heading font-semibold text-white mb-5 pb-3 border-b border-border">FAQ</h2>
                  <Field label="Section Title" value={data.faqTitle || ""} onChange={(v) => setData({...data, faqTitle: v})} />
                  <Field label="Subtitle" value={data.faqSubtitle || ""} onChange={(v) => setData({...data, faqSubtitle: v})} />
                  <Field label="Description" value={data.faqDesc || ""} onChange={(v) => setData({...data, faqDesc: v})} big />
                  <div className="mt-6">
                    <p className="text-xs text-paragraph mb-3 font-medium">FAQ Items</p>
                    <CardEditor items={data.faqItems || []} onChange={(d) => setData({...data, faqItems: d})} />
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, big }: { label: string; value: string; onChange: (v: string) => void; big?: boolean }) {
  const Tag = big ? "textarea" : "input"
  return (
    <div className="mb-4">
      <label className="block text-xs text-paragraph mb-1.5 font-medium">{label}</label>
      <Tag value={value} onChange={(e: any) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 rounded-xl glass text-white text-sm outline-none focus:border-primary/50 transition-colors resize-none"
        rows={big ? 4 : undefined} />
    </div>
  )
}
