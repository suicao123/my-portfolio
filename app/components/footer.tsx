"use client"

import { FaGithub, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa"

export default function Footer() {
  return (
    <footer className="w-full bg-white dark:bg-zinc-950 border-t border-gray-100 dark:border-zinc-800">
      
      {/* Thay vì dùng 'container mx-auto' (bị giới hạn chiều rộng),
         ta dùng 'w-full px-8 md:px-16' để nó trải dài ra 2 bên.
      */}
      <div className="w-full px-6 md:px-12 lg:px-24 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* === CÁNH TRÁI: TÊN & BẢN QUYỀN === */}
        <div className="flex flex-col items-center md:items-start gap-1">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white tracking-wide">
                Chong Tuấn Phát
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
                &copy; {new Date().getFullYear()} All rights reserved.
            </p>
        </div>

        {/* === CÁNH PHẢI: SOCIALS & LIÊN HỆ === */}
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12">
            
            {/* Contact Text (Email/Location) */}
            <div className="flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-400">
                <a 
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=phat.ktuan@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-600 transition-colors flex items-center gap-2"
                >
                   <FaEnvelope /> Contact Me
                </a>
                <span className="hidden md:inline text-gray-300 dark:text-zinc-700">|</span>
                <span className="flex items-center gap-2">
                   <FaMapMarkerAlt /> Ho Chi Minh City
                </span>
            </div>

            {/* Social Icons (Nút tròn nổi bật) */}
            <div className="flex items-center gap-3">
                <a 
                    href="https://github.com/suicao123" 
                    target="_blank" 
                    className="p-2.5 bg-gray-100 dark:bg-zinc-900 rounded-full text-gray-600 dark:text-gray-400 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
                >
                    <FaGithub size={18} />
                </a>
                {/* <a 
                    href="https://linkedin.com" 
                    target="_blank" 
                    className="p-2.5 bg-gray-100 dark:bg-zinc-900 rounded-full text-gray-600 dark:text-gray-400 hover:bg-blue-600 hover:text-white transition-all"
                >
                    <FaLinkedin size={18} />
                </a>
                <a 
                    href="https://facebook.com" 
                    target="_blank" 
                    className="p-2.5 bg-gray-100 dark:bg-zinc-900 rounded-full text-gray-600 dark:text-gray-400 hover:bg-blue-600 hover:text-white transition-all"
                >
                    <FaFacebook size={18} />
                </a> */}
            </div>

        </div>

      </div>
    </footer>
  )
}