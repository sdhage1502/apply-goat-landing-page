import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="fixed w-full top-0 z-50 bg-gradient-to-r from-blue-900/60 via-purple-900/60 to-indigo-900/60 shadow-lg backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-center items-center">
        <Link to="/" className="text-2xl font-extrabold bg-gradient-to-r from-blue-300 to-purple-400 bg-clip-text text-transparent transition-all hover:scale-105">
          applyGOAT
        </Link>
        <div className="ml-10 space-x-6">
          <Link to="/tutorial" className="text-white/90 hover:text-yellow-300 font-medium transition-colors duration-300 hover:underline">Tutorial</Link>
          <Link to="/blogs" className="text-white/90 hover:text-yellow-300 font-medium transition-colors duration-300 hover:underline">Blogs</Link>
          <Link to="/contact" className="text-white/90 hover:text-yellow-300 font-medium transition-colors duration-300 hover:underline">Contact</Link>
          <Link to="/apply" className="bg-gradient-to-r from-blue-600/80 to-purple-600/80 text-white font-bold py-2 px-6 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-xl">
            Apply Now
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;