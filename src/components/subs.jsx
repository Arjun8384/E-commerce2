import React from 'react';
import '../index.css';
import mask from '../assets/Mask.png'; // Use your actual path

const Subscribe = () => {
  return (
   <div className="subscribe-wrapper">
      <img src={mask} alt="mask-left" className="mask left" />
      <img src={mask} alt="mask-right" className="mask right" />

      <div className="subscribe-box">
        <h2>Subscribe to get updates on exciting offers<br />& deals</h2>
        <div className="input-container">
          <input type="email" placeholder="Enter your email" />
          <button className='subs-btn'>Subscribe</button>
        </div>
      </div>
    </div>
  );
};

export default Subscribe;
