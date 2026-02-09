"use client"

import * as React from "react"
import { useTheme } from "next-themes"

export function ThemeToggle() {
  const { setTheme, theme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  // Chỉ hiển thị UI khi đã chạy ở client (tránh lỗi Hydration)
  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="p-2 rounded-full border border-gray-400 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all cursor-pointer"
      aria-label="Toggle Dark Mode"
    >
      {theme === "light" ? "🌙" : "🌞"}
    </button>
  )
}