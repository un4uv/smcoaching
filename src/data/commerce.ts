import type { K12Class } from "@/types"
import { BookOpen, Briefcase, LineChart, Calculator } from "lucide-react"

export const commerceCourses: K12Class[] = [
  {
    class: "Accountancy",
    title: "Financial Accounting",
    desc: "Master financial accounting, partnership accounts, company accounts, and analysis of financial statements for CBSE board.",
    duration: "Full Academic Year",
    prerequisite: "Class 11-12 Commerce",
    subjects: ["Financial Accounting", "Partnership", "Company Accounts", "Ratio Analysis"],
    icon: BookOpen,
  },
  {
    class: "Business Studies",
    title: "Management & Commerce",
    desc: "Comprehensive coverage of business management, marketing, finance, and organisational behaviour for CBSE curriculum.",
    duration: "Full Academic Year",
    prerequisite: "Class 11-12 Commerce",
    subjects: ["Management", "Marketing", "Finance", "Organisation Behaviour"],
    icon: Briefcase,
  },
  {
    class: "Economics",
    title: "Micro & Macroeconomics",
    desc: "In-depth understanding of microeconomics, macroeconomics, Indian economic development, and statistics for CBSE.",
    duration: "Full Academic Year",
    prerequisite: "Class 11-12 Commerce",
    subjects: ["Microeconomics", "Macroeconomics", "Indian Economy", "Statistics"],
    icon: LineChart,
  },
  {
    class: "Mathematics (Commerce)",
    title: "Business Mathematics",
    desc: "Applied mathematics for commerce including calculus, linear programming, probability, and financial math.",
    duration: "Full Academic Year",
    prerequisite: "Class 11-12 Commerce",
    subjects: ["Calculus", "Linear Programming", "Probability", "Financial Math"],
    icon: Calculator,
  },
]
