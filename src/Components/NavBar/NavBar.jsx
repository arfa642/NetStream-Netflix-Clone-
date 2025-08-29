import React, { useEffect, useState } from 'react'
import './NavBar.css'
import icon from '/ns.png'
import search_icon from '../../pics/assets/search_icon.svg'
import bell_icon from '../../pics/assets/bell_icon.svg'
import caret_icon from '../../pics/assets/caret_icon.svg'
import profile_img from '../../pics/assets/profile_img.png'


const NavBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`NavBar flex justify-between items-center px-4 py-4 z-20 fixed  ${isScrolled ? "bg-[#141414] bg-opacity-50 backdrop-blur-md shadow-md" : "bg-transparent"}`} >

      <div className="flex items-center md:w-260">
        <img src={icon} alt="logo" className='w-40 mr-6' />
        <ul className='flex text-white'>
          <li className='m-2 cursor-pointer'>Home</li>
          <li className='m-2 cursor-pointer'>Tv Shows</li>
          <li className='m-2 cursor-pointer'>Movies</li>
          <li className='m-2 cursor-pointer'>New & popular</li>
          {/*
             <li className='m-2 cursor-pointer'>My List</li>
          <li className='m-2 cursor-pointer'>Browse by Language</li> */}

        </ul>
      </div>

      <div className="flex w-40 justify-between mr-10">
        <img src={search_icon} alt="" className='cursor-pointer' />
        <img src={bell_icon} alt="" className='cursor-pointer' />

        <div className='flex items-center relative group'>
          <img src={profile_img} alt="" className='m-2 cursor-pointer' />
          <img src={caret_icon} alt="" className='m-1 cursor-pointer' />

          <p className='cursor-pointer absolute top-16 right-0 bg-[#191919] w-max p-2 
                        opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
            Sign Out of NetStream
          </p>
        </div>
      </div>
    </div>
  )
}

export default NavBar
