import Footer from './Components/Footer/Footer'
import Home from './pages/Home/Home'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Login from './pages/Login/Login'
import Player from './pages/Player/Player'
import TvPlayer from './pages/Player/TvPlayer'
import PlayWednesday from './pages/Player/PlayWednesday'
import Info from './pages/Player/Info'
import { onAuthStateChanged } from 'firebase/auth'
import { useEffect, useState } from 'react'
import { auth } from './firebase'
import { ToastContainer, toast } from 'react-toastify';
import Tv from './pages/Tv/Tv'
import Movie from './pages/Movie/Movie'
import MoviePlayer from './pages/Player/MoviePlayer'
  

function App() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        console.log("logged in");
        nav('/');
      } else {
        console.log("logged out");
        nav('/Login');
      }
      setLoading(false);
    });
  }, []);

  if (loading) return <div>Loading...</div>; 
  return (
    <div className='' >
      <ToastContainer theme='dark'/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/wednesday' element={<PlayWednesday />} />
        <Route path='/MoreInfo' element={<Info />} />
        <Route path='/Tv' element={<Tv/>} />
        <Route path='/Movie' element={<Movie/>} />
        <Route path='/player/:id' element={<Player />} />
        <Route path='/Tvplayer/:id' element={<TvPlayer />} />
        <Route path='/MoviePlayer/:id' element={<MoviePlayer />} />

      </Routes>
      
    </div>
  )
}

export default App
