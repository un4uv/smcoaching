import {
  Users,
  Award,
  Star,
  BookOpen,
  Monitor,
  Target,
  Lightbulb,
  MapPin,
  Phone,
  Mail,
  GraduationCap,
  BarChart3,
  ShieldCheck,
  PenTool,
  Globe,
  UserCheck,
  BookMarked,
} from "lucide-react"
import type { Stat, ValueProp, ContactInfo, Benefit, FooterLinkGroup } from "@/types"
import { SITE } from "@/lib/constants"

export const stats: Stat[] = [
  { icon: Star, value: "163+", label: "Positive Reviews" },
  { icon: Star, value: "4.9", label: "Rating" },
  { icon: Users, value: "1,000+", label: "Students" },
  { icon: Award, value: "10+", label: "Years Experience" },
]

export const values: ValueProp[] = [
  {
    icon: BookOpen,
    title: "Academic Excellence",
    desc: "Comprehensive curriculum designed to build strong foundations in all subjects.",
  },
  {
    icon: Monitor,
    title: "Computer Proficiency",
    desc: "Hands-on training in modern computing skills essential for the digital age.",
  },
  {
    icon: Target,
    title: "Personalized Attention",
    desc: "Small batch sizes ensuring every student gets the guidance they deserve.",
  },
  {
    icon: Lightbulb,
    title: "Innovative Methods",
    desc: "Modern teaching techniques that make learning engaging and effective.",
  },
]

export const contactInfo: ContactInfo[] = [
  { icon: MapPin, label: "Address", value: SITE.address },
  { icon: Phone, label: "Phone", value: SITE.phone },
  { icon: Mail, label: "Email", value: SITE.email },
]

export const benefits: Benefit[] = [
  { text: "Limited batch sizes for personal attention" },
  { text: "Free demo class before enrollment" },
  { text: "Monthly progress reports shared with parents" },
  { text: "Regular mock tests and performance analysis" },
]

export const reasons = [
  {
    icon: GraduationCap,
    title: "Expert Faculty",
    desc: "Ritik Shukla (BSc + MSc, Govt Job Selected) with 10+ years of teaching experience in 1-12th and higher education.",
  },
  {
    icon: UserCheck,
    title: "Personal Attention",
    desc: "Small batch sizes ensure every student from Class 1 to Graduate gets individual guidance and support.",
  },
  {
    icon: BookMarked,
    title: "CBSE Curriculum",
    desc: "Complete coverage of CBSE board syllabus from Class 1 to 12 with structured lesson planning.",
  },
  {
    icon: PenTool,
    title: "Exam Preparation",
    desc: "Specialized coaching for JEE, NEET, SSC CGL, UPSC, CTET, IBPS Clerk, UGC NET, and more.",
  },
  {
    icon: BarChart3,
    title: "Commerce Excellence",
    desc: "Best commerce coaching in Wazirabad for Accountancy, Business Studies, and Economics.",
  },
  {
    icon: GraduationCap,
    title: "1-12th to Graduate",
    desc: "Complete academic journey from Class 1 to Graduate level — all under one roof.",
  },
  {
    icon: Globe,
    title: "Online & On-Site",
    desc: "Flexible learning with both online classes and on-site services available for all courses.",
  },
  {
    icon: ShieldCheck,
    title: "Complete Support",
    desc: "Study material, regular tests, career guidance, and doubt sessions for every student.",
  },
]

export const footerLinks: FooterLinkGroup[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "#" },
      { label: "About", href: "#about" },
      { label: "Courses", href: "#courses" },
      { label: "Faculty", href: "#faculty" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "Academic Coaching", href: "#courses" },
      { label: "Basic Computing", href: "#courses" },
      { label: "Programming", href: "#courses" },
      { label: "Spoken English", href: "#courses" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Refund Policy", href: "#" },
    ],
  },
]
