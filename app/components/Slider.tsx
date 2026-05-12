'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2';
import Image from 'next/image';

interface SliderItem {
  id: number;
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  category?: string;
  rating?: number;
  price?: string;
  author?: string;
}

interface SliderProps {
  items: SliderItem[];
  type: 'destinations' | 'testimonials' | 'tours';
  autoPlay?: boolean;
  autoPlayInterval?: number;
}

const Slider = ({ items, type, autoPlay = true, autoPlayInterval = 5000 }: SliderProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-play functionality
  useEffect(() => {
    if (!autoPlay) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === items.length - 1 ? 0 : prevIndex + 1
      );
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, items.length]);

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? items.length - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === items.length - 1 ? 0 : currentIndex + 1);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  if (!items.length) return null;

  return (
    <div className="relative w-full max-w-6xl mx-auto">
      
      {/* Main Slider Container */}
      <div className="relative h-96 sm:h-[28rem] lg:h-[32rem] overflow-hidden rounded-2xl shadow-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            {type === 'destinations' && (
              <DestinationSlide item={items[currentIndex]} />
            )}
            {type === 'testimonials' && (
              <TestimonialSlide item={items[currentIndex]} />
            )}
            {type === 'tours' && (
              <TourSlide item={items[currentIndex]} />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-300 group"
        >
          <HiChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </button>

        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-300 group"
        >
          <HiChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </button>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center mt-6 space-x-2">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'bg-yellow-500 scale-125' 
                : 'bg-gray-400 hover:bg-gray-600'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

// Destination Slide Component
const DestinationSlide = ({ item }: { item: SliderItem }) => (
  <div className="relative w-full h-full">
    {/* Background Image */}
    <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-red-500 to-green-600">
      <Image 
        src={item.image}
        alt={item.title}
        fill
        className="object-cover"
        priority
      />
    </div>
    
    {/* Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
    
    {/* Content */}
    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-12 text-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        {item.category && (
          <span className="inline-block px-3 py-1 mb-4 text-sm font-semibold rounded-full"
                style={{ backgroundColor: '#FCD116', color: '#007847' }}>
            {item.category}
          </span>
        )}
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">{item.title}</h3>
        {item.subtitle && (
          <h4 className="text-lg sm:text-xl mb-4 opacity-90">{item.subtitle}</h4>
        )}
        <p className="text-base sm:text-lg opacity-90 max-w-2xl leading-relaxed">
          {item.description}
        </p>
      </motion.div>
    </div>
  </div>
);

// Testimonial Slide Component with Avatar
const TestimonialSlide = ({ item }: { item: SliderItem }) => {
  // Generate avatar colors based on author name
  const getAvatarColor = (name: string) => {
    const colors = [
      { bg: '#FCD116', text: '#007847' }, // Ghana Yellow with Green text
      { bg: '#EF3340', text: '#FCD116' }, // Ghana Red with Yellow text
      { bg: '#007847', text: '#FCD116' }, // Ghana Green with Yellow text
      { bg: '#B8860B', text: '#FFFFFF' }, // Gold with White text
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const avatarColor = getAvatarColor(item.author || 'Anonymous');
  const initials = item.author 
    ? item.author.split(' ').map(n => n.charAt(0)).join('').toUpperCase()
    : 'A';

  return (
    <div className="relative w-full h-full flex items-center justify-center" 
         style={{ backgroundColor: '#007847' }}>
      <div className="text-center text-white px-6 sm:px-8 lg:px-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Stars Rating */}
          {item.rating && (
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-2xl" style={{ color: '#FCD116' }}>
                  {i < item.rating! ? '★' : '☆'}
                </span>
              ))}
            </div>
          )}
          
          {/* Quote */}
          <blockquote className="text-xl sm:text-2xl lg:text-3xl font-light leading-relaxed mb-8 italic">
            &ldquo;{item.description}&rdquo;
          </blockquote>
          
          {/* Author with Beautiful Avatar */}
          <div className="flex items-center justify-center space-x-4">
            <motion.div 
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center border-4 border-white/20"
              style={{ backgroundColor: avatarColor.bg }}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-xl sm:text-2xl font-bold" style={{ color: avatarColor.text }}>
                {initials}
              </span>
            </motion.div>
            <div>
              <p className="font-semibold text-lg sm:text-xl">{item.author || 'Anonymous'}</p>
              <p className="text-sm sm:text-base opacity-80">{item.subtitle || 'Verified Traveler'}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// Tour Slide Component
const TourSlide = ({ item }: { item: SliderItem }) => (
  <div className="relative w-full h-full">
    {/* Background Image */}
    <div className="absolute inset-0 bg-gradient-to-br from-red-500 via-yellow-500 to-green-600">
      <Image 
        src={item.image}
        alt={item.title}
        fill
        className="object-cover"
      />
    </div>
    
    {/* Overlay */}
    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
    
    {/* Content */}
    <div className="absolute inset-0 flex items-center">
      <div className="p-6 sm:p-8 lg:p-12 text-white max-w-2xl">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {item.category && (
            <span className="inline-block px-3 py-1 mb-4 text-sm font-semibold rounded-full"
                  style={{ backgroundColor: '#EF3340', color: 'white' }}>
              {item.category}
            </span>
          )}
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">{item.title}</h3>
          <p className="text-base sm:text-lg opacity-90 mb-6 leading-relaxed">
            {item.description}
          </p>
          
          <div className="flex items-center justify-between">
            {item.price && (
              <div className="text-2xl font-bold" style={{ color: '#FCD116' }}>
                {item.price}
              </div>
            )}
            <button className="px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
                    style={{ backgroundColor: '#FCD116', color: '#007847' }}>
              Book Now
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  </div>
);

export default Slider; 