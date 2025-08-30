import React from 'react'
import bai from '../../pics/assets/back_arrow_icon.png'
import { Link } from 'react-router-dom'

const PlayWednesday = () => {
  return (
    <div className="flex flex-col items-center w-full px-4 sm:px-8">
    
      <div className="flex items-center w-full max-w-5xl my-4">
        <Link to={'/'}>
          <img 
            src={bai} 
            alt="back"
            className="w-8 h-8 sm:w-10 sm:h-10 cursor-pointer mr-3"
          />
        </Link>
        <h2 className="text-white text-lg sm:text-xl font-semibold">
          Wednesday Trailer
        </h2>
      </div>

  
      <div className="w-full max-w-5xl flex justify-center">
        <iframe
          className="w-full aspect-video rounded-lg"
          src="https://www.youtube.com/embed/Di310WS8zLk"
          frameBorder="0"
          title="Wednesday Trailer"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>

     
      <div className="w-full max-w-5xl mt-4 flex flex-col sm:flex-row justify-between text-sm sm:text-base text-white">
        <p>Published at: 2025-07-28</p>
        <p>Type: Trailer</p>
      </div>
    </div>
  )
}

export default PlayWednesday
