"use client"
import { useEffect } from "react"

export default function NoScroll() {
  useEffect(() => {
    document.documentElement.style.overflow = "hidden"
    return () => {
      document.documentElement.style.overflow = ""
    }
  }, [])
  return null
}
