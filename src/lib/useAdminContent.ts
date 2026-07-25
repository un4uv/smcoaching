"use client"

import { useState, useEffect } from "react"

export const ADMIN_CONTENT_KEY = "admin_content"

export function useAdminContent() {
  const [content, setContent] = useState<Record<string, any>>({})

  useEffect(() => {
    try {
      const raw = localStorage.getItem(ADMIN_CONTENT_KEY)
      if (raw) setContent(JSON.parse(raw))
    } catch {}
  }, [])

  const get = (key: string, fallback: string) => content[key] ?? fallback

  return { content, get }
}
