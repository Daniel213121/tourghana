'use client';

import React from 'react';
import { motion } from 'framer-motion';
import MotionWrapper, { MotionStaggerContainer } from './MotionWrapper';

const ExampleAnimatedPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      
      {/* Hero Section - Framer Motion for entrance */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="py-20 px-4 text-center"
      >
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-5xl font-bold mb-6"
          style={{ color: '#007847' }}
        >
          Welcome to Ghana
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-xl text-gray-600 max-w-2xl mx-auto"
        >
          Experience the beauty, culture, and warmth of Ghana through our guided tours
        </motion.p>
      </motion.section>

      {/* Cards Section - Staggered Framer Motion animations */}
      <section className="py-16 px-4">
        <MotionWrapper variant="slideUp" className="text-center mb-12">
          <h2 className="text-4xl font-bold" style={{ color: '#EF3340' }}>
            Our Services
          </h2>
        </MotionWrapper>

        <MotionStaggerContainer 
          className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8"
          staggerDelay={0.2}
        >
          {['Cultural Tours', 'Adventure Tours', 'Wildlife Safari'].map((service, index) => (
            <MotionWrapper 
              key={index}
              variant="scale" 
              delay={index * 0.2}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                   style={{ backgroundColor: '#FCD116' }}>
                <span className="text-2xl" style={{ color: '#007847' }}>
                  🇬🇭
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-4" style={{ color: '#007847' }}>
                {service}
              </h3>
              <p className="text-gray-600">
                Discover the authentic Ghana through our expertly crafted {service.toLowerCase()}.
              </p>
            </MotionWrapper>
          ))}
        </MotionStaggerContainer>
      </section>

      {/* AOS Section - Scroll-triggered animations */}
      <section className="py-16 px-4 bg-gray-100">
        <div 
          data-aos="fade-up" 
          data-aos-duration="800"
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold" style={{ color: '#007847' }}>
            Ghana Destinations
          </h2>
          <p className="text-xl text-gray-600 mt-4">
            Scroll to discover more about Ghana&apos;s beautiful locations
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { name: 'Cape Coast Castle', delay: '0' },
            { name: 'Kakum National Park', delay: '200' },
            { name: 'Mole National Park', delay: '400' },
            { name: 'Lake Volta', delay: '600' }
          ].map((destination, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={destination.delay}
              data-aos-duration="600"
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="h-48 bg-gradient-to-r from-yellow-400 via-red-500 to-green-600 rounded-lg mb-6"></div>
              <h3 className="text-2xl font-semibold mb-4" style={{ color: '#EF3340' }}>
                {destination.name}
              </h3>
              <p className="text-gray-600">
                Experience the rich history and natural beauty of {destination.name}.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Section - Hover animations with Framer Motion */}
      <section className="py-16 px-4">
        <MotionWrapper variant="slideUp" className="text-center mb-12">
          <h2 className="text-4xl font-bold" style={{ color: '#007847' }}>
            Interactive Elements
          </h2>
        </MotionWrapper>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {['Book a Tour', 'Contact Us'].map((action, index) => (
            <motion.div
              key={index}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)"
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-white p-8 rounded-lg shadow-lg cursor-pointer border-2 border-transparent"
              style={{ 
                borderColor: index === 0 ? '#007847' : '#EF3340'
              }}
            >
              <motion.div
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ 
                  backgroundColor: index === 0 ? '#007847' : '#EF3340'
                }}
              >
                <span className="text-2xl text-white">
                  {index === 0 ? '🎫' : '📞'}
                </span>
              </motion.div>
              <h3 className="text-xl font-semibold text-center" 
                  style={{ color: index === 0 ? '#007847' : '#EF3340' }}>
                {action}
              </h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Final CTA with combined animations */}
      <section 
        data-aos="zoom-in" 
        data-aos-duration="800"
        className="py-20 text-center"
        style={{ backgroundColor: '#007847' }}
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Explore Ghana?
          </h2>
          <motion.button
            whileHover={{ 
              backgroundColor: '#FCD116',
              color: '#007847',
              scale: 1.1
            }}
            className="px-8 py-4 text-xl font-semibold rounded-full border-2 border-white text-white transition-all duration-300"
          >
            Start Your Journey
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
};

export default ExampleAnimatedPage; 