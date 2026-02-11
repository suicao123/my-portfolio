"use client"

import { useState, useEffect, useRef } from "react"
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt, FaDocker, FaJava
} from "react-icons/fa"
import { 
  SiTypescript, SiNextdotjs, SiTailwindcss, SiMongodb, SiPostgresql, SiMysql, SiPhp, SiPostman, SiExpress
} from "react-icons/si"

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML5", icon: <FaHtml5 className="text-orange-600" /> },
      { name: "CSS3", icon: <FaCss3Alt className="text-blue-600" /> },
      { name: "JavaScript", icon: <FaJs className="text-yellow-500" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> },
      { name: "React", icon: <FaReact className="text-cyan-400" /> },
      { name: "Next.js", icon: <SiNextdotjs className="text-black dark:text-white" /> },
      { name: "Tailwind", icon: <SiTailwindcss className="text-cyan-500" /> },
    ]
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: <FaNodeJs className="text-green-600" /> },
      { name: "Express.js", icon: <SiExpress className="text-black dark:text-white" /> },
      { name: "Java", icon: <FaJava className="text-red-500" /> },
      { name: "PHP", icon: <SiPhp className="text-indigo-400" /> },
      { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-400" /> },
      { name: "MySQL", icon: <SiMysql className="text-blue-600" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
    ]
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
      { name: "Docker", icon: <FaDocker className="text-blue-500" /> },
      { name: "Postman", icon: <SiPostman className="text-orange-500" /> },
    ]
  }
]

export default function Skills() {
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
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section 
      id="skills" 
      ref={sectionRef} 
      className="py-24 overflow-hidden transition-colors"
    >
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Tiêu đề chính */}
        <div 
           className={`
             text-center mb-16 transition-all duration-1000 ease-out
             ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
           `}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">My Skills</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        {/* GRID 3 CỘT */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {skillCategories.map((category, catIndex) => (
            <div 
              key={catIndex} 
              className={`
                space-y-6 p-6 rounded-2xl 
                bg-white dark:bg-zinc-800 
                border border-gray-200 dark:border-zinc-700
                shadow-xl dark:shadow-none
                transition-all duration-1000 ease-out
                ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
              `}
              style={{ transitionDelay: isVisible ? `${catIndex * 200}ms` : "0ms" }}
            >
              
              {/* Tên nhóm */}
              <h3 className="text-xl font-bold text-center text-gray-900 dark:text-white border-b border-gray-200 dark:border-zinc-700 pb-3">
                {category.title}
              </h3>

              {/* Grid các icon bên trong */}
              <div className="grid grid-cols-3 gap-4 justify-items-center">
                {category.skills.map((skill, index) => {
                  const iconDelay = (catIndex * 200) + (index * 100) + 300; 

                  return (
                    <div 
                      key={index}
                      style={{ transitionDelay: isVisible ? `${iconDelay}ms` : "0ms" }}
                      className={`
                        flex flex-col items-center gap-2 group cursor-pointer
                        transition-all duration-700 cubic-bezier(0.34, 1.56, 0.64, 1)
                        ${isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-50"}
                      `}
                    >
                      <div className="text-3xl md:text-4xl group-hover:scale-110 transition-transform duration-300 bg-gray-50 dark:bg-black p-3 rounded-full shadow-sm border border-gray-100 dark:border-zinc-800">
                        {skill.icon}
                      </div>
                      
                      <p className="text-xs font-medium text-gray-500 dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-4 bg-black text-white px-2 py-1 rounded text-[10px] whitespace-nowrap z-10 pointer-events-none">
                        {skill.name}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}