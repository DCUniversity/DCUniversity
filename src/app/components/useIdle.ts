import { useEffect, useState } from 'react';

// True once the mouse has not moved for `delay` milliseconds; false again at the next movement.
// It starts false, so what depends on it shows when the page opens.
export function useIdle(delay: number): boolean {
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const wake = () => {
      setIdle(false);
      clearTimeout(timer);
      timer = setTimeout(() => setIdle(true), delay);
    };
    wake();
    window.addEventListener('mousemove', wake);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', wake);
    };
  }, [delay]);

  return idle;
}
