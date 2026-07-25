"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"

const STORAGE_KEY = "admin_content"

function loadFAQ() {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!data.faqTitle) return null
    return data
  } catch { return null }
}

const defaultItems = [
  { question: "Which classes do you teach?", answer: "We teach from Class 1 to 12 (all subjects), Commerce (Accountancy, Business Studies, Economics), Graduate-level courses, and competitive exam preparation including JEE, NEET, SSC CGL, UPSC, CTET, IBPS Clerk, and UGC NET." },
  { question: "What is the fee structure?", answer: "Our fee structure varies by course and duration. We offer competitive pricing with flexible payment options. Please contact us directly for detailed fee information specific to your chosen program." },
  { question: "Do you provide online classes?", answer: "Yes, we offer both online and on-site classes. Our hybrid approach ensures students can learn from anywhere while still getting the personal attention they need." },
  { question: "Who is the main faculty?", answer: "SM Coaching is founded and led by Ritik Shukla, who holds BSc and MSc degrees and is a Government Job Selected professional with over 10 years of teaching experience." },
  { question: "Do you provide study material?", answer: "Yes, comprehensive study material is provided for all courses, including notes, practice papers, and reference materials curated by our expert faculty." },
  { question: "Is there any demo class available?", answer: "Absolutely! We offer free demo classes before enrollment so you can experience our teaching methodology and decide with confidence." },
  { question: "Do you help with competitive exams?", answer: "Yes, we provide specialized coaching for a wide range of competitive exams including JEE, NEET, SSC CGL, UPSC, CTET, IBPS Clerk, and UGC NET with focused preparation strategies." },
]

export default function FAQ() {
  const [faq, setFaq] = useState<any>(null)
  const [open, setOpen] = useState<number | null>(0)

  useEffect(() => {
    const f = loadFAQ()
    if (f) setFaq(f)
  }, [])

  const f = faq || {}
  const items = f.faqItems || defaultItems

  return (
    <section id="faq" className="section-padding relative">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="text-xs text-primary tracking-[0.2em] uppercase font-medium">
            {f.faqSubtitle || "Frequently Asked Questions"}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mt-4 mb-6">
            <span className="text-gradient-primary">FAQ</span>
          </h2>
          <p className="text-paragraph text-lg max-w-2xl mx-auto leading-relaxed">
            {f.faqDesc || "Everything you need to know about SM Coaching Academic & Computer."}
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-3">
          {items.map((item: any, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <span className="text-sm md:text-base text-white font-medium pr-4">{item.question}</span>
                <motion.div
                  animate={{ rotate: open === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="shrink-0"
                >
                  <ChevronDown size={16} className="text-primary" />
                </motion.div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className="px-6 pb-5 text-sm text-paragraph leading-relaxed">{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
