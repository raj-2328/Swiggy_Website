import React from 'react';
import '../syle/shimmer.css'; // Import the styles

const box_digit_no = 6;

const Shimmer = () => {
  const shimmer = new Array(box_digit_no).fill('');

  return (
    <div className="shimmer-container">
      <div className="shimmer-wrapper">
        {shimmer.map(( index) => (
          <div key={index} className="shimmer-box"></div>
        ))}
      </div>
    </div>
  );
};

export default Shimmer;
