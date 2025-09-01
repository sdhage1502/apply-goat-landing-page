import React, { useState } from 'react';

const ATSScanSection = () => {
  const [score, setScore] = useState(87);
  
  const scanItems = [
    { name: 'Hard Skills', status: 'warning', color: 'text-yellow-500' },
    { name: 'Cross-Functional', status: 'success', color: 'text-green-500' },
    { name: 'Cross-Functional', status: 'success', color: 'text-green-500' },
    { name: 'API Development', status: 'error', color: 'text-red-500' },
    { name: 'Fintech', status: 'info', color: 'text-blue-500' },
    { name: 'Business Value', status: 'error', color: 'text-red-500' },
    { name: 'Soft Skills', status: 'warning', color: 'text-yellow-500' },
    { name: 'Accountability', status: 'success', color: 'text-green-500' },
    { name: 'Collaboration', status: 'success', color: 'text-green-500' },
    { name: 'Discipline', status: 'error', color: 'text-red-500' },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent mb-6">
              ATS Scan
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Optimize your resume to get more interviews
            </p>
            <button className="btn-primary text-lg px-8 py-4">
              Scan your resume for free
            </button>
          </div>
          
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="relative">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#e5e7eb"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="url(#gradient)"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 56}`}
                      strokeDashoffset={`${2 * Math.PI * 56 * (1 - score / 100)}`}
                      className="transition-all duration-1000"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#6491ff" />
                        <stop offset="100%" stopColor="#22c55e" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-gray-800">{score}</span>
                  </div>
                </div>
                
                <div className="text-sm text-gray-600">
                  <p className="font-semibold mb-1">Ready to apply!</p>
                  <p className="text-xs">Your resume score</p>
                </div>
              </div>
              
              <div className="space-y-3">
                {scanItems.map((item, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-sm font-medium text-gray-700">{item.name}</span>
                    <div className={`w-2 h-2 rounded-full ${
                      item.status === 'success' ? 'bg-green-500' :
                      item.status === 'warning' ? 'bg-yellow-500' :
                      item.status === 'error' ? 'bg-red-500' :
                      'bg-blue-500'
                    }`}></div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary-200 to-blue-200 rounded-full blur-2xl opacity-60"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-2xl opacity-60"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ATSScanSection;