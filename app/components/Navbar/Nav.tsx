'use client';

import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { HiBars3BottomRight } from 'react-icons/hi2';

interface Props {
  openNav: () => void;
}

const Nav = ({ openNav }: Props) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isClient]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-[1000] transition-all duration-300">
      {/* Dynamic navbar background */}
      <div className={`transition-all duration-300 ${
        isScrolled 
          ? 'bg-white shadow-lg border-b border-gray-200' 
          : 'backdrop-blur-sm bg-black/20 border-b border-white/10'
      }`}>
        <div className="flex items-center justify-between h-16 sm:h-18 lg:h-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          
          {/* Logo - Simple Text Only */}
          <Link href="/" className="group transition-all duration-300 hover:opacity-80">
            <h1 className={`text-lg sm:text-xl lg:text-2xl font-normal tracking-wide uppercase transition-colors duration-300 ${
              isScrolled ? 'text-gray-800' : 'text-white'
            }`}>
              TOUR GHANA
            </h1>
          </Link>
          
          {/* Menu Button with Text */}
          <button 
            onClick={openNav}
            className={`group flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 hover:bg-white/10 ${
              isScrolled ? 'text-gray-800' : 'text-white'
            }`}
          >
            <span className="hidden sm:inline text-sm sm:text-base font-medium tracking-wide uppercase">
              Menu
            </span>
            <HiBars3BottomRight className={`w-6 h-6 sm:w-7 sm:h-7 transition-all duration-300 group-hover:rotate-12`} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Nav;