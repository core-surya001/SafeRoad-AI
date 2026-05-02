import { useState, useEffect } from 'react';

export function useClock() {
  const [time, setTime] = useState('--:--:-- IST');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour12: false,
      });
      setTime(timeStr + ' IST');
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}
