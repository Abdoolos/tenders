"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiMapPin } from 'react-icons/fi';
import { serviceCategories } from '@/data/marketplace/categories';

const HeroSearch = () => {
  const [serviceType, setServiceType] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    // Non-functional as requested - just for UI demo
    console.log('Search for:', serviceType, 'in', location);
  };

  return (
    <section className="hero-search relative bg-gradient-to-r from-orange/10 to-blue/10 py-20 lg:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-white/80"></div>
      <div className="absolute top-10 right-10 w-64 h-64 bg-orange/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 left-10 w-48 h-48 bg-blue/5 rounded-full blur-3xl"></div>
      
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Hero headline */}
          <motion.h1 
            className="heading1 text-black mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Find Trusted <span className="text-orange">Professionals</span> for Your Home Projects
          </motion.h1>
          
          <motion.p 
            className="text-xl text-variant1 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Get multiple quotes from verified local professionals. Compare prices, read reviews, and hire the best person for the job.
          </motion.p>

          {/* Search form */}
          <motion.form
            onSubmit={handleSearch}
            className="bg-white rounded-2xl shadow-xl p-6 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="grid md:grid-cols-12 gap-4 items-end">
              {/* Service type selector */}
              <div className="md:col-span-5">
                <label htmlFor="service-type" className="block text-sm font-medium text-black mb-2">
                  What service do you need?
                </label>
                <div className="relative">
                  <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-variant2 text-xl" />
                  <select
                    id="service-type"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 border-2 border-outline rounded-xl focus:border-orange focus:outline-none text-black bg-white"
                    required
                  >
                    <option value="">Select a service...</option>
                    {serviceCategories.map((category) => (
                      <option key={category.id} value={category.title}>
                        {category.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Location input */}
              <div className="md:col-span-4">
                <label htmlFor="location" className="block text-sm font-medium text-black mb-2">
                  Where?
                </label>
                <div className="relative">
                  <FiMapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-variant2 text-xl" />
                  <input
                    type="text"
                    id="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter your location..."
                    className="w-full pl-12 pr-4 py-4 border-2 border-outline rounded-xl focus:border-orange focus:outline-none text-black bg-white"
                    required
                  />
                </div>
              </div>

              {/* Search button */}
              <div className="md:col-span-3">
                <button
                  type="submit"
                  className="w-full bg-orange hover:bg-orange/90 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-orange/30"
                >
                  Get Quotes
                </button>
              </div>
            </div>

            {/* Popular searches */}
            <div className="mt-6 text-center">
              <span className="text-sm text-variant1 mr-3">Popular searches:</span>
              {['Plumbing', 'Electrical', 'Painting', 'HVAC'].map((term, index) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setServiceType(term)}
                  className="inline-block text-sm text-orange hover:text-orange/80 mx-2 underline hover:no-underline transition-all"
                >
                  {term}
                </button>
              ))}
            </div>
          </motion.form>

          {/* Trust indicators */}
          <motion.div
            className="mt-12 flex flex-wrap justify-center items-center gap-8 text-variant1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-orange rounded-full"></div>
              <span className="text-sm">Verified Professionals</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue rounded-full"></div>
              <span className="text-sm">Free Quotes</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-yellow rounded-full"></div>
              <span className="text-sm">No Hidden Fees</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSearch;
