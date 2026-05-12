'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const AppleStyleScrollSection = () => {
  const horizontalRef = useRef<HTMLDivElement>(null);
  const textMorphRef = useRef<HTMLDivElement>(null);
  const numbersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      
      // Horizontal scroll section (like Apple TV+ page)
      if (horizontalRef.current) {
        const sections = horizontalRef.current.querySelectorAll('.horizontal-section');
        
        gsap.to(sections, {
          xPercent: -100 * (sections.length - 1),
          ease: 'none',
          scrollTrigger: {
            trigger: horizontalRef.current,
            pin: true,
            scrub: 1,
            snap: 1 / (sections.length - 1),
            end: () => `+=${horizontalRef.current!.offsetWidth * sections.length}`
          }
        });
      }

      // Text morphing effect (like Apple's product reveals)
      if (textMorphRef.current) {
        const texts = textMorphRef.current.querySelectorAll('.morph-text');
        
        texts.forEach((text, index) => {
          if (index === 0) return; // First text starts visible
          
          gsap.set(text, { opacity: 0, scale: 0.8 });
          
          gsap.to(text, {
            opacity: 1,
            scale: 1,
            duration: 1,
            onComplete: () => {
              if (index > 0) {
                gsap.to(texts[index - 1], { opacity: 0, scale: 0.8, duration: 0.5 });
              }
            },
            scrollTrigger: {
              trigger: text,
              start: 'top 60%',
              end: 'bottom 40%',
              scrub: 1,
            }
          });
        });
      }

      // Animated numbers counter
      if (numbersRef.current) {
        const numbers = numbersRef.current.querySelectorAll('.count-number');
        
        numbers.forEach((numberEl) => {
          const target = parseInt(numberEl.getAttribute('data-target') || '0');
          const obj = { value: 0 };
          
          gsap.to(obj, {
            value: target,
            duration: 2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: numberEl,
              start: 'top 80%',
              onUpdate: () => {
                numberEl.textContent = Math.round(obj.value).toLocaleString();
              }
            }
          });
        });
      }

      // Image reveal sequence
      const imageCards = document.querySelectorAll('.image-reveal-card');
      imageCards.forEach((card) => {
        const image = card.querySelector('.card-image');
        const overlay = card.querySelector('.card-overlay');
        
        // Set initial state
        gsap.set(image, { scale: 1.3 });
        gsap.set(overlay, { scaleX: 1 });
        
        // Create timeline for this card
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 70%',
            end: 'bottom 30%',
            scrub: 1,
          }
        });
        
        tl.to(overlay, { scaleX: 0, transformOrigin: 'right center', duration: 1 })
          .to(image, { scale: 1, duration: 1 }, '-=0.5');
      });

    }, []);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Horizontal Scroll Section */}
      <div ref={horizontalRef} className="horizontal-scroll-container h-screen overflow-hidden">
        <div className="flex h-full">
          
          {/* Section 1 - Cultural Heritage */}
          <section className="horizontal-section flex-shrink-0 w-screen h-full flex items-center justify-center relative">
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src="/images/ransford-quaye-RCAUud6Wcmo-unsplash.jpg"
                alt="Ghana cultural heritage"
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-black/30"></div>
            </div>

            <div className="relative z-10 text-center text-white px-8 max-w-4xl">
              <h2 className="text-5xl sm:text-6xl lg:text-8xl font-bold mb-6">
                Cultural
              </h2>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-light mb-8" style={{ color: '#FCD116' }}>
                Heritage
              </h3>
              <p className="text-xl sm:text-2xl opacity-90 leading-relaxed">
                Discover the rich traditions of Ghana&apos;s diverse ethnic groups and their timeless customs
              </p>
            </div>
          </section>

          {/* Section 2 - Wildlife */}
          <section className="horizontal-section flex-shrink-0 w-screen h-full flex items-center justify-center relative">
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src="/images/david-clode-nyvR6wbU1ho-unsplash.jpg"
                alt="Ghana wildlife safari"
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-black/30"></div>
            </div>

            <div className="relative z-10 text-center text-white px-8 max-w-4xl">
              <h2 className="text-5xl sm:text-6xl lg:text-8xl font-bold mb-6">
                Wildlife
              </h2>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-light mb-8" style={{ color: '#FCD116' }}>
                Safari
              </h3>
              <p className="text-xl sm:text-2xl opacity-90 leading-relaxed">
                Experience elephants, primates, and exotic birds in their natural West African habitat
              </p>
            </div>
          </section>

          {/* Section 3 - Adventure */}
          <section className="horizontal-section flex-shrink-0 w-screen h-full flex items-center justify-center relative">
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src="/images/kakum-national-park.jpeg"
                alt="Ghana adventure at Kakum National Park"
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-black/30"></div>
            </div>

            <div className="relative z-10 text-center text-white px-8 max-w-4xl">
              <h2 className="text-5xl sm:text-6xl lg:text-8xl font-bold mb-6">
                Adventure
              </h2>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-light mb-8" style={{ color: '#FCD116' }}>
                Awaits
              </h3>
              <p className="text-xl sm:text-2xl opacity-90 leading-relaxed">
                From canopy walks to coastal exploration, Ghana offers adventures for every thrill-seeker
              </p>
            </div>
          </section>
        </div>
      </div>

      {/* Text Morphing Section */}
      <section ref={textMorphRef} className="min-h-screen bg-white flex items-center justify-center relative py-20">
        <div className="text-center px-4 max-w-6xl mx-auto">
          {/* First text block */}
          <div className="morph-text mb-8">
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold" style={{ color: '#007847' }}>
              Ghana is More
            </h2>
          </div>
          
          {/* Second text block */}
          <div className="morph-text mb-8">
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold" style={{ color: '#EF3340' }}>
              Than a Destination
            </h2>
          </div>
          
          {/* Third text block */}
          <div className="morph-text mb-8">
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold" style={{ color: '#FCD116' }}>
              It&apos;s an Experience
            </h2>
          </div>

          {/* Descriptive text */}
          <div className="morph-text mt-12">
            <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From the ancient kingdoms of Ashanti to the pristine beaches of the Atlantic coast, 
              Ghana offers a tapestry of experiences that touch the soul and create memories for a lifetime.
            </p>
          </div>
        </div>
      </section>

      {/* Numbers/Stats Section */}
      <section ref={numbersRef} className="py-20 px-4" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6" style={{ color: '#007847' }}>
              Ghana by Numbers
            </h2>
            <p className="text-xl text-gray-600">
              The impact of tourism in the heart of West Africa
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: 1000000, label: 'Annual Visitors', suffix: '+' },
              { number: 32, label: 'UNESCO Sites', suffix: '' },
              { number: 300, label: 'Wildlife Species', suffix: '+' },
              { number: 70, label: 'Ethnic Groups', suffix: '+' }
            ].map((stat, index) => (
              <div key={index} className="p-8">
                <div className="text-5xl sm:text-6xl font-bold mb-4" style={{ color: '#EF3340' }}>
                  <span className="count-number" data-target={stat.number}>0</span>
                  <span>{stat.suffix}</span>
                </div>
                <p className="text-xl text-gray-700 font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Reveal Cards */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6" style={{ color: '#007847' }}>
              Signature Experiences
            </h2>
          </div>
          
          <div className="space-y-12">
            {[
              {
                title: 'Golden Stool Heritage',
                description: 'Explore the sacred symbols of Ashanti royalty and discover the stories behind Ghana&apos;s most revered artifacts',
                image: '/images/tour-heritage.jpg',
                accent: '#FCD116',
              },
              {
                title: 'Atlantic Coast Journey',
                description: 'Walk the historic shores where cultures met and civilizations flourished for centuries',
                image: '/images/ransford-quaye-RCAUud6Wcmo-unsplash.jpg',
                accent: '#EF3340',
              },
              {
                title: 'Rainforest Canopy Walk',
                description: 'Experience the world from 40 metres above ground through pristine West African rainforest',
                image: '/images/kakum-national-park.jpeg',
                accent: '#007847',
              },
            ].map((experience, index) => (
              <div key={index} className="image-reveal-card relative h-[28rem] rounded-2xl overflow-hidden shadow-2xl">
                {/* Real photo — GSAP scales this div from 1.3 → 1 */}
                <div className="card-image absolute inset-0">
                  <Image
                    src={experience.image}
                    alt={experience.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1280px) 100vw, 1280px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
                </div>

                {/* White overlay that GSAP slides away */}
                <div className="card-overlay absolute inset-0 bg-white z-10" />

                {/* Text — sits above overlay so it only shows after reveal */}
                <div className="relative z-20 h-full flex flex-col justify-end p-8 sm:p-12">
                  <span
                    className="inline-block w-10 h-1 rounded mb-4"
                    style={{ backgroundColor: experience.accent }}
                  />
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                    {experience.title}
                  </h3>
                  <p className="text-lg sm:text-xl text-white/90 leading-relaxed max-w-2xl">
                    {experience.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AppleStyleScrollSection; 