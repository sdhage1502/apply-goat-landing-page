import React from 'react';

const LandingHero = () => {
  return (
    <section className="min-h-screen gradient-bg pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
              Apply to Jobs
              <span className="block text-yellow-300">10x Faster</span>
            </h1>
            
            <p className="text-xl text-white/90 mb-10">
              Streamline your job hunt—automatically fill out and track applications in seconds, for free.
            </p>
            
            <button className="bg-white text-primary-600 font-bold py-4 px-8 rounded-full text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 mb-12">
              Apply Now
            </button>
            
            <p className="text-white/80 text-lg">
              No fees. No credit card. Just unlimited AI applications
            </p>
          </div>
          
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              <div className="bg-white rounded-xl shadow-2xl p-6">
                {/* Browser mockup */}
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <div className="flex-1 bg-gray-100 rounded-md h-6 ml-4"></div>
                </div>
                
                {/* Application form mockup */}
                <div className="space-y-4">
                  <div className="h-10 bg-gray-100 rounded animate-pulse"></div>
                  <div className="h-10 bg-gray-100 rounded animate-pulse"></div>
                  <div className="h-10 bg-gray-100 rounded animate-pulse"></div>
                  <div className="h-10 bg-gray-100 rounded animate-pulse"></div>
                  
                  <div className="flex justify-between items-center pt-4">
                    <div className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                      applyGOAT
                    </div>
                    <div className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-6 py-2 rounded-lg text-sm font-semibold">
                      Auto-Apply Active
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-yellow-400 text-black px-4 py-2 rounded-full font-bold animate-bounce">
              ✨ AI Powered
            </div>
            <div className="absolute -bottom-4 -left-4 bg-green-400 text-black px-4 py-2 rounded-full font-bold animate-pulse">
              ✓ 100% Free
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingHero;