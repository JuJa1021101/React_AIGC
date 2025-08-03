import React from 'react';

const Food = ({ position }) => {
  return (
    <div
      style={{
        width: '20px',
        height: '20px',
        backgroundColor: 'red',
        position: 'absolute',
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    />
  );
};

export default Food;
