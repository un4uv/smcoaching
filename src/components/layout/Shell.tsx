"use client"

import { usePathname } from "next/navigation"
import { SmoothScroll, Navbar, LoadingScreen } from "."

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith("/admin")

  if (isAdmin) return <>{children}</>

  return (
    <>
      <LoadingScreen />
      <SmoothScroll>
        <Navbar />
        <main>{children}</main>
      </SmoothScroll>
      <div className="noise-overlay" />
    </>
  )
}
