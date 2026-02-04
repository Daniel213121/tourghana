import { navLinks } from '@/app/constant/constant';
import Link from 'next/link';
import React from 'react'
import { CgClose } from 'react-icons/cg';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  showNav: boolean;
  closeNav: () => void;
}

interface NavLink {
  name: string;
  href: string;
}

const MobileNav = ({ showNav, closeNav }: Props) => {
  return (
    <AnimatePresence>
      {showNav && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[1010]"
        >
          
          {/* Full-screen overlay background */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-white"
          />
          
          {/* Navigation content */}
          <div className="relative h-full flex flex-col items-center justify-center px-8">
            
            {/* Close button */}
            <motion.button
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ delay: 0.2 }}
              onClick={closeNav}
              className="absolute top-6 right-6 sm:top-8 sm:right-8 lg:top-10 lg:right-10
                w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16
                flex items-center justify-center
                transition-all duration-300 hover:scale-110 group"
            >
              <CgClose 
                className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 transition-all duration-300 group-hover:rotate-90"
                style={{ color: '#EF3340' }}
              />
            </motion.button>
            
            {/* Navigation links */}
            <nav className="flex flex-col items-center space-y-4 sm:space-y-6 lg:space-y-8">
              {navLinks.map((link: NavLink, index: number) => (
                <motion.div
                  key={`nav-${index}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ 
                    delay: 0.1 + (index * 0.1),
                    duration: 0.4 
                  }}
                >
                  <Link 
                    href={link.href} 
                    onClick={closeNav}
                    className="group"
                  >
                    <span className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-light
                      transition-all duration-300 hover:scale-105
                      block text-center leading-tight tracking-wide
                      group-hover:opacity-80"
                      style={{ 
                        color: '#B8860B', // Elegant gold color similar to Gifty's site
                        fontFamily: 'serif'
                      }}>
                      {link.name}
                    </span>
                  </Link>
                </motion.div>
              ))}
              
              {/* Book Now CTA in the menu */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ 
                  delay: 0.1 + (navLinks.length * 0.1),
                  duration: 0.4 
                }}
              >
                <Link href="/contact" onClick={closeNav} className="group mt-6 sm:mt-8">
                  <button className="px-6 py-3 sm:px-8 sm:py-4 lg:px-10 lg:py-4
                    text-base sm:text-lg lg:text-xl font-semibold
                    rounded-full transition-all duration-300
                    transform hover:scale-105 border-2 group"
                    style={{ 
                      backgroundColor: '#007847',
                      color: '#FCD116',
                      borderColor: '#007847'
                    }}>
                    Book Your Ghana Tour
                  </button>
                </Link>
              </motion.div>
            </nav>
            
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileNav;