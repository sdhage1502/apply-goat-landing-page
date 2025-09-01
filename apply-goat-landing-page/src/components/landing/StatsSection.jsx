import React from 'react';

const StatsSection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-12">Our Impact</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="p-6 bg-white rounded-xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="text-4xl font-bold text-blue-600">1M+</div>
            <p className="text-gray-600 mt-2 text-lg">Jobs Applied</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="text-4xl font-bold text-blue-600">90%</div>
            <p className="text-gray-600 mt-2 text-lg">Effort Reduced</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="text-4xl font-bold text-blue-600">15min</div>
            <p className="text-gray-600 mt-2 text-lg">Per Job Saved</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;