"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"

const totalReviews = 163
const avgRating = 4.9

const featured = {
  name: "Priya Sharma",
  role: "Parent",
  content:
    "My daughter improved from 65% to 94% in Mathematics within one year. The teaching methodology is exceptional. Every parent should consider SM Coaching for their child's academic growth.",
  rating: 5,
}

const reviews = [
  {
    name: "Rahul Verma",
    role: "1-12th Coaching",
    content:
      "Best coaching in Wazirabad area. Bachpan se leke graduation tak sab ka dhyan rakhte hain. Personal attention bahut milta hai.",
  },
  {
    name: "Priya Sharma",
    role: "Class 12 Commerce",
    content:
      "SM Coaching ka faculty bahut achha hai. Sachin sir ka padhane ka tarika bahut simple aur effective hai. Commerce ke concepts aasani se samajh aate hain.",
  },
  {
    name: "Neha Gupta",
    role: "Class 10",
    content:
      "Sachin sir bahut experienced hain. 10 saal ka experience hai aur har student ki problem ko personally solve karte hain. Highly recommended.",
  },
  {
    name: "Amit Singh",
    role: "Commerce Classes",
    content:
      "Maine Class 11 aur 12 dono SM Coaching se ki. Commerce mein excellence achieve ki. Faculty bahut supportive hai.",
  },
  {
    name: "Sneha Patel",
    role: "1-12th Coaching",
    content:
      "Positive learning environment. Bachche confidently padhte hain aur results bhi bahut achhe aate hain. Sachin sir ka guidance amazing hai.",
  },
  {
    name: "Vikram Yadav",
    role: "Graduate Programs",
    content:
      "Graduate level ki bhi coaching milti hai yahan. Advanced topics easily samajh aa jate hain. Doubt session ka bahut achha system hai.",
  },
]

function StarRating({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < rating ? "text-primary fill-primary" : "text-white/10"}
        />
      ))}
    </div>
  )
}

export default function ReviewsSection() {
  return (
    <section id="reviews" className="section-padding relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(139,92,246,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="container-premium relative z-10">
        <SectionHeading
          label="Testimonials"
          title={<>What Our Community <span className="text-gradient-primary">Says</span></>}
          desc="Hear from students and parents who have experienced the SM Coaching difference firsthand."
        />

        <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-8 md:p-10 relative overflow-hidden min-h-[340px] flex flex-col justify-between">
              <div
                className="absolute -top-20 -right-20 w-40 h-40 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)",
                }}
              />

              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <span className="text-white font-bold text-sm">G</span>
                  </div>
                  <div>
                    <p className="text-sm font-heading font-semibold text-white">Google Review</p>
                    <p className="text-[11px] text-paragraph">Featured Testimonial</p>
                  </div>
                </div>

                <Quote className="w-8 h-8 text-primary/30 mb-4" />
                <p className="text-base md:text-lg text-paragraph leading-relaxed mb-6">
                  &ldquo;{featured.content}&rdquo;
                </p>
              </div>

              <div>
                <StarRating rating={featured.rating} />
                <p className="text-sm font-heading font-semibold text-white mt-2">{featured.name}</p>
                <p className="text-xs text-paragraph">{featured.role}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2"
          >
            <div className="glass rounded-2xl p-8 text-center flex flex-col items-center justify-center h-full min-h-[200px]">
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)",
                    filter: "blur(20px)",
                  }}
                />
                <div className="relative text-6xl md:text-7xl font-heading font-bold text-white mb-2">
                  {avgRating}/5
                </div>
              </div>
              <StarRating rating={5} size={20} />
              <p className="text-sm text-paragraph mt-3">{totalReviews}+ Positive Google Reviews</p>
            </div>
          </motion.div>
        </div>

        <div className="max-w-5xl mx-auto mt-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {reviews.map((review, i) => (
              <motion.div
                key={`${review.name}-${i}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="glass rounded-xl p-5 glass-hover group"
              >
                <Quote className="w-4 h-4 text-primary/30 mb-3" />
                <p className="text-sm text-paragraph leading-relaxed mb-4 line-clamp-3">
                  &ldquo;{review.content}&rdquo;
                </p>
                <div>
                  <p className="text-sm font-heading font-semibold text-white">{review.name}</p>
                  <p className="text-[11px] text-paragraph">{review.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
