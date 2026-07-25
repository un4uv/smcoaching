"use client"

import { useMouseGlow } from "@/hooks/useMousePosition"

export function MouseGlow() {
  const ref = useMouseGlow()

  return (
    <div
      ref={ref}
      className="fixed pointer-events-none z-0"
      style={{
        width: "600px",
        height: "600px",
        left: "calc(var(--x, 0) * 1px - 300px)",
        top: "calc(var(--y, 0) * 1px - 300px)",
        background:
          "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 60%)",
        transition: "left 0.3s ease-out, top 0.3s ease-out",
      }}
    />
  )
}
