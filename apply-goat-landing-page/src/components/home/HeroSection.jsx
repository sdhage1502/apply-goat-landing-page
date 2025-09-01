import React from 'react';

const HeroSection = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-900/70 via-purple-900/70 to-indigo-900/70 flex items-center justify-center pt-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 animate-fade-in">
          Your Job Search,
          <span className="block mt-2 bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
            Simplified
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto">
          Apply to thousands of jobs with a single click. Let AI handle the tedious work while you focus on landing your dream job.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-blue-600 font-bold py-4 px-8 rounded-full text-lg hover:bg-gray-100 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
            Start Applying Now
          </button>
          <button className="bg-transparent border-2 border-white text-white font-bold py-4 px-8 rounded-full text-lg hover:bg-white hover:text-blue-600 transition-all duration-300">
            Watch Demo
          </button>
        </div>
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">10M+</div>
            <p className="text-white/80">Jobs Available</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">90%</div>
            <p className="text-white/80">Time Saved</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">5x</div>
            <p className="text-white/80">More Interviews</p>
          </div>
        </div>
      </div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/30 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-float"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-300/30 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-float animation-delay-2000"></div>
    </section>
  );
};

export default HeroSection;