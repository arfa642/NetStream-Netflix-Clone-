import React, { useState } from 'react';
import './Login.css';
import bg from '../../pics/assets/background_banner.jpg';
import icon from '/ns.png';
import { login, signUp } from '../../firebase';
import { Link } from 'react-router-dom';

const Login = () => {
  const [sign, setSign] = useState('Sign In');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const user_auth = async (e) => {
    e.preventDefault();
    if (sign === "Sign In") {
      await login(email, password);
    } else {
      await signUp(name, email, password);
    }
  };

  return (
    <div
      className="login relative bg-cover bg-center min-h-screen flex flex-col"
      style={{
        backgroundImage: `linear-gradient(#0000007e, #0000007e), url(${bg})`
      }}
    >
     
      <div className="pl-15 pt-1">
        <img src={icon} alt="logo" className="z-10 relative w-50" />
      </div>

      
      <div className="flex items-center justify-center">
        <div className="flex flex-col w-auto h-auto p-10" style={{ backgroundColor: "rgba(0,0,0,0.8)" }}>
          <h1 className="text-3xl ml-3 mt-8 mb-6">{sign}</h1>

          {sign === "Sign Up" ? (
            <div>
              <form className="flex flex-col" onSubmit={user_auth}>
                <input
                  className="p-3 bg-[#393738] m-3 rounded-sm w-80"
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <input
                  className="p-3 bg-[#393738] m-3 rounded-sm w-80"
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <input
                  className="p-3 bg-[#393738] m-3 rounded-sm w-80"
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              
                 <button type="submit" className="p-3 bg-red-600 m-3 rounded-sm w-80 hover:bg-red-900">
                  {sign}
                </button>
               

                <div className="flex justify-between m-3 mt-1 rounded-sm w-80">
                  <span>
                    <input type="checkbox" />
                    <span className="text-[#9e9e9e]"> Remember me</span>
                  </span>
                  <span className="text-[#9e9e9e]">Need Help?</span>
                </div>
              </form>
              <div className="ml-3 mt-10">
                <button onClick={() => setSign("Sign In")} className="text-[#676767]">
                  Already have account?{" "}
                  <span className="text-white font-bold">Sign in now</span>
                </button>
              </div>
            </div>
          ) : (
      
            <div>
              <form className="flex flex-col" onSubmit={user_auth}>
                <input
                  className="p-3 bg-[#393738] m-3 rounded-sm w-80"
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <input
                  className="p-3 bg-[#393738] m-3 rounded-sm w-80"
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              
                <button type="submit" className="p-3 bg-red-600 m-3 rounded-sm w-80 hover:bg-red-900">
                  {sign}
                </button>
                
                

                <div className="flex justify-between m-3 mt-1 rounded-sm w-80">
                  <span>
                    <input type="checkbox" />
                    <span className="text-[#9e9e9e]"> Remember me</span>
                  </span>
                  <span className="text-[#9e9e9e]">Need Help?</span>
                </div>
              </form>
              <div className="ml-3 mt-10">
                <button onClick={() => setSign("Sign Up")} className="text-[#676767]">
                  New to NetStream?{" "}
                  <span className="text-white font-bold">Sign Up now</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
