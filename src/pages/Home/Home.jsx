import React from 'react'
import { Link } from 'react-router-dom'
import NavBar from '../../Components/NavBar/NavBar'
import hero_banner from '/hero_banner.jpg'
import hero_title from '../../pics/assets/hero_title.png'
import play from '../../pics/assets/play_icon.png'
import info from '../../pics/assets/info_icon.png'
import TitleCards from '../../Components/TitleCards/TitleCards'
import Footer from '../../Components/Footer/Footer'


const Home = () => {
  return (
    <div>
      <div className='home relative md:h-[650px] h-[450px] w-124 md:w-full ' >
        <NavBar />
        <div>
          <img
            src={hero_banner}
            alt="hero banner"
            className="absolute top-0 left-0 w-full h-110 md:h-full object-cover -z-10"
            style={{ objectPosition: "70% center" }}
          />


          <img src={hero_title}
            className='banner ml-6 md:ml-10  absolute sm:top-30 w-60 md:w-140 mb-10 top-65 '
            alt="" />
          <div className='absolute top-90 ml-10 font-sans font-semibold '>
            <p className='text-2xl hidden sm:block ' >Start Season 2 Now</p>
            <div className='w-115 mt-2 hidden sm:block ' >
              <p>
                Jenna Ortega ("You") stars in Tim Burton's spinoff of the Addams Family saga featuring Catherine Zeta-Jones, Luis Guzmán and Fred Armisen.</p>
            </div>
            <div className='flex md:mt-10 mt-5' >
              <Link to='/Wednesday' >
                <button className='flex items-center bg-white hover:bg-gray-300 rounded-md md:px-6 md:py-2 py-1 px-4 md:mr-3 md:w-auto w-25'>
                  <img src={play} className='md:h-8 h-5' />
                  <span className='ml-2 text-black text-xl' > Play </span></button>
              </Link>
              <Link to='/MoreInfo'>
                <button className=' ml-2 flex items-center bg-[#706464] hover:bg-[#655a5a] rounded-md  md:px-6 md:py-2 py-1 px-4 md:mr-3 md:w-auto w-25 '>
                  <img src={info} className='md:h-8 h-5' />
                  <span className='ml-2 text-xl' > info </span></button>
              </Link>

            </div>
          </div>
        </div>

      </div>

      <TitleCards title="Only on Netflix" category="now_playing" />
      <TitleCards title="Top Rated" category="top_rated" />
      <TitleCards title="Upcoming" category="upcoming" />
      <TitleCards title="Popular" category="popular" />
    <div className='md:ml-auto ml-20' >
    <Footer />
    </div>
      
    </div>
  )
}

export default Home
