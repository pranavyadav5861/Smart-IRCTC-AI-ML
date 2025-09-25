import React, { useState, useEffect } from 'react';
import { 
  FaTrain, 
  FaCalendarAlt, 
  FaUsers, 
  FaSearch, 
  FaExchangeAlt,
  FaMapMarkerAlt,
  FaClock,
  FaStar,
  FaShieldAlt,
  FaHeadset,
  FaMobile,
  FaGift,
  FaArrowRight,
  FaPlay,
  FaCheckCircle,
  FaUser,
  FaBed,
  FaUtensils
} from 'react-icons/fa';
import { MdTrain, MdRestaurant, MdHotel, MdCardTravel, MdFlightTakeoff } from 'react-icons/md';

const Home = () => {
  const [bookingForm, setBookingForm] = useState({
    from: '',
    to: '',
    departDate: '',
    returnDate: '',
    passengers: 1,
    class: 'SL',
    tripType: 'oneWay'
  });

  const [currentSlide, setCurrentSlide] = useState(0);
  const [stats, setStats] = useState({
    bookings: 0,
    routes: 0,
    customers: 0
  });

  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      title: "Discover India by Rail",
      subtitle: "Book your journey across the incredible landscapes of India"
    },
    {
      image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      title: "Premium Travel Experience",
      subtitle: "Enjoy comfort and luxury in our premium train services"
    },
    {
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      title: "Connect Every Corner",
      subtitle: "Linking cities, towns, and hearts across the nation"
    }
  ];

  const popularRoutes = [
    { from: 'New Delhi', to: 'Mumbai', duration: '16h 25m', price: '₹1,230', trains: 12 },
    { from: 'Bangalore', to: 'Chennai', duration: '5h 30m', price: '₹890', trains: 8 },
    { from: 'Kolkata', to: 'New Delhi', duration: '17h 20m', price: '₹1,150', trains: 10 },
    { from: 'Mumbai', to: 'Goa', duration: '11h 45m', price: '₹650', trains: 6 }
  ];
  const trainData = [
  {
    from: 'New Delhi',
    to: 'Mumbai',
    trains: [
      {
        name: 'Rajdhani Express',
        duration: '16h 25m',
        fares: { SL: 1230, '3A': 1850, '2A': 2450, '1A': 3450 }
      },
      {
        name: 'Duronto Express',
        duration: '17h 10m',
        fares: { SL: 1150, '3A': 1750, '2A': 2350, '1A': 3250 }
      }
    ]
  },
  {
    from: 'Mumbai',
    to: 'Goa',
    trains: [
      {
        name: 'Konkan Express',
        duration: '11h 45m',
        fares: { SL: 650, '3A': 950, '2A': 1250, '1A': 1750 }
      }

    ]
  },
  
];

const [searchResults, setSearchResults] = useState([]);


  const services = [
    {
      icon: <MdTrain className="text-3xl text-blue-600" />,
      title: "Train Booking",
      description: "Book train tickets across India with real-time availability"
    },
    {
      icon: <MdRestaurant className="text-3xl text-orange-600" />,
      title: "Food Ordering",
      description: "Order fresh meals and snacks during your journey"
    },
    {
      icon: <MdHotel className="text-3xl text-green-600" />,
      title: "Hotel Booking",
      description: "Find and book hotels near railway stations"
    },
    {
      icon: <MdCardTravel className="text-3xl text-purple-600" />,
      title: "Tour Packages",
      description: "Explore curated travel packages across India"
    }
  ];

  const features = [
    { icon: <FaShieldAlt />, title: "Secure Booking", description: "100% secure payment gateway" },
    { icon: <FaHeadset />, title: "24/7 Support", description: "Round the clock customer service" },
    { icon: <FaMobile />, title: "Mobile App", description: "Book on the go with our mobile app" },
    { icon: <FaGift />, title: "Rewards", description: "Earn points and get exclusive offers" }
  ];



  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Animated counter effect
  useEffect(() => {
    const animateStats = () => {
      const targets = { bookings: 5000000, routes: 8000, customers: 2500000 };
      const duration = 2000;
      const steps = 60;
      const increment = duration / steps;

      let step = 0;
      const timer = setInterval(() => {
        step++;
        const progress = step / steps;
        
        setStats({
          bookings: Math.floor(targets.bookings * progress),
          routes: Math.floor(targets.routes * progress),
          customers: Math.floor(targets.customers * progress)
        });

        if (step >= steps) clearInterval(timer);
      }, increment);
    };

    animateStats();
  }, []);

  const handleInputChange = (field, value) => {
    setBookingForm(prev => ({ ...prev, [field]: value }));
  };

  const swapStations = () => {
    setBookingForm(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from
    }));
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M+';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K+';
    return num.toString();
  };
  const handleBooking = (train, cls, fare) => {
  alert(`Booked ${train.name} in ${cls} class for ₹${fare}`);
};



  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Slider */}
      <section className="relative h-screen overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className="h-full bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            </div>
          </div>
        ))}

        {/* Hero Content */}
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="text-center text-white mb-12">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
                {heroSlides[currentSlide].title}
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200 animate-fade-in-up animation-delay-200">
                {heroSlides[currentSlide].subtitle}
              </p>
            </div>

            {/* Booking Form */}
            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8 animate-fade-in-up animation-delay-400">
              {/* Trip Type Toggle */}
              <div className="flex justify-center mb-6">
                <div className="bg-gray-100 rounded-full p-1 flex">
                  <button
                    onClick={() => handleInputChange('tripType', 'oneWay')}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      bookingForm.tripType === 'oneWay'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-gray-600 hover:text-blue-600'
                    }`}
                  >
                    One Way
                  </button>
                  <button
                    onClick={() => handleInputChange('tripType', 'roundTrip')}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      bookingForm.tripType === 'roundTrip'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-gray-600 hover:text-blue-600'
                    }`}
                  >
                    Round Trip
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                {/* From Station */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
                  <div className="relative">
                    <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500" />
                    <input
                      type="text"
                      placeholder="Departure Station"
                      value={bookingForm.from}
                      onChange={(e) => handleInputChange('from', e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Swap Button */}
                <div className="flex justify-center">
                  <button
                    onClick={swapStations}
                    className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all duration-200 hover:scale-110 transform"
                  >
                    <FaExchangeAlt />
                  </button>
                </div>

                {/* To Station */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
                  <div className="relative">
                    <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-red-500" />
                    <input
                      type="text"
                      placeholder="Arrival Station"
                      value={bookingForm.to}
                      onChange={(e) => handleInputChange('to', e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Departure Date */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Departure</label>
                  <div className="relative">
                    <FaCalendarAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-500" />
                    <input
                      type="date"
                      value={bookingForm.departDate}
                      onChange={(e) => handleInputChange('departDate', e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Search Button */}
                <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center space-x-2 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105">
                  <FaSearch />
                  <button
  onClick={() => {
    const result = trainData.find(
      (route) =>
        route.from.toLowerCase() === bookingForm.from.toLowerCase() &&
        route.to.toLowerCase() === bookingForm.to.toLowerCase()
    );
    if (result) {
      setSearchResults(result.trains);
    } else {
      setSearchResults([]);
      alert("No trains found for this route!");
    }
  }}
  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-lg ..."
>
  <FaSearch />
  <span>Search Trains</span>
</button>

                </button>
              </div>

              {searchResults.length > 0 && (
  <div className="mt-8 bg-white p-6 rounded-xl shadow-lg">
    <h2 className="text-2xl font-bold mb-4">
      Available Trains from {bookingForm.from} → {bookingForm.to}
    </h2>
    <div className="space-y-4">
      {searchResults.map((train, idx) => (
        <div key={idx} className="p-4 border rounded-lg hover:shadow-md">
          <h3 className="text-lg font-semibold">{train.name}</h3>
          <p className="text-gray-600">Duration: {train.duration}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
            {Object.entries(train.fares).map(([cls, fare]) => (
              <button
                key={cls}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                {cls} - ₹{fare}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
)}




              {/* Additional Options */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Passengers</label>
                  <div className="relative">
                    <FaUsers className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <select
                      value={bookingForm.passengers}
                      onChange={(e) => handleInputChange('passengers', e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {[1,2,3,4,5,6].map(num => (
                        <option key={num} value={num}>{num} Passenger{num > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Class</label>
                  <select
                    value={bookingForm.class}
                    onChange={(e) => handleInputChange('class', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="SL">Sleeper (SL)</option>
                    <option value="3A">AC 3 Tier (3A)</option>
                    <option value="2A">AC 2 Tier (2A)</option>
                    <option value="1A">AC First Class (1A)</option>
                  </select>
                </div>

                {bookingForm.tripType === 'roundTrip' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date</label>
                    <input
                      type="date"
                      value={bookingForm.returnDate}
                      onChange={(e) => handleInputChange('returnDate', e.target.value)}
                      min={bookingForm.departDate || new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <div className="text-4xl md:text-5xl font-bold">{formatNumber(stats.bookings)}</div>
              <div className="text-blue-200 text-lg">Happy Bookings</div>
            </div>
            <div className="space-y-4">
              <div className="text-4xl md:text-5xl font-bold">{formatNumber(stats.routes)}</div>
              <div className="text-blue-200 text-lg">Train Routes</div>
            </div>
            <div className="space-y-4">
              <div className="text-4xl md:text-5xl font-bold">{formatNumber(stats.customers)}</div>
              <div className="text-blue-200 text-lg">Satisfied Customers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive travel solutions for all your railway and hospitality needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
                <div className="mb-6 flex justify-center transform group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
                <button className="mt-6 text-blue-600 font-medium flex items-center justify-center space-x-2 group">
                  <span>Learn More</span>
                  <FaArrowRight className="transform group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Popular Routes</h2>
            <p className="text-xl text-gray-600">Most traveled destinations across India</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularRoutes.map((route, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-lg font-semibold text-gray-900">{route.from}</div>
                    <FaTrain className="text-blue-600" />
                    <div className="text-lg font-semibold text-gray-900">{route.to}</div>
                  </div>
                  
                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center space-x-1">
                        <FaClock className="text-gray-400" />
                        <span>{route.duration}</span>
                      </span>
                      <span className="text-lg font-bold text-blue-600">{route.price}</span>
                    </div>
                    <div className="text-gray-500">{route.trains} trains available</div>
                  </div>

                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose IRCTC?</h2>
            <p className="text-xl text-gray-600">Experience the best in railway booking and travel services</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600 text-2xl group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join millions of travelers who trust IRCTC for their railway booking needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center space-x-2">
              <FaUser />
              <span>Create Account</span>
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-200 flex items-center justify-center space-x-2">
              <FaPlay />
              <span>Watch Demo</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;