"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiClock, FiDollarSign, FiArrowRight } from 'react-icons/fi';
import { mockRequests } from '@/data/marketplace/mockRequests';

const RequestCard = ({ request, index }) => {
  const getUrgencyColor = (urgency) => {
    switch (urgency.toLowerCase()) {
      case 'asap':
        return 'bg-red text-white';
      case 'this week':
        return 'bg-orange text-white';
      case 'flexible':
        return 'bg-blue text-white';
      default:
        return 'bg-surface text-variant1';
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Plumbing': 'text-blue',
      'Electrical': 'text-yellow',
      'Painting': 'text-red',
      'Renovation': 'text-orange',
      'HVAC': 'text-orange',
      'Roofing': 'text-blue',
      'Handyman': 'text-red',
      'Moving': 'text-yellow'
    };
    return colors[category] || 'text-orange';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 h-full border border-outline hover:border-orange/20">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="heading6 text-black mb-2 group-hover:text-orange transition-colors duration-300">
              {request.title}
            </h3>
            <div className="flex items-center gap-2 mb-3">
              <span className={`text-sm font-medium ${getCategoryColor(request.category)}`}>
                {request.category}
              </span>
              <span className="w-1 h-1 bg-outline rounded-full"></span>
              <span className="text-sm text-variant1 flex items-center gap-1">
                <FiMapPin className="text-xs" />
                {request.location}
              </span>
            </div>
          </div>
          
          {/* Urgency badge */}
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${getUrgencyColor(request.urgency)}`}>
            {request.urgency}
          </div>
        </div>

        {/* Description */}
        <p className="text-variant1 text-sm leading-relaxed mb-4 line-clamp-2">
          {request.description}
        </p>

        {/* Details */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1 text-sm text-variant1">
            <FiDollarSign className="text-orange" />
            <span className="font-medium text-black">{request.budget}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-variant1">
            <FiClock className="text-xs" />
            <span>{request.timePosted}</span>
          </div>
        </div>

        {/* CTA */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center gap-2 bg-surface hover:bg-orange text-variant1 hover:text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 group-hover:shadow-md"
        >
          <span>View Details</span>
          <FiArrowRight className="text-sm group-hover:translate-x-1 transition-transform duration-300" />
        </motion.button>
      </div>
    </motion.div>
  );
};

const FeaturedRequests = () => {
  return (
    <section className="py-20 bg-surface">
      <div className="container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="heading2 text-black mb-4">
            Recent <span className="text-orange">Requests</span>
          </h2>
          <p className="text-lg text-variant1">
            See what projects others are posting and get inspired for your own home improvement needs.
          </p>
        </motion.div>

        {/* Requests grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {mockRequests.slice(0, 8).map((request, index) => (
            <RequestCard 
              key={request.id} 
              request={request} 
              index={index}
            />
          ))}
        </div>

        {/* View more section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <button className="btn bg-white text-orange border-2 border-orange hover:bg-orange hover:text-white transition-all duration-300 mr-4">
            View All Requests
          </button>
          <button className="btn bg-orange text-white hover:bg-orange/90 transition-all duration-300">
            Post Your Project
          </button>
        </motion.div>

        {/* Info banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white rounded-2xl p-8 mt-16 border border-outline"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="heading4 text-black mb-4">
                Ready to Get Professional Help?
              </h3>
              <p className="text-variant1 mb-6">
                Post your project details and receive quotes from qualified professionals in your area. It's free and takes just a few minutes.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm text-variant1">
                  <div className="w-2 h-2 bg-orange rounded-full"></div>
                  <span>Free to post</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-variant1">
                  <div className="w-2 h-2 bg-blue rounded-full"></div>
                  <span>Multiple quotes</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-variant1">
                  <div className="w-2 h-2 bg-yellow rounded-full"></div>
                  <span>Verified professionals</span>
                </div>
              </div>
            </div>
            <div className="text-center md:text-right">
              <button className="btn bg-orange text-white hover:bg-orange/90 transition-all duration-300 transform hover:scale-105">
                Get Started Now
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedRequests;
