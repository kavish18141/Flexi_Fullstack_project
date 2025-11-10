import React from 'react';

const Card = ({ children, className = '', hover = false }) => {
  return (
    <div 
      className={`bg-white rounded-2xl shadow-xl border border-gray-100 p-6 
        ${hover ? 'transition-all duration-300 hover:shadow-2xl hover:scale-[1.01]' : ''}
        ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
