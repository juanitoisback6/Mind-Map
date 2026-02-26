import { useEffect, useState } from 'react';

const DEFAULT_SPEED_MS = 25;

/**
 * Hook que anima la aparición progresiva de un texto (efecto typewriter).
 * @param text - Texto completo a mostrar
 * @param isActive - Si false, devuelve el texto completo sin animar
 * @param speedMs - Milisegundos entre cada carácter
 */
export function useTypewriter(
  text: string,
  isActive: boolean,
  speedMs: number = DEFAULT_SPEED_MS
): string {
  const [visibleLength, setVisibleLength] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setVisibleLength(text.length);
      return;
    }

    setVisibleLength(0);

    if (text.length === 0) return;

    const interval = setInterval(() => {
      setVisibleLength((prev) => {
        if (prev >= text.length) {
          clearInterval(interval);
          return text.length;
        }
        return prev + 1;
      });
    }, speedMs);

    return () => clearInterval(interval);
  }, [text, isActive, speedMs]);

  if (!isActive) return text;
  return text.slice(0, visibleLength);
}
