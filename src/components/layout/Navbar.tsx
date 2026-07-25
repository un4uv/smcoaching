"use client"

import { useState, useRef, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Shield } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useScrollPosition } from "@/hooks/useScrollPosition"
import { NAV_LINKS } from "@/lib/constants"
import { ThemeToggle } from "@/components/ui/ThemeToggle"
import { useAdmin } from "@/lib/AdminContext"
import AdminLogin from "@/components/admin/AdminLogin"

export default function Navbar() {
  const router = useRouter()
  const scrolled = useScrollPosition(50)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const lastTap = useRef(0)
  const { authed } = useAdmin()

  const handleLogoClick = useCallback(() => {
    if (authed) {
      router.push("/admin")
      return
    }
    const now = Date.now()
    if (now - lastTap.current < 500) {
      setLoginOpen(true)
      lastTap.current = 0
    } else {
      lastTap.current = now
    }
  }, [authed, router])

  return (
    <>
      <AdminLogin open={loginOpen} onClose={() => setLoginOpen(false)} />

      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-bg/80 backdrop-blur-xl border-b border-border"
            : "bg-transparent"
        }`}
      >
        <nav className="container-premium flex items-center justify-between px-6 py-3">
          <button onClick={handleLogoClick} className="flex items-center gap-3 cursor-pointer">
            <Image
              src="/logos/logo.png"
              alt="SM Coaching"
              width={42}
              height={42}
              className="rounded-xl object-cover"
            />
            <div className="hidden sm:block">
              <span className="text-white font-heading font-semibold text-lg tracking-tight">
                SM Coaching
              </span>
              <span className="text-paragraph text-xs block leading-tight">Academic & Computer</span>
            </div>
          </button>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative px-4 py-2 text-sm text-paragraph hover:text-white transition-colors duration-300 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary rounded-full transition-all duration-300 group-hover:w-4" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {authed && (
              <Link
                href="/admin"
                className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full glass text-primary hover:text-white transition-colors"
              >
                <Shield size={12} />
                Admin
              </Link>
            )}
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden relative z-50 w-10 h-10 flex items-center justify-center rounded-xl glass text-white"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-6"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                onClick={() => setMobileOpen(false)}
                className="text-2xl font-heading font-semibold text-white hover:text-primary transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
            {authed && (
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="text-2xl font-heading font-semibold text-primary hover:text-white transition-colors"
              >
                Admin Panel
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
