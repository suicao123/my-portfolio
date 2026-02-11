"use client"

import { useState, useEffect, useRef } from "react"

export default function About() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section 
      id="about" 
      ref={sectionRef} 
      // === THAY ĐỔI MÀU NỀN Ở ĐÂY ===
      // Light Mode: bg-blue-50 (Xanh nhạt dễ chịu)
      // Dark Mode: bg-zinc-900 (Xám đen đậm đà, không mờ nữa)
      className="py-20 bg-blue-50 dark:bg-zinc-900 transition-colors overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6">
        
        {/* === PHẦN 1: TIÊU ĐỀ === */}
        <div 
            className={`
                text-center mb-12 
                transition-all duration-1000 ease-out
                ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
            `}
        >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">About Me</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        {/* === PHẦN 2: NỘI DUNG === */}
        <div className="max-w-3xl mx-auto">
            <div className="space-y-6 text-center">
                
                {/* Slogan */}
                <h3 
                    style={{ transitionDelay: "200ms" }}
                    className={`
                        text-2xl font-bold text-gray-800 dark:text-gray-100
                        transition-all duration-1000 ease-out
                        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                    `}
                >
                    A dedicated Full Stack Developer based in Vietnam
                </h3>
                
                {/* Đoạn 1 */}
                <p 
                    style={{ transitionDelay: "400ms" }}
                    className={`
                        text-gray-700 dark:text-gray-300 leading-relaxed text-lg font-medium
                        transition-all duration-1000 ease-out
                        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                    `}
                >
                    I embrace the challenge of building web applications from scratch. 
                    My journey started with a curiosity about how websites work, and it has evolved into a passion for creating seamless digital experiences.
                </p>

                {/* Đoạn 2 */}
                <p 
                    style={{ transitionDelay: "600ms" }}
                    className={`
                        text-gray-700 dark:text-gray-300 leading-relaxed text-lg font-medium
                        transition-all duration-1000 ease-out
                        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                    `}
                >
                    I specialize in both <span className="font-bold text-blue-700 dark:text-blue-400">Frontend</span> (making things look good) and <span className="font-bold text-blue-700 dark:text-blue-400">Backend</span> (making things work smoothly). I'm always eager to learn new technologies and improve my coding skills.
                </p>

            </div>
        </div>

      </div>
    </section>
  )
}