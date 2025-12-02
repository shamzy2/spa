import React from 'react';

const ChatIcon = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 cursor-pointer group">
      <div className="relative">
        {/* Chat icon circle */}
        <div className="w-14 h-14 bg-gold rounded-full shadow-xl flex items-center justify-center hover:shadow-2xl hover:scale-110 transition-all duration-300">
          {/* Three dots */}
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
          </div>
        </div>
        
        {/* Notification badge */}
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
          <span className="text-white text-xs font-bold">1</span>
        </div>
      </div>
    </div>
  );
};

export default ChatIcon;

