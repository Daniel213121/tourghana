'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowUp } from 'react-icons/hi2';

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, [isClient]);

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  if (!isClient) {
    return null; // Don't render on server side
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 p-3 rounded-full shadow-lg transition-all duration-300 group"
          style={{ 
            backgroundColor: '#007847',
            border: '2px solid #007847'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#FCD116';
            e.currentTarget.style.borderColor = '#FCD116';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#007847';
            e.currentTarget.style.borderColor = '#007847';
          }}
        >
          <HiArrowUp 
            className="w-6 h-6 transition-colors duration-300 group-hover:text-gray-800"
            style={{ color: '#FCD116' }}
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTopButton; 