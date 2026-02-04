'use client';

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

interface AnimationProviderProps {
  children: React.ReactNode;
}

const AnimationProvider = ({ children }: AnimationProviderProps) => {
  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 800, // Animation duration
      easing: 'ease-in-out', // Easing function
      once: true, // Whether animation should happen only once
      mirror: false, // Whether elements should animate out while scrolling past them
      offset: 100, // Offset (in px) from the original trigger point
      delay: 0, // Values from 0 to 3000, with step 50ms
      anchorPlacement: 'top-bottom', // Defines which position of the element regarding to window should trigger the animation
    });

    // Refresh AOS on route changes
    AOS.refresh();
  }, []);

  return (
    <>
      {children}
    </>
  );
};

export default AnimationProvider; 