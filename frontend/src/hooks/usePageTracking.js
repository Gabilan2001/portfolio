import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { analyticsAPI } from '../services/api';

export const usePageTracking = () => {
  const location = useLocation();

  useEffect(() => {
    const page = location.pathname.replace('/', '') || 'home';
    analyticsAPI.track(page).catch(() => {});
  }, [location.pathname]);
};
