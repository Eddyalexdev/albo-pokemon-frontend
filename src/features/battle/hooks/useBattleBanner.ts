import { useEffect } from 'react';
import { useBattleStore } from '../store';

export function useBattleBanner() {
  const banner = useBattleStore((s) => s.banner);
  const dismissBanner = useBattleStore((s) => s.dismissBanner);

  useEffect(() => {
    if (!banner) return;
    const t = setTimeout(() => dismissBanner(), 2200);
    return () => clearTimeout(t);
  }, [banner, dismissBanner]);

  return { banner };
}