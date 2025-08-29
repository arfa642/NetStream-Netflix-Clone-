import React from 'react'
import bai from '../../pics/assets/back_arrow_icon.png'
import { Link } from 'react-router-dom'

const PlayWednesday = () => {
  return (
    <div>
      <div className='Player flex'>
        <Link to={'/'} >
          <img 
            src={bai} 
            alt="back"
            className='block w-15 h-15 mr-2' 
          />
        </Link>

        <iframe
          className='block h-150'
          src="https://www.youtube.com/embed/Di310WS8zLk"
          height="90%" 
          width="90%" 
          frameBorder="0" 
          title="trailer"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>

      <div className='flex ml-17 justify-between w-287'>
        <p>Published at: 7/28/2025 </p>
        <p>Type: Trailer</p>
      </div>
    </div>
  )
}

export default PlayWednesday
