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
      {/* Logo */}
      <div className="px-6 py-3 md:px-12">
        <img src={icon} alt="logo" className="w-32 md:w-48" />
      </div>

      {/* Center Form */}
      <div className="flex flex-1 items-center justify-center px-4">
        <div
          className="flex flex-col w-full max-w-sm md:max-w-md p-8 sm:p-10 rounded-md"
          style={{ backgroundColor: "rgba(0,0,0,0.8)" }}
        >
          <h1 className="text-2xl sm:text-3xl mb-6">{sign}</h1>

          {sign === "Sign Up" ? (
            <div>
              <form className="flex flex-col" onSubmit={user_auth}>
                <input
                  className="p-3 bg-[#393738] mb-3 rounded-sm w-full"
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <input
                  className="p-3 bg-[#393738] mb-3 rounded-sm w-full"
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <input
                  className="p-3 bg-[#393738] mb-3 rounded-sm w-full"
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="submit"
                  className="p-3 bg-red-600 rounded-sm w-full hover:bg-red-900"
                >
                  {sign}
                </button>

                <div className="flex justify-between items-center mt-3 text-sm text-[#9e9e9e]">
                  <label className="flex items-center gap-1">
                    <input type="checkbox" />
                    Remember me
                  </label>
                  <span>Need Help?</span>
                </div>
              </form>

              <div className="mt-6 text-sm">
                <button
                  onClick={() => setSign("Sign In")}
                  className="text-[#676767]"
                >
                  Already have account?{" "}
                  <span className="text-white font-bold">Sign in now</span>
                </button>
              </div>
            </div>
          ) : (
            <div>
              <form className="flex flex-col" onSubmit={user_auth}>
                <input
                  className="p-3 bg-[#393738] mb-3 rounded-sm w-full"
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <input
                  className="p-3 bg-[#393738] mb-3 rounded-sm w-full"
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="submit"
                  className="p-3 bg-red-600 rounded-sm w-full hover:bg-red-900"
                >
                  {sign}
                </button>

                <div className="flex justify-between items-center mt-3 text-sm text-[#9e9e9e]">
                  <label className="flex items-center gap-1">
                    <input type="checkbox" />
                    Remember me
                  </label>
                  <span>Need Help?</span>
                </div>
              </form>

              <div className="mt-6 text-sm">
                <button
                  onClick={() => setSign("Sign Up")}
                  className="text-[#676767]"
                >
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
