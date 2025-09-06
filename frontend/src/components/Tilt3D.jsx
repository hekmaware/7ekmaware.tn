import React from 'react';

const Tilt3D = ({ children, className = '', style = {} }) => {
  return (
    <div 
      className={`transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ${className}`}
      style={{
        ...style,
        transformStyle: 'preserve-3d'
      }}
    >
      {children}
    </div>
  );
};

export default Tilt3D;


