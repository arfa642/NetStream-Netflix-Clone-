import Footer from './Components/Footer/Footer'
import Home from './pages/Home/Home'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Login from './pages/Login/Login'
import Player from './pages/Player/Player'
import PlayWednesday from './pages/Player/PlayWednesday'
import Info from './pages/Player/Info'
import { onAuthStateChanged } from 'firebase/auth'
import { useEffect, useState } from 'react'
import { auth } from './firebase'
import { ToastContainer, toast } from 'react-toastify';
  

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
    <div>
      <ToastContainer theme='dark'/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/wednesday' element={<PlayWednesday />} />
        <Route path='/MoreInfo' element={<Info />} />
        <Route path='/player/:id' element={<Player />} />
      </Routes>
    </div>
  )
}

export default App
