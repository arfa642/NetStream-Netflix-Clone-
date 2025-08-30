import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import icon from '/ns.png';
import search_icon from '../../pics/assets/search_icon.svg';
import bell_icon from '../../pics/assets/bell_icon.svg';
import caret_icon from '../../pics/assets/caret_icon.svg';
import profile_img from '../../pics/assets/profile_img.png';
import { logOut } from '../../firebase';
import SearchBar from './SearchBar';

const NavBar = ({ sc }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearchBar, setShowSearchBar] = useState(false);

  const toggleSearchBar = () => setShowSearchBar(prev => !prev);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > (sc ?? 300));
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sc]);

  return (
    <div
      className={`NavBar flex justify-between items-center px-4 py-4 z-20 fixed w-full
      ${isScrolled ? "bg-[#141414] bg-opacity-50 backdrop-blur-md shadow-md" : "bg-transparent"}`}
    >
    
      <div className="flex items-center md:w-260">
        <img src={icon} alt="NetStream logo" className="w-40 mr-6" />
        <ul className="flex text-white">
          <li className="m-2 cursor-pointer">
            <NavLink to="/" className={({ isActive }) => isActive ? "text-red-500" : ""}>
              Home
            </NavLink>
          </li>
          <li className="m-2 cursor-pointer">
            <NavLink to="/Tv" className={({ isActive }) => isActive ? "text-red-500" : ""}>
              Tv Shows
            </NavLink>
          </li>
          <li className="m-2 cursor-pointer">
            <NavLink to="/Movie" className={({ isActive }) => isActive ? "text-red-500" : ""}>
              Movies
            </NavLink>
          </li>
        </ul>
      </div>

   
      <div className="flex items-center gap-5 mr-10">
        {showSearchBar && <SearchBar />}
        <img src={search_icon} alt="Search" className="cursor-pointer" onClick={toggleSearchBar} />
        <img src={bell_icon} alt="Notifications" className="cursor-pointer" />

        <div className="flex items-center relative group">
          <img src={profile_img} alt="Profile" className="m-2 cursor-pointer" />
          <img src={caret_icon} alt="Caret" className="m-1 cursor-pointer" />
          <button
            className="cursor-pointer absolute top-16 right-0 bg-[#191919] w-max p-2 
                       opacity-0 group-hover:opacity-100 transition-opacity duration-300 underline text-white"
            onClick={logOut}
          >
            Sign Out of NetStream
          </button>
        </div>
      </div>
    </div>
  );
};

export default NavBar;