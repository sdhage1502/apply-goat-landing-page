import React from 'react';

const LandingHero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-900/70 via-purple-900/70 to-indigo-900/70 flex items-center justify-center pt-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight animate-fade-in">
          Apply to Jobs
          <span className="block text-yellow-300 mt-2">10x Faster</span>
        </h1>
        <p className="text-xl text-white/90 mb-10 max-w-3xl mx-auto">
          Streamline your job hunt—automatically fill out and track applications in seconds, for free.
        </p>
        <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-100 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
          Apply Now
        </button>
        <p className="text-white/80 text-lg mt-4">No fees. No credit card. Just unlimited AI applications</p>
      </div>
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-purple-500/30 rounded-full blur-2xl opacity-50 animate-float"></div>
      <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-yellow-300/30 rounded-full blur-2xl opacity-50 animate-float animation-delay-2000"></div>
    </section>
  );
};

export default LandingHero;