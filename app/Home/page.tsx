'use client';

import React from 'react';
import { motion } from 'framer-motion';
import MotionWrapper, { MotionStaggerContainer } from '../components/MotionWrapper';
import ScrollStorytellingSection from '../components/ScrollStorytellingSection';
import AppleStyleScrollSection from '../components/AppleStyleScrollSection';
import Slider from '../components/Slider';
import {
  destinationSlides,
  testimonialSlides,
  tourSlides
} from '../constant/constant';
import Image from 'next/image';

const HomePage = () => {
  return (
    <div className="overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        {/* Background overlay */}
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        
        {/* Background hero image - Replace with actual Ghana landscape */}
        <div className="absolute inset-0">
          <Image 
            src="/images/ghana-hero-landscape.jpg" 
            alt="Ghana landscape" 
            fill 
            className="object-cover" 
            priority 
          />
          <div className="w-full h-full bg-gradient-to-r from-yellow-400 via-red-500 to-green-600 opacity-20 absolute inset-0"></div>
        </div>
        
        {/* Hero content */}
        <div className="relative z-20 text-center text-white px-4 max-w-6xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            Discover the Magic of 
            <span className="block" style={{ color: '#FCD116' }}>Ghana</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg sm:text-xl lg:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            Experience rich culture, breathtaking landscapes, warm hospitality, and centuries of history in the heart of West Africa
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: '#FCD116', color: '#007847' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 border-2"
              style={{ 
                backgroundColor: '#007847',
                color: '#FCD116',
                borderColor: '#007847'
              }}
            >
              Start Your Journey
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: 'white', color: '#007847' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 text-lg font-semibold rounded-full border-2 border-white text-white bg-transparent transition-all duration-300"
            >
              Watch Video
            </motion.button>
          </motion.div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white rounded-full flex justify-center"
          >
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Destinations Slider */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <MotionWrapper variant="slideUp" className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" style={{ color: '#007847' }}>
              Featured Destinations
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore Ghana&apos;s most breathtaking locations through our curated selection of must-visit destinations
            </p>
          </MotionWrapper>

          <MotionWrapper variant="scale" delay={0.3}>
            <Slider 
              items={destinationSlides} 
              type="destinations" 
              autoPlay={true}
              autoPlayInterval={6000}
            />
          </MotionWrapper>
        </div>
      </section>

      {/* Apple-Style Scroll Storytelling Section */}
      <ScrollStorytellingSection />
      
      {/* Apple-Style Advanced Scroll Effects */}
      <AppleStyleScrollSection />

      {/* Tour Packages Slider */}
      <section className="py-20 px-4" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="max-w-7xl mx-auto">
          <MotionWrapper variant="slideUp" className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" style={{ color: '#EF3340' }}>
              Popular Tour Packages
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from our expertly crafted tour packages designed to give you the ultimate Ghana experience
            </p>
          </MotionWrapper>

          <MotionWrapper variant="scale" delay={0.3}>
            <Slider 
              items={tourSlides} 
              type="tours" 
              autoPlay={true}
              autoPlayInterval={7000}
            />
          </MotionWrapper>
        </div>
      </section>

      {/* Popular Destinations Grid */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <MotionWrapper variant="slideUp" className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" style={{ color: '#007847' }}>
              More Destinations to Explore
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover additional incredible locations across Ghana
            </p>
          </MotionWrapper>

          <MotionStaggerContainer
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            staggerDelay={0.08}
          >
            {[
              { name: 'Cape Coast Castle',       image: '/images/cape-coast-castle.jpg',                       tag: 'History'   },
              { name: 'Kakum National Park',     image: '/images/kakum-national-park.jpeg',                    tag: 'Nature'    },
              { name: 'Mole National Park',      image: '/images/mole-national-park.jpg',                      tag: 'Safari'    },
              { name: 'Lake Volta',              image: '/images/lake-volta.jpg',                              tag: 'Adventure' },
              { name: 'Ashanti Cultural Sites',  image: '/images/tour-heritage.jpg',                           tag: 'Culture'   },
              { name: 'Ada Foah',                image: '/images/ransford-quaye-RCAUud6Wcmo-unsplash.jpg',     tag: 'Beach'     },
              { name: 'Elmina Castle',           image: '/images/ghana-hero-landscape-1.jpg',                  tag: 'History'   },
              { name: 'Kwame Nkrumah Memorial',  image: '/images/kojo-nana-GtnFtsPXKME-unsplash.jpg',         tag: 'Culture'   },
            ].map((dest, index) => (
              <MotionWrapper key={index} variant="scale" delay={index * 0.08} className="group">
                <motion.div
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 group-hover:shadow-xl transition-all duration-300 cursor-pointer"
                >
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={dest.image}
                      alt={dest.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <span
                      className="absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full shadow"
                      style={{ backgroundColor: '#FCD116', color: '#007847' }}
                    >
                      {dest.tag}
                    </span>
                  </div>
                  <div className="p-5 flex items-center justify-between">
                    <h3 className="text-sm font-semibold leading-snug" style={{ color: '#007847' }}>
                      {dest.name}
                    </h3>
                    <span
                      className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold ml-2"
                      style={{ backgroundColor: '#EF3340' }}
                    >
                      →
                    </span>
                  </div>
                </motion.div>
              </MotionWrapper>
            ))}
          </MotionStaggerContainer>
        </div>
      </section>

      {/* Tour Categories Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <MotionWrapper variant="slideUp" className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" style={{ color: '#EF3340' }}>
              Tour Categories
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from our diverse range of tour types designed for every type of traveler
            </p>
          </MotionWrapper>

          <MotionStaggerContainer
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            staggerDelay={0.1}
          >
            {[
              { name: 'Cultural Tours',    image: '/images/tour-heritage.jpg',                       desc: 'Explore ancient kingdoms and living traditions' },
              { name: 'Adventure Tours',   image: '/images/waterfall.jpg',                           desc: 'Hike, kayak and discover Ghana\'s wild side' },
              { name: 'Wildlife Safari',   image: '/images/mole-national-park.jpg',                  desc: 'Spot elephants and exotic birds up close' },
              { name: 'Beach & Coastal',   image: '/images/ransford-quaye-RCAUud6Wcmo-unsplash.jpg', desc: 'Relax on pristine Atlantic shores' },
              { name: 'Historical Sites',  image: '/images/cape-coast-castle.jpg',                   desc: 'Walk through centuries of rich Ghanaian history' },
              { name: 'Festival & Events', image: '/images/kojo-nana-GtnFtsPXKME-unsplash.jpg',     desc: 'Celebrate vibrant culture and community spirit' },
            ].map((cat, index) => (
              <MotionWrapper key={index} variant="scale" delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative h-72 rounded-2xl overflow-hidden cursor-pointer shadow-lg"
                >
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Base dark gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  {/* Hover colour tint */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                    style={{ backgroundColor: '#FCD116' }}
                  />
                  {/* Text */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-bold mb-1">{cat.name}</h3>
                    <p className="text-sm text-white/80 leading-snug translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      {cat.desc}
                    </p>
                  </div>
                  {/* Arrow badge */}
                  <div
                    className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100"
                    style={{ backgroundColor: '#FCD116', color: '#007847' }}
                  >
                    →
                  </div>
                </motion.div>
              </MotionWrapper>
            ))}
          </MotionStaggerContainer>
        </div>
      </section>

      {/* Customer Testimonials Slider */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <MotionWrapper variant="slideUp" className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" style={{ color: '#007847' }}>
              What Our Travelers Say
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Don&apos;t just take our word for it - hear from real travelers who&apos;ve experienced the magic of Ghana
            </p>
          </MotionWrapper>

          <MotionWrapper variant="scale" delay={0.3}>
            <Slider 
              items={testimonialSlides} 
              type="testimonials" 
              autoPlay={true}
              autoPlayInterval={8000}
            />
          </MotionWrapper>
        </div>
      </section>

      {/* Why Choose Ghana Section */}
      <section className="py-20 px-4" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Content */}
            <MotionWrapper variant="slideLeft">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8" style={{ color: '#007847' }}>
                Why Choose Ghana?
              </h2>
              
              <div className="space-y-6">
                {[
                  { icon: '🏰', title: 'Rich History', desc: 'Explore centuries of African heritage and colonial history' },
                  { icon: '🌿', title: 'Natural Beauty', desc: 'From pristine beaches to lush rainforests and savannas' },
                  { icon: '🤝', title: 'Warm Hospitality', desc: 'Experience the friendliest people in West Africa' },
                  { icon: '🎨', title: 'Vibrant Culture', desc: 'Discover traditional arts, music, and festivals' }
                ].map((feature, index) => (
                  <MotionWrapper 
                    key={index}
                    variant="slideLeft" 
                    delay={index * 0.1}
                    className="flex items-start space-x-4"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
                         style={{ backgroundColor: '#FCD116' }}>
                      <span className="text-xl">{feature.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2" style={{ color: '#EF3340' }}>
                        {feature.title}
                      </h3>
                      <p className="text-gray-600">{feature.desc}</p>
                    </div>
                  </MotionWrapper>
                ))}
              </div>
            </MotionWrapper>
            
            {/* Image placeholder */}
            <MotionWrapper variant="slideRight">
              <div className="h-96 lg:h-full bg-gradient-to-br from-yellow-400 via-red-500 to-green-600 rounded-xl shadow-xl relative overflow-hidden">
                <div className="w-full h-full bg-black/10 rounded-xl flex items-center justify-center">
                  <span className="text-6xl">🇬🇭</span>
                  {/* Uncomment when you add the image:
                  <Image 
                    src="/images/ghana-hospitality.jpg" 
                    alt="Ghana hospitality" 
                    fill 
                    className="object-cover rounded-xl" 
                  />
                  */}
                </div>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 px-4 text-center text-white" style={{ backgroundColor: '#007847' }}>
        <MotionWrapper variant="slideUp">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Explore Ghana?
          </h2>
          <p className="text-lg sm:text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of travelers who have discovered the beauty of Ghana with us
          </p>
          
          <motion.button
            whileHover={{ 
              scale: 1.05, 
              backgroundColor: '#FCD116',
              color: '#007847'
            }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 text-xl font-semibold rounded-full border-2 transition-all duration-300"
            style={{ 
              backgroundColor: 'transparent',
              borderColor: '#FCD116',
              color: '#FCD116'
            }}
          >
            Book Your Adventure Today
          </motion.button>
        </MotionWrapper>
      </section>
    </div>
  );
};

export default HomePage;