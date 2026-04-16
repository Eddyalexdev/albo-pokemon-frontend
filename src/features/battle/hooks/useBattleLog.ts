import { useEffect, useRef } from 'react';
import { useBattleStore } from '../store';

export function useBattleLog() {
  const log = useBattleStore((s) => s.log);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [log.length]);

  return { log, endRef };
}