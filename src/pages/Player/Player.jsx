import React, { useEffect, useState } from 'react'
import bai from '../../pics/assets/back_arrow_icon.png'
import { Link, useParams } from 'react-router-dom'

const Player = () => {
  const { id } = useParams();
  
  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: ""
  });

  useEffect(() => {
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzY2I1OTNhMjMwNDVjNDcyYWNkYjYxMWY1NDNmNzVkZiIsIm5iZiI6MTc1NjMwMjY0MS40NDksInN1YiI6IjY4YWYwZDMxNjZmZTIwZTk5ZGIzNzE5MSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Un8CS11EdNZlU3-I1DB_3fE-LeY7vd7pKwIPkz8la7k'
      }
    };

    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => {
        if (res.results && res.results.length > 0) {
          let trailer =
            res.results.find(v => v.type === "Trailer" && v.site === "YouTube") ||
            res.results.find(v => v.type === "Teaser" && v.site === "YouTube") ||
            res.results.find(v => v.site === "YouTube");
          if (trailer) setApiData(trailer);
        }
      })
      .catch(err => console.error(err));
  }, [id]);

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
          {apiData.name || "Trailer"}
        </h2>
      </div>

  
      <div className="w-full max-w-5xl flex justify-center">
        {apiData.key ? (
          <iframe
            className="w-full aspect-video rounded-lg"
            src={`https://www.youtube.com/embed/${apiData.key}`}
            frameBorder="0"
            title="trailer"
            allowFullScreen
          ></iframe>
        ) : (
          <p className="text-white text-center">Loading trailer...</p>
        )}
      </div>

   
      <div className="w-full max-w-5xl mt-4 flex flex-col sm:flex-row justify-between text-sm sm:text-base text-white">
        <p>Published at: {apiData.published_at?.slice(0, 10) || "N/A"}</p>
        <p>Type: {apiData.type || "N/A"}</p>
      </div>
    </div>
  )
}

export default Player
