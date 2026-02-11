
import Link from "next/link"
import { FaGithub, FaEnvelope, FaFileDownload, FaArrowDown } from "react-icons/fa"

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
        
      {/* === HIỆU ỨNG NỀN (GLOW) === */}
      {/* Tạo một đốm sáng mờ màu xanh phía sau để background đỡ trống */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-blue-500/20 rounded-full blur-[100px] -z-10"></div>

      {/* Container chính */}
      <div className="container px-4 md:px-6 flex flex-col items-center text-center gap-8">
        
        {/* === NỘI DUNG CHỮ (Căn giữa) === */}
        {/* Class animate-[...] giữ nguyên để chờ Intro xong mới hiện */}
        <div className="max-w-3xl space-y-8 animate-[slideDownFade_1s_ease-out_3s_both]">
            
          {/* Badge */}
          <div className="inline-block px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400 text-sm font-medium mb-2 hover:bg-blue-500/20 transition-colors cursor-default">
            ✨ Available for work
          </div>

          {/* Tiêu đề lớn - Tăng size lên một chút vì giờ nó là nhân vật chính */}
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Hi, I'm <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 inline-block text-transparent bg-clip-text pb-2">Chong Tuấn Phát</span>
          </h1>

          {/* Mô tả ngắn */}
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            A passionate <span className="font-semibold text-black dark:text-white">Full Stack Developer</span> based in Vietnam. 
            I build accessible and performant web experiences.
          </p>

          {/* Hàng nút bấm - Luôn căn giữa */}
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center pt-4">
            <Link 
                href="https://mail.google.com/mail/?view=cm&fs=1&to=phat.ktuan@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25"
            >
                <FaEnvelope size={20} />
                Contact Me
            </Link>
            
            <Link 
                href="/cv_en.pdf"
                target="_blank"
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all hover:scale-105 flex items-center justify-center gap-2"
            >
                <FaFileDownload size={20} />
                Download CV
            </Link>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-8 justify-center pt-8">
            <a 
              href="https://github.com/suicao123" 
              target="_blank" 
              className="text-gray-500 hover:text-black dark:hover:text-white transition-all hover:scale-125"
              aria-label="GitHub"
            >
                <FaGithub size={32} />
            </a>
          </div>
        </div>

      </div>

      {/* Mũi tên chỉ xuống */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <FaArrowDown size={24} />
      </div>

    </section>
  )
}