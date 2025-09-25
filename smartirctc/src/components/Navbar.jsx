// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaBars, FaTimes, FaUser, FaUserPlus, FaHeadset, FaUtensils, FaBell, FaGlobe } from 'react-icons/fa';
import { MdTrain, MdMoreHoriz } from 'react-icons/md';
import irctcLogo from '../assets/irctc-logo.jpeg';

const loginpage = () => {
  window.location.href = '/login';
}

const registerpage = () => {
  window.location.href = '/register';
}

const Navbar = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const formattedTime = currentTime.toLocaleTimeString('en-US', {
    hour12: true,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
  const formattedDate = currentTime.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="shadow-lg relative z-50">
      {/* Top Navbar */}
      <nav className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            {/* Logo Section */}
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <img 
                  src={irctcLogo} 
                  alt="IRCTC Logo" 
                  className="h-12 w-auto object-contain rounded-lg shadow-md bg-white p-1"
                />
              </div>
              <div className="hidden md:block">
                <h1 className="text-xl font-bold text-white">
                  Indian Railway 
                </h1>
                
              </div>
            </div>

            {/* Desktop Navigation Items */}
            <div className="hidden lg:flex items-center space-x-1">
              <button className="bg-white text-blue-900 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-200 shadow-sm flex items-center space-x-2">
                <FaUser className="text-sm" />
                <span onClick={loginpage
                }>Login</span>
              </button>
              
              <button className="text-white hover:text-blue-200 px-3 py-2 rounded-lg hover:bg-blue-800 transition-all duration-200 flex items-center space-x-2">
                <FaUserPlus className="text-sm" />
                <span onClick={registerpage}  className="hidden xl:inline">Register</span>
              </button>
              
              <button className="text-white hover:text-blue-200 px-3 py-2 rounded-lg hover:bg-blue-800 transition-all duration-200 flex items-center space-x-2">
                <FaUser className="text-sm" />
                <span className="hidden xl:inline">Agent Login</span>
              </button>
              
              <button className="text-white hover:text-blue-200 px-3 py-2 rounded-lg hover:bg-blue-800 transition-all duration-200 flex items-center space-x-2">
                <FaHeadset className="text-sm" />
                <span className="hidden xl:inline">Contact Us</span>
              </button>
              
              <button className="text-white hover:text-blue-200 px-3 py-2 rounded-lg hover:bg-blue-800 transition-all duration-200 flex items-center space-x-2">
                <FaHeadset className="text-sm" />
                <span className="hidden xl:inline">Help & Support</span>
              </button>
              
              <button className="text-white hover:text-blue-200 px-3 py-2 rounded-lg hover:bg-blue-800 transition-all duration-200 flex items-center space-x-2">
                <FaUtensils className="text-sm" />
                <span className="hidden xl:inline">Daily Meals</span>
              </button>
              
              <button className="text-white hover:text-blue-200 px-3 py-2 rounded-lg hover:bg-blue-800 transition-all duration-200 flex items-center space-x-2 relative">
                <FaBell className="text-sm" />
                <span className="hidden xl:inline">Alerts</span>
                <span className="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full h-4 w-4 flex items-center justify-center">3</span>
              </button>
            </div>

            {/* Time, Language & Mobile Menu */}
            <div className="flex items-center space-x-4">
              {/* Date & Time */}
              <div className="hidden md:block text-right">
                <div className="text-yellow-300 font-semibold text-sm">
                  {formattedDate}
                </div>
                <div className="text-yellow-200 text-xs">
                  {formattedTime}
                </div>
              </div>

              {/* Language Selector */}
              <div className="relative">
                <select className="bg-blue-800 text-white pl-8 pr-4 py-2 rounded-lg border border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 appearance-none cursor-pointer">
                  <option value="en">English</option>
                  <option value="hi">हिन्दी</option>
                  <option value="mr">मराठी</option>
                </select>
                <FaGlobe className="absolute left-2 top-1/2 transform -translate-y-1/2 text-white text-sm" />
              </div>

              {/* Mobile Menu Button */}
              <button 
                onClick={toggleMobileMenu}
                className="lg:hidden text-white hover:text-blue-200 p-2 rounded-lg hover:bg-blue-800 transition-all duration-200"
              >
                {isMobileMenuOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-blue-800 border-t border-blue-700">
            <div className="px-4 py-2 space-y-2">
              <button className="w-full text-left text-white hover:text-blue-200 px-3 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center space-x-3">
                <FaUser />
                <span>Login</span>
              </button>
              <button className="w-full text-left text-white hover:text-blue-200 px-3 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center space-x-3">
                <FaUserPlus />
                <span>Register</span>
              </button>
              <button className="w-full text-left text-white hover:text-blue-200 px-3 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center space-x-3">
                <FaUser />
                <span>Agent Login</span>
              </button>
              <button className="w-full text-left text-white hover:text-blue-200 px-3 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center space-x-3">
                <FaHeadset />
                <span>Contact Us</span>
              </button>
              <button className="w-full text-left text-white hover:text-blue-200 px-3 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center space-x-3">
                <FaHeadset />
                <span>Help & Support</span>
              </button>
              <button className="w-full text-left text-white hover:text-blue-200 px-3 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center space-x-3">
                <FaUtensils />
                <span>Daily Meals</span>
              </button>
              <button className="w-full text-left text-white hover:text-blue-200 px-3 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center space-x-3">
                <FaBell />
                <span>Alerts</span>
              </button>
              
              {/* Mobile Date & Time */}
              <div className="text-center py-2 border-t border-blue-700 mt-2">
                <div className="text-yellow-300 font-semibold text-sm">
                  {formattedDate}
                </div>
                <div className="text-yellow-200 text-xs">
                  {formattedTime}
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Second Navbar */}
      <nav className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-1 py-3 overflow-x-auto">
            <Link 
              to="/" 
              className="flex items-center space-x-2 text-blue-900 hover:text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200 whitespace-nowrap font-medium"
            >
              <FaHome className="text-lg" />
              <span className="hidden sm:inline">Home</span>
            </Link>
            
            <button className="text-blue-900 hover:text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200 whitespace-nowrap font-medium">
              IRCTC EXCLUSIVE
            </button>
            
            <button className="flex items-center space-x-2 text-blue-900 hover:text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200 whitespace-nowrap font-medium">
              <FaUser className="text-sm" />
              <span>Login</span>
            </button>
            
            <button className="flex items-center space-x-2 text-blue-900 hover:text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200 whitespace-nowrap font-medium">
              <MdTrain className="text-lg" />
              <span>Trains</span>
            </button>
            
            <button className="flex items-center space-x-2 text-blue-900 hover:text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200 whitespace-nowrap font-medium">
              <MdMoreHoriz className="text-lg" />
              <span>More</span>
            </button>

            {/* Quick Links */}
            <div className="hidden lg:flex items-center space-x-1 ml-auto">
              <button className="text-sm text-gray-600 hover:text-blue-700 px-3 py-1 rounded-md hover:bg-blue-50 transition-all duration-200">
                PNR Status
              </button>
              <button className="text-sm text-gray-600 hover:text-blue-700 px-3 py-1 rounded-md hover:bg-blue-50 transition-all duration-200">
                Running Status
              </button>
              <button className="text-sm text-gray-600 hover:text-blue-700 px-3 py-1 rounded-md hover:bg-blue-50 transition-all duration-200">
                Seat Availability
              </button>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;