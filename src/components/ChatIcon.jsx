import React from 'react';

const ChatIcon = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 cursor-pointer">
      <div className="relative">
        {/* Chat icon circle */}
        <div className="w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow">
          {/* Three dots */}
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 bg-dark-gray rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-dark-gray rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-dark-gray rounded-full"></div>
          </div>
        </div>
        
        {/* Notification badge */}
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
          <span className="text-white text-xs font-bold">1</span>
        </div>
      </div>
    </div>
  );
};

export default ChatIcon;

