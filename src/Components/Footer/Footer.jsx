import React from 'react'
import { FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <div className='flex flex-col items-center'>
      <div className='flex justify-center align-middle  items-center mt-10 md:w-250 w-100 '>
        <div className="text-center p-4 bg-black text-white border-2 w-150 rounded-2xl border-amber-400">
          <p className='text-red-500 text-sm md:text-md '>
            NetStream is a Copy of Netflix created by Muhammad Arfa
          </p>
          <p>You can Contact me through:</p>

          <div className="mt-2">
            <a
              href="https://wa.me/923244891313"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-green-500 text-4xl mx-2"
            >
              <FaWhatsapp />
            </a>
            <a
              href="https://www.linkedin.com/in/muhammad-arfa-2a6b6b355"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-blue-500 text-4xl mx-2"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/arfa642/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-gray-400 text-4xl mx-2"
            >
              <FaGithub />
            </a>
          </div>
        </div>
      </div>


      <div className="mt-3 text-center">
        <p className="text-[#7A8581] ml-30 text-xl md:text-2xl ">&copy; 2025 Muhammad Arfa</p>
      </div>
    </div>
  )
}

export default Footer
