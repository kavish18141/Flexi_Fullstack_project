import React from 'react';

const Button = ({ children, onClick, primary = true, disabled = false, className = '', type = 'button' }) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    className={`px-6 py-3 font-semibold rounded-xl transition-all duration-200 shadow-lg ${
      primary
        ? 'bg-indigo-600 hover:bg-indigo-700 text-white focus:ring-4 focus:ring-indigo-500/50'
        : 'bg-gray-200 hover:bg-gray-300 text-gray-800 focus:ring-4 focus:ring-gray-400/50'
    }
    ${disabled ? 'opacity-60 cursor-not-allowed' : 'transform hover:scale-[1.02] active:scale-[0.98]'}
    ${className}`}
  >
    {children}
  </button>
);

export default Button;
