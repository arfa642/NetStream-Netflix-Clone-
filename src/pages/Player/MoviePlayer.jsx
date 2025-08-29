import React from 'react'
import bai from '../../pics/assets/back_arrow_icon.png'
import { Link, useParams } from 'react-router-dom'
import { movieData } from '../Movie/MovieData' 

const MoviePlayer = () => {
  const { id } = useParams();

  
  const video = movieData.find(item => item.id === id);

  if (!video) {
    return (
      <div className="text-white p-10">
        <p>Video not found.</p>
        <Link to="/Movie" className="text-blue-400 underline">Back to Movies</Link>
      </div>
    );
  }

  return (
    <div>
      <div className='Player flex'>
        <Link to={'/Movie'}>
          <img 
            src={bai} 
            alt="back"
            className='block w-15 h-15 mr-2 cursor-pointer' 
          />
        </Link>
       
        <iframe
          className='block h-150'
          src={`https://www.youtube.com/embed/${video.id}`}
          height='90%' 
          width='90%' 
          frameBorder='0' 
          title={video.name}
          allowFullScreen
        ></iframe>
      </div>

      <div className='flex ml-17 justify-between w-287 text-white'>
        <p className="text-lg">Published at: {video.published_at?.slice(0, 10)}</p>

      </div>
    </div>
  )
}

export default MoviePlayer
