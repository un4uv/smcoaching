import type { K12Class } from "@/types"
import { Beaker, HeartPulse } from "lucide-react"

export const jeeNeetCourses: K12Class[] = [
  {
    class: "JEE (Main & Advanced)",
    title: "Engineering Entrance",
    desc: "Comprehensive preparation for JEE Main & Advanced with physics, chemistry, mathematics mastery and problem-solving techniques.",
    duration: "2 Years (Class 11-12)",
    prerequisite: "Class 11-12 Science",
    subjects: ["Physics", "Chemistry", "Mathematics", "Mock Tests", "Previous Year Papers"],
    icon: Beaker,
  },
  {
    class: "NEET",
    title: "Medical Entrance",
    desc: "Focused coaching for NEET with biology, physics, chemistry coverage, lab sessions, and regular mock tests.",
    duration: "2 Years (Class 11-12)",
    prerequisite: "Class 11-12 Science",
    subjects: ["Biology", "Physics", "Chemistry", "Lab Sessions", "Mock Tests"],
    icon: HeartPulse,
  },
]
