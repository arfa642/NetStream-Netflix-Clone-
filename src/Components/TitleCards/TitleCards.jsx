import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import cards_data from '../../pics/assets/cards/Cards_data'
import { Link } from 'react-router-dom';

const TitleCards = ({ title, category }) => {
  const list = useRef();
  const [APIData,setAPIData] = useState([])

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzY2I1OTNhMjMwNDVjNDcyYWNkYjYxMWY1NDNmNzVkZiIsIm5iZiI6MTc1NjMwMjY0MS40NDksInN1YiI6IjY4YWYwZDMxNjZmZTIwZTk5ZGIzNzE5MSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Un8CS11EdNZlU3-I1DB_3fE-LeY7vd7pKwIPkz8la7k'
    }
  };


  const handleWheel = (e) => {
    e.preventDefault();
    if (list.current) {
      list.current.scrollLeft += e.deltaY;
    }
  };

  useEffect(() => {

    fetch(`https://api.themoviedb.org/3/movie/${category}?language=en-US&page=1`, options)
      .then(res => res.json())
      .then(res => setAPIData(res.results))
      .catch(err => console.error(err));
    if (list.current) {
      list.current.addEventListener('wheel', handleWheel, { passive: false });
    }

    return () => {

      if (list.current) {
        list.current.removeEventListener('wheel', handleWheel);
      }
    };

  }, []);

  return (
    <div className="titlecards md:ml-12 ml-3">
      <h2 className="text-xl mt-7 mb-3 font-bold">{title}</h2>


      <div
        className="flex flex-row md:gap-4 overflow-x-auto scrollbar-hide w-122 md:w-299"
        ref={list}
      >
        {APIData.map((card, index) => (
          <Link to={`/player/${card.id}`} key={index} className="shrink-0">
            <img
              src={`https://image.tmdb.org/t/p/w500//`+ card.backdrop_path}
              alt={card.name}
              className="md:w-60 w-40 h-auto rounded-md cursor-pointer md:m-auto mr-2"
            />
             <p className="text-white mt-2 md:w-55 w-38 ">{card.original_title}</p> 

          </Link>
        ))}
      </div>
    </div>
  );
};

export default TitleCards;
