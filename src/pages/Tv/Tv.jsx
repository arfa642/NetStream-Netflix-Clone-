import React, { useEffect, useRef, useState } from 'react'
import { data } from './TvData'
import { Link } from 'react-router-dom';
import NavBar from '../../Components/NavBar/NavBar';

const Tv = () => {

  return (
    <div className='relative'>
      <NavBar sc={0}/>
      <div className="titlecards ml-12 absolute top-15 ">
        <h2 className="text-3xl mt-7 mb-3 font-bold ">Tv Shows</h2>


        <div
          className="grid grid-cols-3 gap-4  "

        >
          {data.map((card, index) => (
            <Link to={`/Tvplayer/${card.id}`} key={index} className='1fr m-7' >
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

export default Tv;

