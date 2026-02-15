import React from 'react';

const Toast = ({ message, isVisible }) => {
  return (
    <div className={`toast ${isVisible ? 'show' : ''}`}>
      {message}
    </div>
  );
};

export default Toast;
