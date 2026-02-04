'use client';

import React from 'react';
import { motion } from 'framer-motion';
import MotionWrapper, { MotionStaggerContainer } from '../components/MotionWrapper';
import ScrollStorytellingSection from '../components/ScrollStorytellingSection';
import AppleStyleScrollSection from '../components/AppleStyleScrollSection';
import Slider from '../components/Slider';
import { 
  popularDestinations, 
  tourCategories, 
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
              Explore Ghana's most breathtaking locations through our curated selection of must-visit destinations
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
      <section className="py-20 px-4 bg-white">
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
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            staggerDelay={0.1}
          >
            {popularDestinations.slice(0, 8).map((destination, index) => {
              // Map destination names to image files
              const imageMap: { [key: string]: string } = {
                'Cape Coast Castle': 'cape-coast-castle.jpg',
                'Kakum National Park': 'kakum-national-park.jpg',
                'Mole National Park': 'mole-national-park.jpg',
                'Lake Volta': 'lake-volta.jpg',
                'Ashanti Cultural Sites': 'kumasi-cultural-center.jpg',
                'Ada Foah': 'ada-foah.jpg',
                'Elmina Castle': 'elmina-castle.jpg',
                'Kwame Nkrumah Memorial': 'nkrumah-memorial.jpg'
              };
              
              return (
                <MotionWrapper 
                  key={index}
                  variant="scale" 
                  delay={index * 0.1}
                  className="group"
                >
                  <motion.div
                    whileHover={{ y: -10 }}
                    className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 transition-all duration-300 group-hover:shadow-xl"
                  >
                    {/* Image with placeholder */}
                    <div className="h-48 relative bg-gradient-to-br from-yellow-400 via-red-500 to-green-600">
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300"></div>
                      {/* Uncomment when you add images:
                      <Image 
                        src={`/images/${imageMap[destination] || 'placeholder.jpg'}`}
                        alt={destination}
                        fill
                        className="object-cover"
                      />
                      */}
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-lg font-semibold mb-2" style={{ color: '#007847' }}>
                        {destination}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Discover the beauty and history of this amazing location
                      </p>
                    </div>
                  </motion.div>
                </MotionWrapper>
              );
            })}
          </MotionStaggerContainer>
        </div>
      </section>

      {/* Tour Categories Section */}
      <section className="py-20 px-4" style={{ backgroundColor: '#f8f9fa' }}>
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
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            staggerDelay={0.15}
          >
            {tourCategories.map((category, index) => (
              <MotionWrapper 
                key={index}
                variant="slideUp" 
                delay={index * 0.15}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white p-8 rounded-xl shadow-lg text-center cursor-pointer border-2 border-transparent hover:border-yellow-400 transition-all duration-300"
                >
                  <div className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center"
                       style={{ backgroundColor: '#FCD116' }}>
                    <span className="text-2xl" style={{ color: '#007847' }}>
                      {index === 0 ? '🏛️' : index === 1 ? '🏔️' : index === 2 ? '🦁' : 
                       index === 3 ? '🏖️' : index === 4 ? '📿' : '🎭'}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4" style={{ color: '#007847' }}>
                    {category}
                  </h3>
                  <p className="text-gray-600">
                    Experience the best of Ghana through our {category.toLowerCase()} packages
                  </p>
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
              Don't just take our word for it - hear from real travelers who've experienced the magic of Ghana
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