import { useEffect, useState } from 'react';
import bgSky from '@/assets/bg-sky.jpg';
import bgSea from '@/assets/bg-sea.jpg';
import bgWind from '@/assets/bg-wind.jpg';
import bgAurora from '@/assets/bg-aurora.jpg';

export const MysticalBackground = () => {
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  const backgrounds = [
    bgSky,
    bgSea,
    bgWind,
    bgAurora,
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % backgrounds.length);
    }, 10000); // Change every 10 seconds

    return () => clearInterval(interval);
  }, [backgrounds.length]);

  return (
    <>
      {backgrounds.map((bg, index) => (
        <div
          key={index}
          className={`mystical-background ${index === currentBgIndex ? 'active' : ''}`}
          style={{
            backgroundImage: `url(${bg})`,
          }}
        />
      ))}
    </>
  );
};