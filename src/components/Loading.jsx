import React, { useState, useEffect } from 'react';

const Loading = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Simulate loading time - adjust as needed
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <div 
      className={`fixed inset-0 bg-black z-50 flex items-center justify-center transition-opacity duration-500 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-6">
        {/* Spinner Animation */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-4 border-gold border-t-transparent rounded-full animate-spin" style={{ animationDuration: '1s' }}></div>
          <div className="absolute inset-2 border-4 border-white border-t-transparent rounded-full animate-spin opacity-30" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }}></div>
        </div>
        
        {/* Text */}
        <p className="text-white font-serif text-xl animate-pulse opacity-80">Loading...</p>
      </div>
    </div>
  );
};

export default Loading;

