import type { K12Class } from "@/types"
import { BookOpen, GraduationCap } from "lucide-react"

export const graduateCourses: K12Class[] = [
  {
    class: "Year 1",
    title: "Graduate Foundation",
    desc: "Foundation courses for undergraduate students covering core subjects and essential academic skills for college success.",
    duration: "1 Academic Year",
    prerequisite: "Passed Class 12",
    subjects: ["Core Subjects", "Academic Writing", "Foundation Skills", "Tutorials"],
    icon: BookOpen,
  },
  {
    class: "Year 2",
    title: "Intermediate Graduate",
    desc: "Intermediate level coaching for graduate students with focus on specialization subjects and practical knowledge.",
    duration: "1 Academic Year",
    prerequisite: "Passed Year 1",
    subjects: ["Specialization", "Practical Work", "Assignments", "Project Guidance"],
    icon: BookOpen,
  },
  {
    class: "Year 3",
    title: "Advanced Graduate",
    desc: "Advanced level coaching with emphasis on research, analytical skills, and comprehensive subject mastery.",
    duration: "1 Academic Year",
    prerequisite: "Passed Year 2",
    subjects: ["Advanced Topics", "Research Methods", "Case Studies", "Presentations"],
    icon: GraduationCap,
  },
  {
    class: "Year 4",
    title: "Graduate Final Year",
    desc: "Final year coaching for graduation completion with focus on dissertation, advanced concepts, and career preparation.",
    duration: "1 Academic Year",
    prerequisite: "Passed Year 3",
    subjects: ["Dissertation", "Advanced Concepts", "Career Prep", "Viva Preparation"],
    icon: GraduationCap,
  },
  {
    class: "Graduate Programs",
    title: "Post-Graduation Support",
    desc: "Comprehensive support for graduate students across all streams with expert guidance and regular assessments.",
    duration: "Per Semester",
    prerequisite: "Graduate Students",
    subjects: ["Subject Mastery", "Exam Prep", "Doubt Sessions", "Study Material"],
    icon: GraduationCap,
  },
]
