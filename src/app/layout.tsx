import type { Metadata } from "next"
import { Sora, Inter } from "next/font/google"
import "./globals.css"
import { Shell } from "@/components/layout"
import { ThemeProvider } from "@/lib/ThemeProvider"
import { AdminProvider } from "@/lib/AdminContext"

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "SM Coaching Academic & Computer | Premium Education",
  description:
    "SM Coaching Academic & Computer — Empowering students with academic excellence and computer proficiency. Led by founder Ritik Shukla.",
  keywords: ["coaching", "academic", "computer", "education", "Ritik Shukla"],
  openGraph: {
    title: "SM Coaching Academic & Computer",
    description: "Premium coaching for academic and computer excellence.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{document.documentElement.classList.toggle("dark",localStorage.getItem("theme")!=="light")}catch(e){}})()`,
        }} />
        <AdminProvider>
          <ThemeProvider>
            <Shell>{children}</Shell>
          </ThemeProvider>
        </AdminProvider>
      </body>
    </html>
  )
}
