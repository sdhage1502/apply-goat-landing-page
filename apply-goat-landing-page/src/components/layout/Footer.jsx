import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-900/60 via-purple-900/60 to-indigo-900/60 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6">
          <h3 className="text-xl font-bold bg-gradient-to-r from-blue-300 to-purple-400 bg-clip-text text-transparent">
            applyGOAT
          </h3>
          <p className="mt-2 text-white/80 max-w-md mx-auto">
            Empowering your job search with AI-driven automation. Apply smarter, not harder.
          </p>
        </div>
        <div className="flex justify-center space-x-6 mb-6">
          <a href="#tutorial" className="hover:text-yellow-300 transition-colors duration-300">Tutorial</a>
          <a href="#blogs" className="hover:text-yellow-300 transition-colors duration-300">Blogs</a>
          <a href="#contact" className="hover:text-yellow-300 transition-colors duration-300">Contact</a>
          <a href="#apply" className="hover:text-yellow-300 transition-colors duration-300">Apply</a>
        </div>
        <p className="text-sm text-white/70">
          &copy; 2025 applyGOAT. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;