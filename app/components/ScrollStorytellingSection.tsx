'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const ScrollStorytellingSection = () => {
  const [isClient, setIsClient] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const pinnedSectionRef = useRef<HTMLDivElement>(null);
  const revealTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient || typeof window === 'undefined') return;

    // Register the ScrollTrigger plugin only on client side
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Hero text parallax effect
      gsap.to(heroTextRef.current, {
        yPercent: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });

      // Image zoom and parallax
      gsap.to(imageRef.current, {
        scale: 1.2,
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: imageRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });

      // Pinned section with text reveal
      const revealText = revealTextRef.current?.children;
      if (revealText) {
        gsap.set(revealText, { yPercent: 100, opacity: 0 });
        
        gsap.to(revealText, {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: pinnedSectionRef.current,
            start: 'top center',
            end: 'bottom center',
            scrub: 1,
            pin: true,
          }
        });
      }

      // Destination cards stagger reveal
      const cards = document.querySelectorAll('.destination-card');
      cards.forEach((card, index) => {
        gsap.set(card, { yPercent: 50, opacity: 0 });
        
        gsap.to(card, {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'bottom 15%',
            scrub: 1,
            refreshPriority: -1,
            invalidateOnRefresh: true,
          }
        });
      });

      // Refresh ScrollTrigger after setup
      ScrollTrigger.refresh();
    }, containerRef);

    return () => ctx.revert();
  }, [isClient]);

  // Render without GSAP animations on server side to prevent hydration mismatch
  if (!isClient) {
    return (
      <div className="scroll-storytelling" suppressHydrationWarning>
        {/* Hero Parallax Section */}
        <section className="relative h-screen overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/emmanuel-offei-rEBd3_2M-FU-unsplash.jpg"
              alt="Beautiful Ghana landscape"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 via-red-500/30 to-green-600/20"></div>
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
          
          <div className="relative z-10 h-full flex items-center justify-center text-center text-white px-4">
            <div className="max-w-4xl">
              <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold mb-6 leading-tight">
                Ghana
                <span className="block" style={{ color: '#FCD116' }}>Awaits</span>
              </h1>
              <p className="text-xl sm:text-2xl lg:text-3xl opacity-90">
                Where every journey tells a story
              </p>
            </div>
          </div>
        </section>

        {/* Pinned Text Reveal Section */}
        <section className="relative min-h-screen bg-gradient-to-b from-green-800 to-green-900 flex items-center justify-center text-white">
          <div className="text-center max-w-4xl px-4">
            <div className="space-y-8">
              <h2 className="text-4xl lg:text-6xl font-bold">Discover</h2>
              <h2 className="text-4xl lg:text-6xl font-bold">Experience</h2>
              <h2 className="text-4xl lg:text-6xl font-bold">Remember</h2>
            </div>
          </div>
        </section>

        {/* Destinations Grid */}
        <section className="py-20 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16" style={{ color: '#007847' }}>
              Featured Destinations
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { name: 'Cape Coast Castle', image: '/images/cape-coast.jpg' },
                { name: 'Kakum National Park', image: '/images/kakum.jpg' },
                { name: 'Mole National Park', image: '/images/mole.jpg' },
                { name: 'Labadi Beach', image: '/images/labadi.jpg' },
                { name: 'Kumasi Central Market', image: '/images/kumasi.jpg' },
                { name: 'Volta Region Waterfalls', image: '/images/volta.jpg' }
              ].map((destination, index) => (
                <div 
                  key={index} 
                  className="destination-card bg-white rounded-xl shadow-lg overflow-hidden"
                >
                  <div className="h-48 bg-gradient-to-br from-yellow-400 via-red-500 to-green-600 relative">
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <span className="text-white text-xl font-semibold">{destination.name}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2" style={{ color: '#007847' }}>
                      {destination.name}
                    </h3>
                    <p className="text-gray-600">
                      Discover the beauty and history of this amazing destination.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="scroll-storytelling">
      {/* Hero Parallax Section */}
      <section className="relative h-screen overflow-hidden">
        <div ref={imageRef} className="absolute inset-0">
          <Image
            src="/images/emmanuel-offei-rEBd3_2M-FU-unsplash.jpg"
            alt="Beautiful Ghana landscape"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 via-red-500/30 to-green-600/20"></div>
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div ref={heroTextRef} className="relative z-10 h-full flex items-center justify-center text-center text-white px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold mb-6 leading-tight">
              Ghana
              <span className="block" style={{ color: '#FCD116' }}>Awaits</span>
            </h1>
            <p className="text-xl sm:text-2xl lg:text-3xl opacity-90">
              Where every journey tells a story
            </p>
          </div>
        </div>
      </section>

      {/* Pinned Text Reveal Section */}
      <section ref={pinnedSectionRef} className="relative min-h-screen bg-gradient-to-b from-green-800 to-green-900 flex items-center justify-center text-white">
        <div className="text-center max-w-4xl px-4">
          <div ref={revealTextRef} className="space-y-8">
            <h2 className="text-4xl lg:text-6xl font-bold">Discover</h2>
            <h2 className="text-4xl lg:text-6xl font-bold">Experience</h2>
            <h2 className="text-4xl lg:text-6xl font-bold">Remember</h2>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16" style={{ color: '#007847' }}>
            Featured Destinations
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Cape Coast Castle', image: '/images/cape-coast.jpg' },
              { name: 'Kakum National Park', image: '/images/kakum.jpg' },
              { name: 'Mole National Park', image: '/images/mole.jpg' },
              { name: 'Labadi Beach', image: '/images/labadi.jpg' },
              { name: 'Kumasi Central Market', image: '/images/kumasi.jpg' },
              { name: 'Volta Region Waterfalls', image: '/images/volta.jpg' }
            ].map((destination, index) => (
              <div 
                key={index} 
                className="destination-card bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="h-48 bg-gradient-to-br from-yellow-400 via-red-500 to-green-600 relative">
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <span className="text-white text-xl font-semibold">{destination.name}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2" style={{ color: '#007847' }}>
                    {destination.name}
                  </h3>
                  <p className="text-gray-600">
                    Discover the beauty and history of this amazing destination.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ScrollStorytellingSection; 