"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { serviceCategories } from '@/data/marketplace/categories';

const CategoryCard = ({ category, index }) => {
  const IconComponent = category.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group cursor-pointer"
    >
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden h-full">
        {/* Image section */}
        <div className="relative h-48 overflow-hidden">
          <Image
            src={category.image}
            alt={category.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300"></div>
          
          {/* Icon overlay */}
          <div className="absolute top-4 right-4">
            <div className={`
              w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg
              ${category.color === 'orange' ? 'bg-orange' : 
                category.color === 'blue' ? 'bg-blue' : 
                category.color === 'yellow' ? 'bg-yellow' : 
                category.color === 'red' ? 'bg-red' : 'bg-orange'}
            `}>
              <IconComponent className="text-xl" />
            </div>
          </div>
        </div>

        {/* Content section */}
        <div className="p-6">
          <h3 className="heading5 text-black mb-3 group-hover:text-orange transition-colors duration-300">
            {category.title}
          </h3>
          <p className="text-variant1 text-sm leading-relaxed mb-4">
            {category.description}
          </p>
          
          {/* CTA */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-orange group-hover:text-orange/80 transition-colors">
              Get Quotes
            </span>
            <motion.div
              className="w-8 h-8 rounded-full bg-surface group-hover:bg-orange flex items-center justify-center transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg 
                className="w-4 h-4 text-variant1 group-hover:text-white transition-colors duration-300" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const CategoryGrid = () => {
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
            Popular <span className="text-orange">Services</span>
          </h2>
          <p className="text-lg text-variant1">
            Browse our most requested home services and connect with trusted professionals in your area.
          </p>
        </motion.div>

        {/* Categories grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {serviceCategories.map((category, index) => (
            <CategoryCard 
              key={category.id} 
              category={category} 
              index={index}
            />
          ))}
        </div>

        {/* View all button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <button className="btn bg-white text-orange border-2 border-orange hover:bg-orange hover:text-white transition-all duration-300">
            View All Services
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default CategoryGrid;
