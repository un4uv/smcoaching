"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowRight, MapPin, Phone, Mail } from "lucide-react"
import { IconBox } from "@/components/ui/IconBox"
import { Input, TextArea, Select } from "@/components/ui/Input"
import { contactInfo as defaultContact } from "@/data/site"

const STORAGE_KEY = "admin_content"

function loadContact() {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!data.contactAddress && !data.contactPhone && !data.contactEmail) return null
    return [
      { icon: MapPin, label: "Address", value: data.contactAddress },
      { icon: Phone, label: "Phone", value: data.contactPhone },
      { icon: Mail, label: "Email", value: data.contactEmail },
    ]
  } catch { return null }
}

const programOptions = [
  { value: "academic", label: "Academic Subjects" },
  { value: "computing", label: "Basic Computing" },
  { value: "programming", label: "Programming" },
  { value: "english", label: "Spoken English" },
]

export default function Contact() {
  const [contactInfo, setContactInfo] = useState(defaultContact)

  useEffect(() => {
    const overrides = loadContact()
    if (overrides) setContactInfo(overrides)
  }, [])
  return (
    <section id="contact" className="section-padding relative">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="text-xs text-primary tracking-[0.2em] uppercase font-medium">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mt-4 mb-6">
            <span className="text-gradient-primary">Contact</span> Us
          </h2>
          <p className="text-paragraph text-lg max-w-2xl mx-auto leading-relaxed">
            Have questions? We&apos;d love to hear from you. Reach out and let us help you
            take the next step in your educational journey.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            {contactInfo.filter((info) => info.label !== "Hours").map((info) => (
              <div
                key={info.label}
                className="glass rounded-2xl p-6 glass-hover flex items-start gap-4"
              >
                <IconBox icon={info.icon} size="sm" className="mt-1 flex-shrink-0" />
                <div>
                  <p className="text-xs text-primary font-medium mb-1">{info.label}</p>
                  <p className="text-white text-sm whitespace-pre-line leading-relaxed">
                    {info.value}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="glass rounded-2xl p-8 space-y-5"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Input type="text" placeholder="Your Name" />
              <Input type="email" placeholder="Your Email" />
            </div>
            <Input type="text" placeholder="Phone Number" />
            <Select options={programOptions} placeholder="Select a program" />
            <TextArea rows={4} placeholder="Your Message" />
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white rounded-xl bg-gradient-to-r from-primary to-secondary hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] transition-all duration-300"
            >
              Send Message
              <ArrowRight size={16} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
