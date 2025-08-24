"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { FiEdit, FiUsers, FiCheckCircle } from 'react-icons/fi';

const steps = [
  {
    id: 1,
    icon: FiEdit,
    title: "Describe Your Job",
    description: "Tell us what you need done. Provide details about your project, timeline, and budget preferences.",
    color: "orange"
  },
  {
    id: 2,
    icon: FiUsers,
    title: "Compare Quotes",
    description: "Receive multiple quotes from verified professionals. Compare prices, reviews, and portfolios.",
    color: "blue"
  },
  {
    id: 3,
    icon: FiCheckCircle,
    title: "Choose a Pro",
    description: "Select the best professional for your needs and get your project completed with confidence.",
    color: "yellow"
  }
];

const StepCard = ({ step, index }) => {
  const IconComponent = step.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="text-center relative"
    >
      {/* Step number */}
      <div className="relative mb-6">
        <div className={`
          w-20 h-20 mx-auto rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg
          ${step.color === 'orange' ? 'bg-orange' : 
            step.color === 'blue' ? 'bg-blue' : 
            step.color === 'yellow' ? 'bg-yellow' : 'bg-orange'}
        `}>
          <IconComponent className="text-3xl" />
        </div>
        
        {/* Step number badge */}
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-white border-2 border-orange rounded-full flex items-center justify-center">
          <span className="text-sm font-bold text-orange">{step.id}</span>
        </div>

        {/* Connecting line (hidden on last step) */}
        {index < steps.length - 1 && (
          <div className="hidden lg:block absolute top-10 left-full w-32 h-0.5 bg-outline transform -translate-y-1/2 z-0">
            <motion.div
              className="h-full bg-orange"
              initial={{ width: '0%' }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: (index * 0.2) + 0.5 }}
            />
          </div>
        )}
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: (index * 0.2) + 0.3 }}
      >
        <h3 className="heading5 text-black mb-4">{step.title}</h3>
        <p className="text-variant1 leading-relaxed max-w-xs mx-auto">
          {step.description}
        </p>
      </motion.div>
    </motion.div>
  );
};

const HowItWorks = () => {
  return (
    <section className="py-20 bg-white">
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
            How It <span className="text-orange">Works</span>
          </h2>
          <p className="text-lg text-variant1">
            Getting professional help for your home projects has never been easier. Follow these simple steps to connect with trusted professionals.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 relative">
          {steps.map((step, index) => (
            <StepCard key={step.id} step={step} index={index} />
          ))}
        </div>

        {/* CTA section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-orange/5 to-blue/5 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="heading4 text-black mb-4">Ready to Get Started?</h3>
            <p className="text-variant1 mb-6">
              Join thousands of satisfied customers who found the perfect professional for their home projects.
            </p>
            <button className="btn bg-orange text-white hover:bg-orange/90 transition-all duration-300 transform hover:scale-105">
              Post Your Project
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16"
        >
          {[
            { number: "10K+", label: "Projects Completed" },
            { number: "5K+", label: "Verified Professionals" },
            { number: "4.8", label: "Average Rating" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="heading3 text-orange mb-2">{stat.number}</div>
              <div className="text-variant1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
