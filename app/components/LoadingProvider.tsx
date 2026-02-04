'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import LoadingScreen from './LoadingScreen';

interface LoadingProviderProps {
  children: React.ReactNode;
}

const LoadingProvider = ({ children }: LoadingProviderProps) => {
  const [loading, setLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    // Show loading when navigation starts
    const handleStart = () => {
      setLoading(true);
    };

    // Hide loading when navigation completes
    const handleComplete = () => {
      setLoading(false);
    };

    // For app directory, we need to listen to pathname changes
    setLoading(false);
  }, [pathname]);

  // Override Link clicks to show loading
  useEffect(() => {
    if (!isClient) return;

    const handleLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a');
      
      if (link && link.href && !link.href.includes('#') && !link.target) {
        const url = new URL(link.href);
        const currentUrl = new URL(window.location.href);
        
        // Only show loading for different pages
        if (url.pathname !== currentUrl.pathname) {
          setLoading(true);
        }
      }
    };

    document.addEventListener('click', handleLinkClick);
    
    return () => {
      document.removeEventListener('click', handleLinkClick);
    };
  }, [isClient]);

  return (
    <>
      {loading && <LoadingScreen />}
      {children}
    </>
  );
};

export default LoadingProvider; 