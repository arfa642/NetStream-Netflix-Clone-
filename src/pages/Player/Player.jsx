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

  { //uuu
    }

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
    <div>
      <div className='Player flex'>
        <Link to={'/'} >
           <img src={bai} alt="back"
          className='block w-15 h-15 mr-2' />
        </Link>
       
        <iframe className='block h-150'
          src={`https://www.youtube.com/embed/${apiData.key}`}
          height='90%' width='90%' frameBorder='0' title='trailer'
          allowFullScreen>
        </iframe>
      </div>
      <div className='flex ml-17 justify-between w-287'>
        <p>Published at: {apiData.published_at?.slice(0, 10)}</p>
       
        <p>Type: {apiData.type}</p>
      </div>
    </div>
  )
}

export default Player
