// src/components/Footer.jsx
import React from 'react';
import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaYoutube, 
  FaLinkedinIn,
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt,
  FaTrain,
  FaShieldAlt,
  FaHeadset,
  FaCreditCard,
  FaMobile,
  FaGlobe,
  FaHeart
} from 'react-icons/fa';
import { MdTrain, MdRestaurant, MdHotel, MdCardTravel } from 'react-icons/md';

// Named export
export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 text-white mt-16">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* IRCTC Info Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-white p-2 rounded-lg">
                <MdTrain className="text-blue-900 text-xl" />
              </div>
              <h3 className="text-xl font-bold">IRCTC</h3>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed">
              SMART Indian Railway - Your trusted partner for seamless railway booking and travel experiences across India.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2 text-blue-200">
                <FaMapMarkerAlt className="text-blue-400" />
                <span>Pune, India</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-200">
                <FaPhone className="text-blue-400" />
                <span>139 (Railway Enquiry)</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-200">
                <FaEnvelope className="text-blue-400" />
                <span>care@irctc.in</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white border-b border-blue-700 pb-2">
              Quick Links
            </h3>
            <div className="grid grid-cols-1 gap-2">
              <a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm flex items-center space-x-2 hover:translate-x-1 transform">
                <MdTrain className="text-blue-400" />
                <span>Book Train Tickets</span>
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm flex items-center space-x-2 hover:translate-x-1 transform">
                <FaTrain className="text-blue-400" />
                <span>PNR Status</span>
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm flex items-center space-x-2 hover:translate-x-1 transform">
                <MdRestaurant className="text-blue-400" />
                <span>Food Booking</span>
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm flex items-center space-x-2 hover:translate-x-1 transform">
                <MdHotel className="text-blue-400" />
                <span>Hotel Booking</span>
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm flex items-center space-x-2 hover:translate-x-1 transform">
                <MdCardTravel className="text-blue-400" />
                <span>Tour Packages</span>
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm flex items-center space-x-2 hover:translate-x-1 transform">
                <FaHeadset className="text-blue-400" />
                <span>Customer Support</span>
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white border-b border-blue-700 pb-2">
              Our Services
            </h3>
            <div className="grid grid-cols-1 gap-2">
              <a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm flex items-center space-x-2 hover:translate-x-1 transform">
                <FaCreditCard className="text-blue-400" />
                <span>IRCTC iPay</span>
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm flex items-center space-x-2 hover:translate-x-1 transform">
                <FaMobile className="text-blue-400" />
                <span>Mobile App</span>
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm flex items-center space-x-2 hover:translate-x-1 transform">
                <FaShieldAlt className="text-blue-400" />
                <span>Travel Insurance</span>
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors duration-200 text-sm flex items-center space-x-2 hover:translate-x-1 transform">
                <FaGlobe className="text-blue-400" />
                <span>International Booking</span>
              </a>
            </div>
          </div>

          {/* Connect With Us */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white border-b border-blue-700 pb-2">
              Connect With Us
            </h3>
            <p className="text-blue-200 text-sm">
              Stay updated with the latest news, offers, and travel tips from IRCTC.
            </p>
            
            {/* Newsletter */}
            <div className="space-y-3">
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 bg-blue-800 border border-blue-600 rounded-l-lg text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                />
                <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-r-lg transition-colors duration-200 text-sm font-medium">
                  Subscribe
                </button>
              </div>
            </div>

            {/* Social Media */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-blue-300">Follow Us</h4>
              <div className="flex space-x-3">
                <a href="#" className="bg-blue-800 hover:bg-blue-600 p-2 rounded-full transition-all duration-200 hover:scale-110 transform">
                  <FaFacebookF className="text-sm" />
                </a>
                <a href="#" className="bg-blue-800 hover:bg-blue-600 p-2 rounded-full transition-all duration-200 hover:scale-110 transform">
                  <FaTwitter className="text-sm" />
                </a>
                <a href="#" className="bg-blue-800 hover:bg-blue-600 p-2 rounded-full transition-all duration-200 hover:scale-110 transform">
                  <FaInstagram className="text-sm" />
                </a>
                <a href="#" className="bg-blue-800 hover:bg-blue-600 p-2 rounded-full transition-all duration-200 hover:scale-110 transform">
                  <FaYoutube className="text-sm" />
                </a>
                <a href="#" className="bg-blue-800 hover:bg-blue-600 p-2 rounded-full transition-all duration-200 hover:scale-110 transform">
                  <FaLinkedinIn className="text-sm" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Security & Trust Badges */}
      <div className="border-t border-blue-700 bg-blue-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-wrap items-center justify-center md:justify-start space-x-6 text-xs text-blue-300">
              <div className="flex items-center space-x-2">
                <FaShieldAlt className="text-green-400" />
                <span>SSL Secured</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaCreditCard className="text-green-400" />
                <span>Secure Payments</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaHeadset className="text-green-400" />
                <span>24/7 Support</span>
              </div>
            </div>
            <div className="text-xs text-blue-300">
              <span>Trusted by millions of travelers across India</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-blue-700 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4 text-sm text-blue-200">
              <p className="flex items-center space-x-1">
                <span>&copy; {currentYear} SMARTIRCTC </span>
                <FaHeart className="text-red-400 text-xs animate-pulse" />
                <span>All rights reserved</span>
              </p>
            </div>
            
            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center space-x-1 md:space-x-4 text-xs">
              <a href="#" className="text-blue-300 hover:text-white transition-colors duration-200 px-2 py-1 rounded hover:bg-blue-800">
                Privacy Policy
              </a>
              <span className="text-blue-600">|</span>
              <a href="#" className="text-blue-300 hover:text-white transition-colors duration-200 px-2 py-1 rounded hover:bg-blue-800">
                Terms & Conditions
              </a>
              <span className="text-blue-600">|</span>
              <a href="#" className="text-blue-300 hover:text-white transition-colors duration-200 px-2 py-1 rounded hover:bg-blue-800">
                Refund Policy
              </a>
              <span className="text-blue-600">|</span>
              <a href="#" className="text-blue-300 hover:text-white transition-colors duration-200 px-2 py-1 rounded hover:bg-blue-800">
                Contact Us
              </a>
              <span className="text-blue-600">|</span>
              <a href="#" className="text-blue-300 hover:text-white transition-colors duration-200 px-2 py-1 rounded hover:bg-blue-800">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Default export
export default Footer;