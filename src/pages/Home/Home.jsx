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
      <div className='home relative md:h-[600px] h-[550px] ' >
        <NavBar />
        <div>
          <img
            src={hero_banner}
            alt="hero banner"
            className="absolute top-0 left-0 w-full h-full object-cover -z-10"
          />
          <img src={hero_title}
            className='banner ml-10 h-45 absolute top-30 '
            alt="" />
          <div className='absolute top-75 ml-10 font-sans font-semibold '>
            <p className='text-2xl' >Start Season 2 Now</p>
            <div className='w-115 mt-2 ' >
              <p>
                Jenna Ortega ("You") stars in Tim Burton's spinoff of the Addams Family saga featuring Catherine Zeta-Jones, Luis Guzmán and Fred Armisen.</p>
            </div>
            <div className='flex mt-4' >
              <Link to='/Wednesday' >
                <button className='flex items-center bg-white hover:bg-gray-300 rounded-md px-6 py-2 mr-3 '>
                  <img src={play} className='h-8' />
                  <span className='ml-2 text-black text-xl' > Play </span></button>
              </Link>
              <Link to='/MoreInfo'>
                            <button className='flex items-center bg-[#706464] hover:bg-[#655a5a] rounded-md px-6 py-2 '>
                <img src={info} className='h-8' />
                <span className='ml-2 text-xl' > More info </span></button>
              </Link>

            </div>
          </div>
        </div>

      </div>

      <TitleCards title="Only on Netflix" category="now_playing" />
      <TitleCards title="Top Rated" category="top_rated" />
      <TitleCards title="Upcoming" category="upcoming" />
      <TitleCards title="Popular" category="popular" />

      <Footer />
    </div>
  )
}

export default Home
