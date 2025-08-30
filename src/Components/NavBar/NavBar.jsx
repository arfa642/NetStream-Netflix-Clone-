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
  const [showDropdown, setShowDropdown] = useState(false);

  const toggleSearchBar = () => setShowSearchBar(prev => !prev);
  const toggleDropdown = () => setShowDropdown(prev => !prev);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setShowSearchBar(false);
        setShowDropdown(false);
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

  const ProfileSection = () => (
    <div className="flex items-center relative">
      <img src={profile_img} alt="Profile" className="w-8 h-8 rounded-full cursor-pointer" />
      <img
        src={caret_icon}
        alt="Caret"
        className="w-4 cursor-pointer ml-1"
        onClick={toggleDropdown}
      />
      {showDropdown && (
        <button
          className="cursor-pointer absolute top-12 right-0 bg-[#191919] w-max p-2 
                     underline text-white shadow-md rounded-md"
          onClick={logOut}
        >
          Sign Out of NetStream
        </button>
      )}
    </div>
  );

  const RightSection = () => (
    <div className="flex items-center gap-4">
      {showSearchBar && (
        <div className="w-60">
          <SearchBar />
        </div>
      )}
      <img
        src={search_icon}
        alt="Search"
        className="cursor-pointer w-6"
        onClick={toggleSearchBar}
      />
      <img src={bell_icon} alt="Notifications" className="cursor-pointer w-6" />
      <ProfileSection />
    </div>
  );

  return (
    <div
      className={`NavBar px-4 py-4 z-20 fixed w-full 
      ${isScrolled ? "bg-[#141414] bg-opacity-50 backdrop-blur-md shadow-md" : "bg-transparent"}`}
    >
      {/* Mobile View */}
      <div className="flex flex-col md:hidden w-full">
        {/* Line 1: Logo + Links */}
        <div className="flex items-center justify-between w-full">
          <img src={icon} alt="NetStream logo" className="w-24 mr-3" />
          <ul className="flex text-white">
            <li className="mx-2 cursor-pointer">
              <NavLink to="/" className={({ isActive }) => isActive ? "text-red-500" : ""}>
                Home
              </NavLink>
            </li>
            <li className="mx-2 cursor-pointer">
              <NavLink to="/Tv" className={({ isActive }) => isActive ? "text-red-500" : ""}>
                Tv Shows
              </NavLink>
            </li>
            <li className="mx-2 cursor-pointer">
              <NavLink to="/Movie" className={({ isActive }) => isActive ? "text-red-500" : ""}>
                Movies
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Line 2: Icons */}
        <div className="flex items-center justify-end gap-4 mt-3">
          {showSearchBar && (
            <div className="max-w-[200px]">
              <SearchBar />
            </div>
          )}
          <img
            src={search_icon}
            alt="Search"
            className="cursor-pointer w-6"
            onClick={toggleSearchBar}
          />
          <img src={bell_icon} alt="Notifications" className="cursor-pointer w-6" />
          <ProfileSection />
        </div>
      </div>

      {/* Desktop View */}
      <div className="hidden md:flex justify-between items-center w-full">
        <div className="flex items-center">
          <img src={icon} alt="NetStream logo" className="w-28 mr-5" />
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
        <RightSection />
      </div>
    </div>
  );
};

export default NavBar;
