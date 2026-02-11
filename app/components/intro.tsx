"use client"

import { useState, useEffect } from "react"

export default function Intro() {
  const [isFadingOut, setIsFadingOut] = useState(false)
  const [isVisible, setIsVisible] = useState(true)

  const [showText, setShowText] = useState(false)

  useEffect(() => {
    const timerShowText = setTimeout(() => {
      setShowText(true)
    }, 100)

    const timerFadeOut = setTimeout(() => {
      setIsFadingOut(true)
    }, 2500)

    const timerRemove = setTimeout(() => {
      setIsVisible(false)
    }, 3000)

    return () => {
      clearTimeout(timerShowText)
      clearTimeout(timerFadeOut)
      clearTimeout(timerRemove)
    }
  }, [])

  if (!isVisible) return null

  return (
    <div
      className={`
        fixed inset-0 z-50 flex flex-col items-center justify-center
        bg-white dark:bg-neutral-950
        transition-opacity duration-500 ease-in-out
        ${isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100"}
      `}
    >
      <div className="text-center px-4">
        <h1
          className={`
            text-4xl md:text-6xl font-bold mb-4 text-black dark:text-white
            transition-all duration-700 ease-out
            ${showText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
          `}
        >
          Chong tuấn Phát
        </h1>
        
        <p
          className={`
            text-xl text-gray-600 dark:text-gray-400
            transition-all duration-700 ease-out delay-300
            ${showText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
          `}
        >
          Web Developer
        </p>

        {/* <div 
           className={`
             mt-8 h-1 w-32 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden mx-auto
             transition-all duration-700 ease-out delay-500
             ${showText ? "opacity-100" : "opacity-0"}
           `}
        >
          <div className="h-full bg-blue-600 animate-[loading_2s_ease-in-out_infinite] w-full origin-left"></div>
        </div> */}
      </div>
    </div>
  )
}