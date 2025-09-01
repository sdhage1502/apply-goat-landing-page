import React, { useState } from 'react';

const ATSScanSection = () => {
  const [score, setScore] = useState(87);
  const scanItems = [
    { name: 'Hard Skills', status: 'warning', color: 'text-yellow-500' },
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
    <section className="py-20 bg-gradient-to-b from-gray-100 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
              ATS Scan
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-md">
              Optimize your resume to get more interviews
            </p>
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300">
              Scan your resume for free
            </button>
          </div>
          <div className="relative animate-slide-up">
            <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div className="relative">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle cx="64" cy="64" r="56" stroke="#e5e7eb" strokeWidth="12" fill="none" />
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
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-gray-800">{score}%</span>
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
                    <div className={`w-2 h-2 rounded-full ${item.color}`}></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-200/30 rounded-full blur-xl opacity-50"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-purple-200/30 rounded-full blur-xl opacity-50"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ATSScanSection;