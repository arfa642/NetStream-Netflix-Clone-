import React from 'react';
import { movieData } from './MovieData';
import { Link } from 'react-router-dom';
import NavBar from '../../Components/NavBar/NavBar';

const Movie = () => {
  return (
    <div className="relative min-h-screen bg-black">
      <NavBar sc={0} />
      <div className="titlecards px-4 sm:px-8 md:px-12 lg:px-16 pt-20">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6">
          Movies
        </h2>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {movieData.map((card, index) => (
            <Link
              to={`/MoviePlayer/${card.id}`}
              key={index}
              className="transition transform hover:scale-105"
            >
              <img
                src={card.img}
                alt={card.name}
                className="rounded-xl cursor-pointer w-full h-60 object-cover"
              />
              <p className="text-white text-lg sm:text-xl mt-3 font-medium">
                {card.name}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Movie;
