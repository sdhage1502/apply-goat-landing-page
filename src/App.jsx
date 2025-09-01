import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import LandingHero from './components/landing/LandingHero';
import StatsSection from './components/landing/StatsSection';
import ATSScanSection from './components/home/ATSScanSection';
import AutofillSection from './components/home/AutofillSection';
import CompanyLogos from './components/home/CompanyLogos';
import Herosection from './components/home/HeroSection';
const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        
        <Navbar />
        <Herosection />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <LandingHero />
                <StatsSection />
                <AutofillSection />
                <ATSScanSection />
                <CompanyLogos />
              </>
            }
          />
          <Route
            path="/landing"
            element={
              <>
                <LandingHero />
                <StatsSection />
              </>
            }
          />
        </Routes>
    
      </div>
    </Router>
  );
};

export default App;