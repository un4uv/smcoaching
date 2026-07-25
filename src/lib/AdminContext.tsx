"use client"

import { createContext, useContext, useState, useEffect, useCallback } from "react"

type ContentData = Record<string, any>

const defaultContent: ContentData = {}

interface AdminState {
  authed: boolean
  login: (user: string, pass: string) => boolean
  logout: () => void
  content: ContentData
  updateContent: (key: string, data: any) => void
}

const AdminContext = createContext<AdminState>({
  authed: false,
  login: () => false,
  logout: () => {},
  content: {},
  updateContent: () => {},
})

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [authed, setAuthed] = useState(false)
  const [content, setContent] = useState<ContentData>({})

  useEffect(() => {
    const s = localStorage.getItem("admin_session")
    if (s === "true") setAuthed(true)
    const saved = localStorage.getItem("admin_content")
    if (saved) {
      try { setContent(JSON.parse(saved)) } catch {}
    }
  }, [])

  const login = useCallback((user: string, pass: string) => {
    if (user === "admin" && pass === "sm123") {
      setAuthed(true)
      localStorage.setItem("admin_session", "true")
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    setAuthed(false)
    localStorage.removeItem("admin_session")
  }, [])

  const updateContent = useCallback((key: string, data: any) => {
    setContent(prev => {
      const next = { ...prev, [key]: data }
      localStorage.setItem("admin_content", JSON.stringify(next))
      return next
    })
  }, [])

  return (
    <AdminContext.Provider value={{ authed, login, logout, content, updateContent }}>
      {children}
    </AdminContext.Provider>
  )
}

export const useAdmin = () => useContext(AdminContext)
