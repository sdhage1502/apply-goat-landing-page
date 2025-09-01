import React from 'react';

const CompanyLogos = () => {
  const companies = [
    { name: 'OpenAI', logo: '🤖' },
    { name: 'TikTok', logo: '🎵' },
    { name: 'Apple', logo: '🍎' },
    { name: 'JPMorgan', logo: '🏦' },
    { name: 'Stripe', logo: '💳' },
    { name: 'Tesla', logo: '🚗' },
    { name: 'NVIDIA', logo: '🎮' },
    { name: 'Walmart', logo: '🛒' },
  ];

  return (
    <div className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-gray-600 text-lg mb-8">
          Apply to more than <span className="font-bold text-blue-600">10 million jobs</span> worldwide—without the repetitive work.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6 items-center justify-items-center">
          {companies.map((company, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-4 bg-white rounded-lg shadow-md hover:bg-gray-50 hover:shadow-xl transition-all duration-300 transform hover:scale-110"
            >
              <div className="text-4xl mb-2 text-gray-700">{company.logo}</div>
              <span className="text-sm text-gray-600 font-medium text-center">{company.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompanyLogos;