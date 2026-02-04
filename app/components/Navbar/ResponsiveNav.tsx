'use client';
import React, { useState, useEffect } from 'react';
import Nav from './Nav';
import MobileNav from './MobileNav';

const ResponsiveNav = () => {
  const [showNav, setShowNav] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const openNavHandler = () => setShowNav(true);
  const closeNavHandler = () => setShowNav(false);

  // Close mobile nav on larger screens
  useEffect(() => {
    if (!isClient) return;

    const handleResize = () => {
      if (window.innerWidth >= 1024) { // lg breakpoint
        setShowNav(false);
      }
    };

    // Add event listener
    window.addEventListener('resize', handleResize);
    
    // Initial check
    handleResize();

    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, [isClient]);

  return (
    <div>
        <Nav openNav={openNavHandler} />
        {showNav && <MobileNav showNav={showNav} closeNav={closeNavHandler} />}
    </div>
  );
};

export default ResponsiveNav;