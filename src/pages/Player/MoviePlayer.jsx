import React from 'react'
import bai from '../../pics/assets/back_arrow_icon.png'
import { Link, useParams } from 'react-router-dom'
import { movieData } from '../Movie/MovieData'

const MoviePlayer = () => {
  const { id } = useParams();
  const video = movieData.find(item => item.id === id);

  if (!video) {
    return (
      <div className="text-white p-6 sm:p-10 text-center">
        <p className="text-base sm:text-lg">Video not found.</p>
        <Link to="/Movie" className="text-blue-400 underline text-sm sm:text-base">Back to Movies</Link>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center">
      <div className="flex items-center w-full px-4 sm:px-8 py-4">
        <Link to={'/Movie'}>
          <img 
            src={bai} 
            alt="back"
            className="w-8 h-8 sm:w-10 sm:h-10 cursor-pointer mr-3"
          />
        </Link>
        <h2 className="text-white text-lg sm:text-xl font-semibold">{video.name}</h2>
      </div>

      <div className="w-full flex justify-center">
        <iframe
          className="w-full max-w-5xl aspect-video rounded-lg"
          src={`https://www.youtube.com/embed/${video.id}`}
          frameBorder="0"
          title={video.name}
          allowFullScreen
        ></iframe>
      </div>

      <div className="w-full max-w-5xl px-4 sm:px-8 mt-4">
        <p className="text-white text-sm sm:text-base">
          Published at: {video.published_at?.slice(0, 10)}
        </p>
      </div>
    </div>
  )
}

export default MoviePlayer
