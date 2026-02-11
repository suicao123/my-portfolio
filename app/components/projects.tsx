"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { FaGithub, FaExternalLinkAlt, FaChevronDown, FaChevronUp } from "react-icons/fa"

// DỮ LIỆU DỰ ÁN TỪ CV CỦA BẠN
const projectsData = [
  {
    title: "Social Network Website",
    description: "A fullstack social networking platform featuring real-time chat with Socket.io, post creation, likes, comments, and friend connections. Includes JWT-based authentication and an admin dashboard.",
    // Ảnh minh họa: Mạng xã hội / Chat
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop",
    tags: ["React", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Socket.io"],
    gitUrl: "https://github.com/suicao123/webSocial-FE", // Link Frontend
    previewUrl: "#", // Chưa có link demo live
  },
  {
    title: "Weather Forecast Website",
    description: "A modern weather application allowing users to search for cities and view daily plus 7-day forecasts. Displays weather data for nearby locations using OpenWeatherMap API.",
    // Ảnh minh họa: Thời tiết
    image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=1000&auto=format&fit=crop",
    tags: ["ReactJS", "TypeScript", "OpenWeatherMap API"],
    gitUrl: "https://github.com/suicao123/my-weather-app",
    previewUrl: "https://weatherhub-six.vercel.app",
  },
  {
    title: "Online Course Platform",
    description: "An e-learning platform managing users, courses, and transactions. Features video learning content, Google/Facebook login integration, and MoMo Wallet payment gateway.",
    // Ảnh minh họa: Học tập / Laptop
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1000&auto=format&fit=crop",
    tags: ["PHP", "MySQL", "MoMo Payment"],
    gitUrl: "https://github.com/suicao123/website-bankhoahoc",
    previewUrl: "http://thweb-khoahoc.infinityfree.me",
  },
  {
    title: "Hotel Management App",
    description: "A desktop application for hotel administration. Manages room bookings, services, data storage, and checkout payment processing with a robust SQL Server database.",
    // Ảnh minh họa: Khách sạn / Quầy lễ tân
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000&auto=format&fit=crop",
    tags: ["C#", "SQL Server", ".NET"],
    gitUrl: "#", // Placeholder nếu chưa có link cụ thể
    previewUrl: "#", // App desktop không có link web
  },
]

// Mặc định hiện 3 dự án đầu, bấm nút sẽ hiện cái thứ 4
const INITIAL_PROJECTS = 3;

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false)
  const [visibleCount, setVisibleCount] = useState(INITIAL_PROJECTS)
  const sectionRef = useRef<HTMLElement>(null)

  const toggleShowMore = () => {
    if (visibleCount === INITIAL_PROJECTS) {
      setVisibleCount(projectsData.length)
    } else {
      setVisibleCount(INITIAL_PROJECTS)
    }
  }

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
      id="projects" 
      ref={sectionRef} 
      className="py-24 transition-colors"
    >
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Tiêu đề */}
        <div 
           className={`
             text-center mb-16 transition-all duration-1000 ease-out
             ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
           `}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">Featured Projects</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        {/* Grid Dự án */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.slice(0, visibleCount).map((project, index) => (
            <div 
              key={index}
              style={{ transitionDelay: isVisible ? `${(index % 3) * 200}ms` : "0ms" }}
              className={`
                group bg-white dark:bg-zinc-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-zinc-700 shadow-lg hover:shadow-2xl transition-all duration-500 ease-out hover:-translate-y-2
                ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
              `}
            >
              
              {/* Hình ảnh & Overlay */}
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                />

                {/* Overlay đen + Nút bấm */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-[2px]">
                    
                    {/* Nút Code (Chỉ hiện nếu có link khác #) */}
                    {project.gitUrl !== "#" && (
                      <a 
                          href={project.gitUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-gray-900 font-bold hover:bg-blue-600 hover:text-white transition-all transform hover:scale-105 shadow-lg"
                      >
                          <FaGithub size={20} /> Code
                      </a>
                    )}

                    {/* Nút Demo (Chỉ hiện nếu có link khác #) */}
                    {project.previewUrl !== "#" && (
                      <a 
                          href={project.previewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-white text-white font-bold hover:bg-white hover:text-gray-900 transition-all transform hover:scale-105 shadow-lg"
                      >
                          <FaExternalLinkAlt size={18} /> Demo
                      </a>
                    )}

                </div>
              </div>

              {/* Nội dung text */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                    {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                        <span 
                            key={tagIndex} 
                            className="px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-zinc-700 text-gray-600 dark:text-gray-300 rounded-full"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Nút Show More */}
        {projectsData.length > INITIAL_PROJECTS && (
            <div className="text-center mt-12">
                <button 
                    onClick={toggleShowMore}
                    className="
                        inline-flex items-center gap-2 px-8 py-3 rounded-full 
                        bg-white dark:bg-zinc-800 text-gray-900 dark:text-white font-medium
                        border border-gray-200 dark:border-zinc-700 shadow-sm hover:shadow-md
                        transition-all hover:-translate-y-1 active:scale-95
                    "
                >
                    {visibleCount === INITIAL_PROJECTS ? (
                        <>Show More Projects <FaChevronDown /></>
                    ) : (
                        <>Show Less <FaChevronUp /></>
                    )}
                </button>
            </div>
        )}

      </div>
    </section>
  )
}