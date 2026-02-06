import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSettings } from '../utils/storage';

const PixelTracker: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    const settings = getSettings();
    const pixelId = settings.facebookPixelId;

    if (pixelId) {
      // Basic Pixel Initialization (Mock for SPA)
      // In a real implementation, you would inject the full script tag here
      // checking if window.fbq exists
      console.log(`[FB Pixel ${pixelId}] PageView: ${location.pathname}`);
      
      // @ts-ignore
      if (window.fbq) {
        // @ts-ignore
        window.fbq('track', 'PageView');
      }
    }
  }, [location]);

  return null;
};

export default PixelTracker;