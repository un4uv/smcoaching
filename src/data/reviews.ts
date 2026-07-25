import type { Review } from "@/types"
import { SITE } from "@/lib/constants"
import { Rocket, BookOpen, Monitor, Star, Award, TrendingUp } from "lucide-react"
import type { Milestone } from "@/types"

export const reviews: Review[] = [
  {
    name: "Aarav Mehta",
    role: "Class 12 Student",
    content:
      "SM Coaching transformed my understanding of mathematics. The personalized attention and clear concepts helped me score 96% in my board exams. Truly grateful to Ritik sir and the team.",
    rating: 5,
  },
  {
    name: "Sneha Gupta",
    role: "Programming Student",
    content:
      "I joined for Python programming and the teaching is outstanding. The practical approach made coding so easy to understand. Now I'm building my own projects confidently.",
    rating: 5,
  },
  {
    name: "Rohan Verma",
    role: "Parent",
    content:
      "My daughter's improvement in academics has been remarkable. The structured curriculum, regular tests, and detailed feedback keep us informed. Best decision we made for her education.",
    rating: 5,
  },
  {
    name: "Kavita Joshi",
    role: "Class 10 Student",
    content:
      "The science lab sessions are my favorite! Actually performing experiments makes learning so much more interesting. The faculty explains everything with such patience.",
    rating: 5,
  },
  {
    name: "Arun Kumar",
    role: "Spoken English Student",
    content:
      "I was very hesitant to speak in English before joining. The communication sessions building approach boosted my confidence exponentially. Highly recommended for everyone.",
    rating: 5,
  },
]

export const milestones: Milestone[] = [
  {
    year: "2020",
    title: "The Beginning",
    desc: `${SITE.name} founded by ${SITE.founder} with a vision to transform education through academic excellence and computer skills.`,
    icon: Rocket,
  },
  {
    year: "2021",
    title: "Academic Programs Launch",
    desc: "Launched comprehensive academic coaching for Classes 5-12 with a focus on conceptual clarity and personalized attention.",
    icon: BookOpen,
  },
  {
    year: "2022",
    title: "Computer Lab Setup",
    desc: "Established a fully-equipped computer lab to provide hands-on training in modern computing and programming.",
    icon: Monitor,
  },
  {
    year: "2023",
    title: "100% Success Rate",
    desc: "Achieved exceptional board exam results with all students scoring above 85%. Expanded faculty and course offerings.",
    icon: Star,
  },
  {
    year: "2024",
    title: "Expansion & Recognition",
    desc: "Recognized as a premier coaching institute. Introduced programming, competitive math, and spoken English programs.",
    icon: Award,
  },
  {
    year: "2025",
    title: "Digital Learning Hub",
    desc: "Launched integrated digital learning platform with performance tracking, online resources, and parent engagement system.",
    icon: TrendingUp,
  },
]

export const galleryData = [
  { src: "/gallery/classroom.jpg", label: "Classroom Excellence", desc: "Smart classrooms equipped with digital boards" },
  { src: "/gallery/computer-lab.jpg", label: "Tech Lab", desc: "Fully-equipped computer lab for practical training" },
  { src: "/gallery/teaching.jpg", label: "Interactive Learning", desc: "Engaging classroom sessions with expert faculty" },
  { src: "/gallery/students.jpg", label: "Student Community", desc: "Dedicated students pursuing academic excellence" },
  { src: "/gallery/lab-session.jpg", label: "Science in Action", desc: "Hands-on science experiments in our lab" },
  { src: "/gallery/celebration.jpg", label: "Celebrating Success", desc: "Celebrating student achievements and milestones" },
]

export const googleReviews = [
  {
    name: "Priya Sharma",
    role: "Parent",
    content: "My daughter improved from 65% to 94% in Mathematics within one year. The teaching methodology is exceptional. Every parent should consider SM Coaching for their child's academic growth.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    role: "Class 10 Student",
    content: "The computer programming classes changed my perspective on coding. I built my first app within 3 months. The practical approach makes all the difference.",
    rating: 5,
  },
  {
    name: "Neha Gupta",
    role: "Class 12 Student",
    content: "Ritik sir's teaching style is unmatched. He makes even the most difficult concepts feel simple. I scored 96% in Physics and Chemistry thanks to his guidance.",
    rating: 5,
  },
  {
    name: "Amit Joshi",
    role: "Parent",
    content: "The regular progress reports and parent-teacher meetings keep us involved in our child's education. The transparency and dedication are truly commendable.",
    rating: 5,
  },
  {
    name: "Kavita Singh",
    role: "Spoken English Student",
    content: "I went from being afraid to speak English to confidently giving presentations. The communication classes are well-structured and incredibly effective.",
    rating: 5,
  },
  {
    name: "Vikram Patel",
    role: "Competitive Exam Student",
    content: "The competitive math training helped me crack the NTSE exam. The problem-solving techniques taught here are world-class.",
    rating: 5,
  },
]


