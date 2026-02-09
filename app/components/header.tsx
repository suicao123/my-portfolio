"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { ThemeToggle } from "./theme-toggle"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  
  const [showHeader, setShowHeader] = useState(false)

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
  ]

  useEffect(() => {
    // Logic: Intro mất khoảng 3s để hoàn tất (2.5s chờ + 0.5s mờ dần)
    const timer = setTimeout(() => {
      setShowHeader(true)
    }, 3100)

    return () => clearTimeout(timer)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center">
          
          <div className="flex-1 flex justify-start">
            <Link 
              href="/" 
              className={`
                text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent
                transition-all duration-700 ease-out
                ${showHeader ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"}
              `}
            >
              Portfolio.
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <Link
                key={link.name}
                href={link.href}
                // Thêm style delay để từng mục hiện ra lần lượt (stagger effect)
                // index * 100ms nghĩa là mục sau trễ hơn mục trước 0.1s
                style={{ transitionDelay: `${index * 100}ms` }} 
                className={`
                  text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 
                  transition-all duration-700 ease-out
                  ${showHeader ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"}
                `}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex-1 flex justify-end items-center gap-4">
            <div 
               className={`
                 flex items-center gap-4
                 transition-all duration-700 ease-out delay-300 
                 ${showHeader ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"}
               `}
            >
              <ThemeToggle />

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-gray-700 dark:text-gray-300 hover:text-blue-600 focus:outline-none"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 animate-in slide-in-from-top-5">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 hover:bg-gray-100 dark:hover:bg-gray-900 w-full text-center"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}