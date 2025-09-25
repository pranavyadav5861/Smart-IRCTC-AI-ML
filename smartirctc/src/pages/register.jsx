import React, { useState, useEffect } from 'react';
import {
  FaUser, FaLock, FaEye, FaEyeSlash, FaGoogle, FaFacebookF, FaTwitter, FaMobile, FaEnvelope,
  FaCheckCircle, FaExclamationTriangle, FaSpinner, FaArrowRight, FaShieldAlt, FaUserPlus, FaHome, FaCalendarAlt, FaGlobe
} from 'react-icons/fa';
import { MdTrain, MdSecurity, MdVerifiedUser } from 'react-icons/md';
import { FaTrain } from 'react-icons/fa';


export const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    email: '',
    mobile: '',
    captcha: '',
    rememberMe: false
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [captchaCode, setCaptchaCode] = useState('');
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroImages = [
    "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1474487548417-781cb71495f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
  ];

  const benefits = [
    { icon: <FaShieldAlt />, title: "Secure Booking", desc: "100% secure transactions" },
    { icon: <FaTrain />, title: "Real-time Updates", desc: "Live train status & PNR" },
    { icon: <FaMobile />, title: "Mobile Friendly", desc: "Book anywhere, anytime" },
    { icon: <MdVerifiedUser />, title: "Verified Platform", desc: "Official IRCTC partner" }
  ];

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
    let result = '';
    for (let i = 0; i < 5; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(result);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.username.trim()) newErrors.username = 'User ID is required';
    else if (formData.username.length < 3) newErrors.username = 'User ID must be at least 3 characters';

    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';

    if (!formData.confirmPassword) newErrors.confirmPassword = 'Confirm Password is required';
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';

    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email address';

    if (!formData.mobile) newErrors.mobile = 'Mobile number is required';
    else if (!/^\d{10}$/.test(formData.mobile)) newErrors.mobile = 'Enter valid 10-digit mobile number';

    if (!formData.captcha) newErrors.captcha = 'Captcha is required';
    else if (formData.captcha !== captchaCode) newErrors.captcha = 'Invalid captcha';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setShowSuccessMessage(true);
      setTimeout(() => {
        setShowSuccessMessage(false);
        // redirect or reset as needed
      }, 2000);
    } catch (error) {
      setErrors({ submit: 'Registration failed. Please try again.' });
      generateCaptcha();
    } finally {
      setLoading(false);
    }
  };

  const handleSocialRegister = (provider) => {
    // Social registration logic
    alert(`Sign up with ${provider} coming soon!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex">
      {/* Hero Section */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {heroImages.map((img, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <div
              className="h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${img})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 to-purple-900/80"></div>
            </div>
          </div>
        ))}
        {/* Hero Content */}
        <div className="relative z-10 flex flex-col justify-center items-center text-white p-12">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                <MdTrain className="text-4xl text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-4">
              Create your IRCTC account
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-md">
              Hassle-free rail booking & real-time updates across India.
            </p>
          </div>
          {/* Benefits */}
          <div className="grid grid-cols-2 gap-4 w-full max-w-md">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                <div className="text-2xl mb-2 flex justify-center text-blue-300">
                  {benefit.icon}
                </div>
                <h3 className="font-semibold text-sm mb-1">{benefit.title}</h3>
                <p className="text-xs text-blue-200">{benefit.desc}</p>
              </div>
            ))}
          </div>
          {/* Slide Indicators */}
          <div className="flex space-x-2 mt-8">
            {heroImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  i === currentSlide ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      {/* Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="max-w-md w-full">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4 lg:hidden">
              <div className="bg-blue-600 rounded-full p-3">
                <MdTrain className="text-2xl text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Register</h2>
            <p className="text-gray-600">Create a new IRCTC account</p>
          </div>
          {/* Success Message */}
          {showSuccessMessage && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-3">
              <FaCheckCircle className="text-green-500" />
              <span className="text-green-700 font-medium">Registration successful! Redirecting...</span>
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username */}
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                User ID
              </label>
              <div className="relative">
                <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  id="username"
                  type="text"
                  value={formData.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                    errors.username ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="Choose a User ID"
                />
              </div>
              {errors.username && (
                <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                  <FaExclamationTriangle className="text-xs" />
                  <span>{errors.username}</span>
                </p>
              )}
            </div>
            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className={`w-full pl-10 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                    errors.password ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="Create a password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                  <FaExclamationTriangle className="text-xs" />
                  <span>{errors.password}</span>
                </p>
              )}
            </div>
            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  id="confirmPassword"
                  type={showConfirm ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  className={`w-full pl-10 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                    errors.confirmPassword ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="Confirm password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showConfirm ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                  <FaExclamationTriangle className="text-xs" />
                  <span>{errors.confirmPassword}</span>
                </p>
              )}
            </div>
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                    errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="Enter your email"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                  <FaExclamationTriangle className="text-xs" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>
            {/* Mobile */}
            <div>
              <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 mb-2">
                Mobile Number
              </label>
              <div className="relative">
                <FaMobile className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  id="mobile"
                  type="tel"
                  value={formData.mobile}
                  onChange={(e) => handleInputChange('mobile', e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                    errors.mobile ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="Enter your mobile number"
                />
              </div>
              {errors.mobile && (
                <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                  <FaExclamationTriangle className="text-xs" />
                  <span>{errors.mobile}</span>
                </p>
              )}
            </div>
            {/* Captcha */}
            <div>
              <label htmlFor="captcha" className="block text-sm font-medium text-gray-700 mb-2">
                Security Code
              </label>
              <div className="flex space-x-3">
                <div className="flex-1 relative">
                  <MdSecurity className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    id="captcha"
                    type="text"
                    value={formData.captcha}
                    onChange={(e) => handleInputChange('captcha', e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.captcha ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="Enter captcha"
                  />
                </div>
                <div className="bg-gray-100 border rounded-lg px-4 py-3 flex items-center">
                  <span className="font-mono text-lg font-bold text-gray-700 select-none tracking-widest">
                    {captchaCode}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={generateCaptcha}
                  className="px-3 py-3 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors duration-200"
                  title="Refresh Captcha"
                >
                  🔄
                </button>
              </div>
              {errors.captcha && (
                <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                  <FaExclamationTriangle className="text-xs" />
                  <span>{errors.captcha}</span>
                </p>
              )}
            </div>
            {/* Submit Error */}
            {errors.submit && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600 flex items-center space-x-2">
                  <FaExclamationTriangle />
                  <span>{errors.submit}</span>
                </p>
              </div>
            )}
            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 focus:ring-4 focus:ring-blue-300 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  <span>Registering...</span>
                </>
              ) : (
                <>
                  <span>Register</span>
                  <FaArrowRight />
                </>
              )}
            </button>
          </form>
          {/* Social */}
          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">Or sign up with</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-6">
              <button
                onClick={() => handleSocialRegister('Google')}
                className="flex justify-center items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 group"
              >
                <FaGoogle className="text-red-500 group-hover:scale-110 transform transition-transform duration-200" />
              </button>
              <button
                onClick={() => handleSocialRegister('Facebook')}
                className="flex justify-center items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 group"
              >
                <FaFacebookF className="text-blue-600 group-hover:scale-110 transform transition-transform duration-200" />
              </button>
              <button
                onClick={() => handleSocialRegister('Twitter')}
                className="flex justify-center items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 group"
              >
                <FaTwitter className="text-blue-400 group-hover:scale-110 transform transition-transform duration-200" />
              </button>
            </div>
          </div>
          {/* Sign In Link */}
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Already have an account?{' '}
              <a href="#" className="text-blue-600 hover:text-blue-800 font-medium flex items-center justify-center space-x-1 group">
                <span>Sign In</span>
                <FaUserPlus className="group-hover:translate-x-1 transform transition-transform duration-200 rotate-180" />
              </a>
            </p>
          </div>
          {/* Security Notice */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-start space-x-3">
              <FaShieldAlt className="text-blue-600 mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-blue-900">Secure Registration</h4>
                <p className="text-xs text-blue-700 mt-1">
                  Your registration is protected with the highest security & privacy standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>        
    </div>
  );
};

export default Register;
