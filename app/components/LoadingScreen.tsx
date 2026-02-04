import React from 'react';
import { TbMap } from 'react-icons/tb';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 bg-white z-[9999] flex flex-col items-center justify-center">
      {/* Ghana-themed logo with animation */}
      <div className="mb-8">
        <div className="relative">
          {/* Spinning circle background */}
          <div className="w-24 h-24 rounded-full border-4 border-gray-200 animate-spin border-t-4"
               style={{ borderTopColor: '#EF3340' }}>
          </div>
          
          {/* Center logo */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center"
                 style={{ backgroundColor: '#FCD116' }}>
              <TbMap className="w-8 h-8" style={{ color: '#007847' }} />
            </div>
          </div>
        </div>
      </div>
      
      {/* Loading text */}
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-2" style={{ color: '#007847' }}>
          TOUR GHANA
        </h2>
        <p className="text-lg" style={{ color: '#EF3340' }}>
          Loading...
        </p>
      </div>
      
      {/* Progress dots */}
      <div className="flex space-x-2 mt-6">
        <div className="w-3 h-3 rounded-full animate-pulse" 
             style={{ backgroundColor: '#EF3340', animationDelay: '0ms' }}></div>
        <div className="w-3 h-3 rounded-full animate-pulse" 
             style={{ backgroundColor: '#FCD116', animationDelay: '200ms' }}></div>
        <div className="w-3 h-3 rounded-full animate-pulse" 
             style={{ backgroundColor: '#007847', animationDelay: '400ms' }}></div>
      </div>
    </div>
  );
};

export default LoadingScreen; 