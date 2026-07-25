"use client"

import { useEffect, useState } from "react"

function parseValue(val: string): { num: number; suffix: string } {
  const match = val.match(/^([\d,]+\.?\d*)(.*)$/)
  if (!match) return { num: 0, suffix: val }
  const raw = match[1].replace(/,/g, "")
  return { num: parseFloat(raw), suffix: match[2] }
}

let loadingDone = false
if (typeof window !== "undefined") {
  window.addEventListener("loadingcomplete", () => { loadingDone = true }, { once: true })
}

export function CountUp({ value, delay = 0 }: { value: string; delay?: number }) {
  const [display, setDisplay] = useState(value)
  const [ready, setReady] = useState(loadingDone)
  const { num, suffix } = parseValue(value)

  useEffect(() => {
    if (ready) return
    if (loadingDone) { setReady(true); return }
    const handler = () => setReady(true)
    window.addEventListener("loadingcomplete", handler, { once: true })
    return () => window.removeEventListener("loadingcomplete", handler)
  }, [ready])

  useEffect(() => {
    if (!ready) return
    let raf: number
    let cancelled = false

    const duration = 2000
    const startTime = performance.now() + delay * 1000
    const isInt = Number.isInteger(num)

    function tick(now: number) {
      if (cancelled) return
      if (now < startTime) {
        raf = requestAnimationFrame(tick)
        return
      }
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = eased * num
      if (isInt) {
        setDisplay(Math.round(current).toLocaleString())
      } else {
        setDisplay(current.toFixed(1))
      }
      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => { cancelled = true; cancelAnimationFrame(raf) }
  }, [num, delay, ready])

  return <span className="tabular-nums">{display}{suffix}</span>
}
