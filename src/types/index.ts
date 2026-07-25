import type { LucideIcon } from "lucide-react"

export interface NavLink {
  label: string
  href: string
}

export interface Stat {
  icon: LucideIcon
  value: string
  label: string
}

export interface ValueProp {
  icon: LucideIcon
  title: string
  desc: string
}

export interface Course {
  icon: LucideIcon
  title: string
  desc: string
  tag: string
}

export interface FacultyMember {
  name: string
  role: string
  bio: string
  initials: string
}

export interface Milestone {
  year: string
  title: string
  desc: string
  icon: LucideIcon
}

export interface Review {
  name: string
  role: string
  content: string
  rating: number
}

export interface GalleryImage {
  src: string
  label: string
  desc: string
}

export interface ContactInfo {
  icon: LucideIcon
  label: string
  value: string
}

export interface FooterLinkGroup {
  title: string
  links: { label: string; href: string }[]
}

export interface Benefit {
  text: string
}

export type SectionHeadingProps = {
  label: string
  title: string | React.ReactNode
  desc: string
}

export interface K12Class {
  class: string
  title: string
  desc: string
  duration: string
  prerequisite: string
  subjects: string[]
  icon?: LucideIcon
}

export type AnimateOnViewProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  x?: number
  y?: number
}
