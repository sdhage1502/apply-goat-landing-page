import React from 'react';

const AutofillSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-blue-500 bg-clip-text text-transparent mb-6">
            Autofill Everything
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We handle the typing—so you don't have to.
          </p>
          
          <div className="mt-12 relative">
            <div className="bg-gradient-to-br from-primary-100 to-blue-100 rounded-2xl p-8 max-w-4xl mx-auto">
              <div className="bg-white rounded-xl shadow-xl p-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse"></div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded w-4/5 animate-pulse"></div>
                  </div>
                </div>
                
                <div className="mt-6 flex items-center justify-center">
                  <div className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold">
                    Auto-filling in progress...
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AutofillSection;