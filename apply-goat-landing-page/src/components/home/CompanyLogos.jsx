import React from 'react';

const CompanyLogos = () => {
  const companies = [
    { name: 'OpenAI', logo: '🤖' },
    { name: 'TikTok', logo: '🎵' },
    { name: 'Apple', logo: '🍎' },
    { name: 'JPMorgan Chase & Co.', logo: '🏦' },
    { name: 'Stripe', logo: '💳' },
    { name: 'Tesla', logo: '🚗' },
    { name: 'NVIDIA', logo: '🎮' },
    { name: 'Walmart', logo: '🛒' },
  ];

  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-gray-600 text-lg mb-8">
          Apply to more than <span className="font-bold text-primary-600">10 million jobs</span> worldwide—without the repetitive work.
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
          {companies.map((company, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-4 hover:transform hover:scale-110 transition-transform duration-300"
            >
              <div className="text-4xl mb-2">{company.logo}</div>
              <span className="text-sm text-gray-600 font-medium text-center">{company.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompanyLogos;