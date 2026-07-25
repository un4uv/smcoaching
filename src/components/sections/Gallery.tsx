"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Expand } from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { galleryData } from "@/data/reviews"

const fallbackGradients = [
  "from-primary/20 to-secondary/10",
  "from-secondary/20 to-primary/10",
  "from-purple-500/20 to-primary/10",
  "from-blue-500/20 to-secondary/10",
  "from-primary/20 to-indigo-500/10",
  "from-secondary/20 to-cyan-500/10",
]

function GradientFallback({ index, label, className = "" }: { index: number; label: string; className?: string }) {
  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${fallbackGradients[index % fallbackGradients.length]} flex items-center justify-center ${className}`}
    >
      <div className="text-center p-6">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/10 flex items-center justify-center">
          <span className="text-2xl font-heading font-bold text-primary">
            {label.charAt(0)}
          </span>
        </div>
        <p className="text-white/60 text-sm font-medium">{label}</p>
      </div>
    </div>
  )
}

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <section className="section-padding relative">
      <div className="container-premium">
        <SectionHeading
          label="Gallery"
          title={<>Life At SM <span className="text-gradient-primary">Coaching</span></>}
          desc="A glimpse into our learning environment, facilities, and student life."
        />

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryData.map((item, i) => {
            const isFeatured = i === 0
            const spanClass = isFeatured ? "md:row-span-2 md:col-span-2" : ""
            return (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelected(i)}
                className={`glass rounded-2xl overflow-hidden relative group cursor-pointer text-left ${spanClass} ${isFeatured ? "aspect-square md:aspect-auto" : "aspect-square"}`}
              >
                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110">
                  <GradientFallback index={i} label={item.label} className="w-full h-full" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/10 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
                <div className="absolute inset-0 glass opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-heading font-semibold text-sm">{item.label}</p>
                      <p className="text-paragraph text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {item.desc}
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Expand size={14} className="text-white" />
                    </div>
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden glass p-8 cursor-default"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full glass flex items-center justify-center text-paragraph hover:text-white z-10"
                aria-label="Close"
              >
                <X size={16} />
              </button>
              <div className="aspect-video rounded-xl overflow-hidden mb-6">
                <GradientFallback index={selected} label={galleryData[selected].label} className="w-full h-full" />
              </div>
              <p className="text-xl font-heading font-semibold text-white">
                {galleryData[selected].label}
              </p>
              <p className="text-paragraph mt-2">{galleryData[selected].desc}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
