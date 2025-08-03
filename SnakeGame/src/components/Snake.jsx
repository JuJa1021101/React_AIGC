import React from 'react';

const Snake = ({ snakeBody }) => {
  return (
    <>
      {snakeBody.map((segment, index) => (
        <div
          key={index}
          style={{
            width: '20px',
            height: '20px',
            backgroundColor: index === 0 ? 'green' : 'black',
            position: 'absolute',
            left: `${segment.x}px`,
            top: `${segment.y}px`,
          }}
        />
      ))}
    </>
  );
};

export default Snake;
