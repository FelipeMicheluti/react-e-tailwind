import React from 'react';

export const Card = ({ children, className }) => (
  <div className={`bg-blue-300 p-6 rounded-xl shadow-md ${className}`}>
    {children}
  </div>
);


