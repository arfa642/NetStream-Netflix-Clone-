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
  const closeSearchBar = () => setShowSearchBar(false);

  // ESC key listener for closing searchbar
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeSearchBar();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > (sc ?? 300));
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sc]);

  return (
    <div
      className={`NavBar px-4 py-4 z-20 fixed w-full flex items-center justify-between
      ${isScrolled ? "bg-[#141414] bg-opacity-50 backdrop-blur-md shadow-md" : "bg-transparent"}`}
    >
      {/* sm: logo + icons ek sath left */}
      <div className="flex items-center md:hidden w-full">
        {/* Agar searchbar open hai → sirf searchbar show hoga */}
        {showSearchBar ? (
          <div className="w-full">
            <SearchBar />
          </div>
        ) : (
          <>
            <img src={icon} alt="NetStream logo" className="w-24 mr-3" />
            <div className="flex items-center gap-3 ml-2">
              <img src={search_icon} alt="Search" className="cursor-pointer w-6" onClick={toggleSearchBar} />
              <img src={bell_icon} alt="Notifications" className="cursor-pointer w-6" />
              <div className="flex items-center relative group">
                <img src={profile_img} alt="Profile" className="w-8 h-8 rounded-full cursor-pointer" />
                <img src={caret_icon} alt="Caret" className="w-4 cursor-pointer" />
                <button
                  className="cursor-pointer absolute top-12 right-0 bg-[#191919] w-max p-2 
                          opacity-0 group-hover:opacity-100 transition-opacity duration-300 underline text-white"
                  onClick={logOut}
                >
                  Sign Out of NetStream
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* md+ layout: logo + links left, icons right */}
      <div className="hidden md:flex justify-between items-center w-full">
        <div className="flex items-center">
          <img src={icon} alt="NetStream logo" className="md:w-40 w-28 mr-4" />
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

        <div className="flex items-center gap-4">
          {showSearchBar && (
            <div className="w-60">
              <SearchBar />
            </div>
          )}
          <img src={search_icon} alt="Search" className="cursor-pointer w-6" onClick={toggleSearchBar} />
          <img src={bell_icon} alt="Notifications" className="cursor-pointer w-6" />
          <div className="flex items-center relative group">
            <img src={profile_img} alt="Profile" className="w-8 h-8 rounded-full cursor-pointer" />
            <img src={caret_icon} alt="Caret" className="w-4 cursor-pointer" />
            <button
              className="cursor-pointer absolute top-12 right-0 bg-[#191919] w-max p-2 
                       opacity-0 group-hover:opacity-100 transition-opacity duration-300 underline text-white"
              onClick={logOut}
            >
              Sign Out of NetStream
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
