import React from 'react';

const StatsSection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-100 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-16 animate-fade-in">
          Transforming Your Job Search
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-6xl mx-auto">
          <div className="p-10 bg-white rounded-2xl shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-6 hover:scale-105 flex items-center justify-center animate-slide-up">
         
            <div>
              <div className="text-5xl md:text-6xl font-extrabold text-blue-700 mb-3 animate-pulse-slow">1M+</div>
              <p className="text-2xl text-gray-800 font-semibold tracking-wide">Jobs Applied</p>
            </div>
          </div>
          <div className="p-10 bg-white rounded-2xl shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-6 hover:scale-105 flex items-center justify-center animate-slide-up animation-delay-200">
          
            <div>
              <div className="text-5xl md:text-6xl font-extrabold text-blue-700 mb-3 animate-pulse-slow">90%</div>
              <p className="text-2xl text-gray-800 font-semibold tracking-wide">Effort Reduced</p>
            </div>
          </div>
          <div className="p-10 bg-white rounded-2xl shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-6 hover:scale-105 flex items-center justify-center animate-slide-up animation-delay-400">
           
            <div>
              <div className="text-5xl md:text-6xl font-extrabold text-blue-700 mb-3 animate-pulse-slow">15min</div>
              <p className="text-2xl text-gray-800 font-semibold tracking-wide">Per Job Saved</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;