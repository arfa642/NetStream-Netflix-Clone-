import React from 'react'
import { FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="flex flex-col items-center justify-center mt-10 px-4 sm:px-8 md:px-16  flex-1">
      <div className="flex justify-center items-center w-full bg-black border border-amber-400 rounded-2xl">
        <div className="text-center p-6 text-white w-full">
          <p className="text-red-500 text-sm sm:text-base md:text-lg">
            NetStream is a Copy of Netflix created by Muhammad Arfa
          </p>
          <p className="mt-2 text-sm sm:text-base md:text-lg">
            You can Contact me through:
          </p>
          <div className="mt-3 flex justify-center space-x-6 sm:space-x-8">
            <a
              href="https://wa.me/923244891313"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-500 text-3xl sm:text-4xl hover:scale-110 transition-transform"
            >
              <FaWhatsapp />
            </a>
            <a
              href="https://www.linkedin.com/in/muhammad-arfa-2a6b6b355"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 text-3xl sm:text-4xl hover:scale-110 transition-transform"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/arfa642/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 text-3xl sm:text-4xl hover:scale-110 transition-transform"
            >
              <FaGithub />
            </a>
          </div>
        </div>
      </div>
      <div className="mt-4 text-center">
        <p className="text-[#7A8581] text-sm sm:text-base md:text-lg">
          &copy; 2025 Muhammad Arfa
        </p>
      </div>
    </div>
  )
}

export default Footer
