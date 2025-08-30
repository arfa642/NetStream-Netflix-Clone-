import React from 'react'
import bai from '../../pics/assets/back_arrow_icon.png'
import { Link, useParams } from 'react-router-dom'
import { data } from '../Tv/TvData' 

const TvPlayer = () => {
  const { id } = useParams()
  const video = data.find(item => item.id === id)

  if (!video) {
    return (
      <div className="text-white p-10">
        <p>Video not found.</p>
        <Link to="/Tv" className="text-blue-400 underline">
          Back to Tv Shows
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center w-full px-4 sm:px-8">

      <div className="flex items-center w-full max-w-5xl my-4">
        <Link to="/Tv">
          <img
            src={bai}
            alt="back"
            className="w-8 h-8 sm:w-10 sm:h-10 mr-3 cursor-pointer"
          />
        </Link>
        <h2 className="text-white text-lg sm:text-xl font-semibold">
          {video.name}
        </h2>
      </div>

      <div className="w-full max-w-5xl flex justify-center">
        <iframe
          className="w-full aspect-video rounded-lg"
          src={`https://www.youtube.com/embed/${video.id}`}
          frameBorder="0"
          title={video.name}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>


      <div className="w-full max-w-5xl mt-4 flex justify-between text-white text-sm sm:text-base">
        <p>Published at: {video.published_at?.slice(0, 10)}</p>
        <p>Type: {video.type || 'Trailer'}</p>
      </div>
    </div>
  )
}

export default TvPlayer
