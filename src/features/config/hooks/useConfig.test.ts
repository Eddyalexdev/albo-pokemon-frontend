import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useNavigate } from 'react-router-dom';
import { configStorage } from '@/infrastructure/storage/configStorage';

// Mock dependencies
vi.mock('@/infrastructure/storage/configStorage');
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

const mockNavigate = vi.fn();

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(useNavigate).mockReturnValue(mockNavigate);
  vi.mocked(configStorage.getBaseUrl).mockReturnValue(null);
});

// Mock VITE_BASE_URL to be empty at module load time
Object.defineProperty(import.meta, 'env', {
  value: { VITE_BASE_URL: '' },
  writable: true,
});

describe('useConfig', () => {
  // Helper to render the hook with fresh module state
  const renderUseConfig = async () => {
    vi.resetModules();
    const { useConfig } = await import('./useConfig');
    return renderHook(() => useConfig());
  };

  describe('handleSave validation', () => {
    it('shows error "Ingresá una URL válida" for empty URL', async () => {
      const { result } = await renderUseConfig();

      act(() => {
        result.current.handleUrlChange('');
      });
      act(() => {
        result.current.handleSave();
      });

      expect(result.current.error).toBe('Ingresá una URL válida');
    });

    it('shows error "La URL debe comenzar con http:// o https://" for URL without protocol', async () => {
      const { result } = await renderUseConfig();

      act(() => {
        result.current.handleUrlChange('localhost:3000');
      });
      act(() => {
        result.current.handleSave();
      });

      expect(result.current.error).toBe('La URL debe comenzar con http:// o https://');
    });

    it('shows error "URL inválida" for invalid URL', async () => {
      const { result } = await renderUseConfig();

      act(() => {
        result.current.handleUrlChange('not-a-valid-url');
      });
      act(() => {
        result.current.handleSave();
      });

      expect(result.current.error).toBe('URL inválida');
    });

    it('shows error for URL with http:// alone', async () => {
      const { result } = await renderUseConfig();

      act(() => {
        result.current.handleUrlChange('http://');
      });
      act(() => {
        result.current.handleSave();
      });

      expect(result.current.error).toBe('URL inválida');
    });

    it('saves valid URL and navigates to /', async () => {
      const { result } = await renderUseConfig();

      act(() => {
        result.current.handleUrlChange('http://localhost:3000');
      });
      act(() => {
        result.current.handleSave();
      });

      expect(configStorage.setBaseUrl).toHaveBeenCalledWith('http://localhost:3000');
      expect(mockNavigate).toHaveBeenCalledWith('/');
    });

    it('trims URL before saving', async () => {
      const { result } = await renderUseConfig();

      act(() => {
        result.current.handleUrlChange('  http://localhost:3000  ');
      });
      act(() => {
        result.current.handleSave();
      });

      expect(configStorage.setBaseUrl).toHaveBeenCalledWith('http://localhost:3000');
    });

    it('clears error when URL changes', async () => {
      const { result } = await renderUseConfig();

      // First set an error
      act(() => {
        result.current.handleUrlChange('');
      });
      act(() => {
        result.current.handleSave();
      });
      expect(result.current.error).toBe('Ingresá una URL válida');

      // Then change to a valid URL
      act(() => {
        result.current.handleUrlChange('http://localhost:3000');
      });

      expect(result.current.error).toBe('');
    });
  });
});
