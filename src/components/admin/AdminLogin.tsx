"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { X, Lock, LogIn } from "lucide-react"
import { useAdmin } from "@/lib/AdminContext"

export default function AdminLogin({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter()
  const [user, setUser] = useState("")
  const [pass, setPass] = useState("")
  const [err, setErr] = useState("")
  const { login } = useAdmin()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setErr("")
    if (login(user, pass)) {
      setUser("")
      setPass("")
      onClose()
      router.push("/admin")
    } else {
      setErr("Invalid credentials")
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass rounded-2xl p-8 w-full max-w-sm mx-4"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Lock size={18} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-heading font-semibold text-white">Admin Access</h3>
                  <p className="text-xs text-paragraph">Enter credentials</p>
                </div>
              </div>
              <button onClick={onClose} className="text-paragraph hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-paragraph mb-1.5">Username</label>
                <input
                  value={user}
                  onChange={(e) => setUser(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl glass text-white text-sm outline-none focus:border-primary/50 transition-colors"
                  placeholder="admin"
                />
              </div>
              <div>
                <label className="block text-xs text-paragraph mb-1.5">Password</label>
                <input
                  type="password"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl glass text-white text-sm outline-none focus:border-primary/50 transition-colors"
                  placeholder="••••••"
                />
              </div>

              {err && <p className="text-xs text-red-400">{err}</p>}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white rounded-full bg-gradient-to-r from-primary to-secondary hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] transition-all duration-300"
              >
                <LogIn size={16} />
                Sign In
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
