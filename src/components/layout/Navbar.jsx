import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full top-0 z-50 bg-gradient-to-r from-blue-900/60 via-purple-900/60 to-indigo-900/60 shadow-lg backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold bg-gradient-to-r from-blue-300 to-purple-400 bg-clip-text text-transparent transition-all hover:scale-105"
        >
          applyGOAT
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex ml-10 space-x-6 items-center">
          <Link
            to="/tutorial"
            className="text-white/90 hover:text-yellow-300 font-medium transition-colors duration-300 hover:underline"
          >
            Tutorial
          </Link>
          <Link
            to="/blogs"
            className="text-white/90 hover:text-yellow-300 font-medium transition-colors duration-300 hover:underline"
          >
            Blogs
          </Link>
          <Link
            to="/contact"
            className="text-white/90 hover:text-yellow-300 font-medium transition-colors duration-300 hover:underline"
          >
            Contact
          </Link>
          <Link
            to="/apply"
            className="bg-gradient-to-r from-blue-600/80 to-purple-600/80 text-white font-bold py-2 px-6 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-xl"
          >
            Apply Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            // Close Icon
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // Hamburger Icon
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden px-6 pb-4 space-y-4 bg-gradient-to-r from-blue-900/90 via-purple-900/90 to-indigo-900/90 backdrop-blur-lg">
          <Link
            to="/tutorial"
            className="block text-white/90 hover:text-yellow-300 font-medium transition-colors duration-300"
            onClick={() => setIsOpen(false)}
          >
            Tutorial
          </Link>
          <Link
            to="/blogs"
            className="block text-white/90 hover:text-yellow-300 font-medium transition-colors duration-300"
            onClick={() => setIsOpen(false)}
          >
            Blogs
          </Link>
          <Link
            to="/contact"
            className="block text-white/90 hover:text-yellow-300 font-medium transition-colors duration-300"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </Link>
          <Link
            to="/apply"
            className="block bg-gradient-to-r from-blue-600/80 to-purple-600/80 text-white font-bold py-2 px-6 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-xl text-center"
            onClick={() => setIsOpen(false)}
          >
            Apply Now
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;