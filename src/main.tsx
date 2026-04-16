import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { GameErrorBoundary } from '@/components/organisms/GameErrorBoundary';
import './game.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GameErrorBoundary>
      <RouterProvider router={router} />
    </GameErrorBoundary>
  </StrictMode>,
);