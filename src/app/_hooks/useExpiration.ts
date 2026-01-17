import { useCallback } from 'react';
import { ExpirationValue } from '@/types/settings';

export const useExpiration = () => {
  const calculateExpirationDate = useCallback((expiration: ExpirationValue): Date => {
    const expirationDate = new Date();
    if (expiration === '1m') {
      expirationDate.setMinutes(expirationDate.getMinutes() + 1);
    } else if (expiration === '3m') {
      expirationDate.setMinutes(expirationDate.getMinutes() + 3);
    } else if (expiration === '1h') {
      expirationDate.setHours(expirationDate.getHours() + 1);
    } else if (expiration === '4h') {
      expirationDate.setHours(expirationDate.getHours() + 4);
    } else if (expiration === '1d') {
      expirationDate.setDate(expirationDate.getDate() + 1);
    } else if (expiration === '7d') {
      expirationDate.setDate(expirationDate.getDate() + 7);
    }
    return expirationDate;
  }, []);

  return { calculateExpirationDate };
};
