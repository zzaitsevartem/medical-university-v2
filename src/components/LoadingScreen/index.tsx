import React from 'react';

export const LoadingScreen: React.FC = () => {
  return (
    <div className="loading-screen animate-fade-in">
      <div className="heart-container">
        <svg className="heart-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path 
            d="M50 88 C25 65, 5 50, 5 30 C5 15, 18 5, 30 5 C38 5, 45 10, 50 18 C55 10, 62 5, 70 5 C82 5, 95 15, 95 30 C95 50, 75 65, 50 88Z" 
            fill="white" 
            fillOpacity="0.95"
          />
        </svg>
      </div>
      <h1 className="fade-in-text">Загрузка...</h1>
      <div className="ecg-wrapper">
        <svg className="ecg-line" width="200" height="40" viewBox="0 0 200 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polyline 
            points="0,20 30,20 40,20 50,5 55,35 60,10 65,25 70,20 100,20 110,20 120,5 125,35 130,10 135,25 140,20 200,20" 
            stroke="#FF4D6D" 
            strokeWidth="2" 
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};
