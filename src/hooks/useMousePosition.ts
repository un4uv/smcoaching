"use client"

import { useEffect, useRef } from "react"

export function useMouseGlow() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (ref.current) {
        ref.current.style.setProperty("--x", `${e.clientX}px`)
        ref.current.style.setProperty("--y", `${e.clientY}px`)
      }
    }
    window.addEventListener("mousemove", handleMouse)
    return () => window.removeEventListener("mousemove", handleMouse)
  }, [])

  return ref
}
