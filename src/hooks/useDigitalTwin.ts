import { useMemo } from 'react';
import { PlantStatus } from '../types';

export const useDigitalTwin = (lastInteraction: number): PlantStatus => {
  const status = useMemo(() => {
    const now = Date.now();
    const diffHours = (now - lastInteraction) / (1000 * 60 * 60);

    if (diffHours < 72) {
      return 'Happy';
    } else if (diffHours < 168) {
      return 'Quiet';
    } else {
      return 'Thirsty';
    }
  }, [lastInteraction]);

  return status;
};
