import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ConfigPage } from '@/features/config/pages/ConfigPage';
import { StartScreen } from '@/features/start/pages/StartScreen';
import { LobbyPage } from '@/features/lobby/pages/LobbyPage';
import { BattlePage } from '@/features/battle/pages/BattlePage';
import { configStorage } from '@/infrastructure/storage/configStorage';

function RequireBaseUrl({ children }: { children: React.ReactNode }) {
  if (!configStorage.getBaseUrl()) return <Navigate to="/config" replace />;
  return <>{children}</>;
}

function RequireNickname({ children }: { children: React.ReactNode }) {
  if (!configStorage.getBaseUrl()) return <Navigate to="/config" replace />;
  if (!configStorage.getNickname()) return <Navigate to="/" replace />;
  return <>{children}</>;
}

export const router = createBrowserRouter([
  { path: '/config', element: <ConfigPage /> },
  {
    path: '/',
    element: <RequireBaseUrl><StartScreen /></RequireBaseUrl>,
  },
  {
    path: '/lobby',
    element: <RequireNickname><LobbyPage /></RequireNickname>,
  },
  {
    path: '/battle',
    element: <RequireNickname><BattlePage /></RequireNickname>,
  },
]);