import { BookOpen, Monitor, Code, Calculator, Beaker, Globe } from "lucide-react"
import type { Course } from "@/types"

export const courses: Course[] = [
  {
    icon: BookOpen,
    title: "Academic Subjects",
    desc: "Mathematics, Science, English, and Social Studies from Class 5 to 12.",
    tag: "Popular",
  },
  {
    icon: Monitor,
    title: "Basic Computing",
    desc: "Computer fundamentals, MS Office, internet skills, and digital literacy.",
    tag: "Essential",
  },
  {
    icon: Code,
    title: "Programming",
    desc: "C, C++, Python, Java, and Web Development for aspiring coders.",
    tag: "Advanced",
  },
  {
    icon: Calculator,
    title: "Competitive Math",
    desc: "Advanced problem solving for Olympiads, NTSE, and other competitions.",
    tag: "Advanced",
  },
  {
    icon: Beaker,
    title: "Science Labs",
    desc: "Practical science with hands-on experiments and lab-based learning.",
    tag: "Practical",
  },
  {
    icon: Globe,
    title: "Spoken English",
    desc: "Communication skills, grammar, vocabulary, and public speaking.",
    tag: "Popular",
  },
]
