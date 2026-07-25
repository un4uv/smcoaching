"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

let shown = false

export default function LoadingScreen() {
  const [show, setShow] = useState(!shown)

  useEffect(() => {
    if (shown) { setShow(false); return }
    shown = true
    const timer = setTimeout(() => {
      setShow(false)
      window.dispatchEvent(new Event("loadingcomplete"))
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] bg-bg flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src="/logos/logo.png"
                alt="SM Coaching"
                width={80}
                height={80}
                className="rounded-2xl object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-center"
            >
              <h1 className="text-2xl font-heading font-bold text-white">SM Coaching</h1>
              <p className="text-sm text-paragraph mt-1">Academic & Computer</p>
              <p className="text-[10px] text-paragraph/40 mt-3 tracking-[0.2em] uppercase">Made by Harshu</p>
            </motion.div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="h-[3px] rounded-full bg-gradient-to-r from-primary to-secondary mt-2"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
