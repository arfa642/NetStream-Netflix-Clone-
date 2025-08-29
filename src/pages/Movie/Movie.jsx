import React, { useEffect, useRef, useState } from 'react'
import { movieData } from './MovieData';
import { Link } from 'react-router-dom';
import NavBar from '../../Components/NavBar/NavBar';

const Movie = () => {

  return (
    <div className='relative'>
      <NavBar sc={0}/>
      <div className="titlecards ml-12 absolute top-15 ">
        <h2 className="text-3xl mt-7 mb-3 font-bold ">  Movies</h2>


        <div
          className="grid grid-cols-3 gap-4  "

        >
          {movieData.map((card, index) => (
            <Link to={`/MoviePlayer/${card.id}`} key={index} className='1fr m-7' >
              <img
                src={card.img}
                alt={card.name}
                className=" rounded-md cursor-pointer"
              />
              <p className="text-white text-2xl mt-2  ">{card.name}</p>
            </Link>


          ))}
        </div>
      </div>
    </div>

  );
};

export default Movie;

