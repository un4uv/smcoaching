import type { K12Class } from "@/types"
import { ShieldCheck, Landmark, Building2 } from "lucide-react"

export const govtExamCourses: K12Class[] = [
  {
    class: "SSC CGL",
    title: "Combined Graduate Level",
    desc: "Complete preparation for SSC CGL exam with quantitative aptitude, reasoning, English, and general awareness.",
    duration: "6-12 Months",
    prerequisite: "Graduate",
    subjects: ["Quantitative Aptitude", "Reasoning", "English", "GK", "Mock Tests"],
    icon: ShieldCheck,
  },
  {
    class: "SSC Government",
    title: "Other SSC Exams",
    desc: "Preparation for SSC CHSL, GD, MTS, and other SSC government exams with expert faculty guidance.",
    duration: "6-12 Months",
    prerequisite: "10+2 / Graduate",
    subjects: ["Subject Mastery", "Speed Building", "GK Focus", "Practice Sets"],
    icon: ShieldCheck,
  },
  {
    class: "UPSC Government",
    title: "Civil Services Prep",
    desc: "Foundation coaching for UPSC Civil Services with comprehensive coverage of prelims and mains syllabus.",
    duration: "12-18 Months",
    prerequisite: "Graduate",
    subjects: ["General Studies", "CSAT", "Optional Subject", "Essay Writing", "Interview Prep"],
    icon: Landmark,
  },
  {
    class: "IBPS Clerk",
    title: "Bank Clerk Exam",
    desc: "Targeted coaching for IBPS Clerk exam with reasoning, quantitative aptitude, English, and computer awareness.",
    duration: "6-12 Months",
    prerequisite: "Graduate",
    subjects: ["Reasoning", "Quant Aptitude", "English", "Computer", "Mock Tests"],
    icon: Building2,
  },
]
