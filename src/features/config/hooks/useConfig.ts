import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { configStorage } from '@/infrastructure/storage/configStorage';

export function useConfig() {
  const navigate = useNavigate();
  const [url, setUrl] = useState(configStorage.getBaseUrl() ?? '');
  const [error, setError] = useState('');

  useEffect(() => {
    const viteBaseUrl = import.meta.env.VITE_BASE_URL;

    if(viteBaseUrl) {
      configStorage.setBaseUrl(viteBaseUrl);
      navigate('/');
    }
  }, []);

  const handleSave = useCallback(() => {
    const trimmed = url.trim();
    if (!trimmed) {
      setError('Ingresá una URL válida');
      return;
    }
    try {
      const parsed = new URL(trimmed);
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        setError('La URL debe comenzar con http:// o https://');
        return;
      }
    } catch {
      setError('URL inválida');
      return;
    }
    configStorage.setBaseUrl(trimmed);
    navigate('/');
  }, [url, navigate]);

  const handleUrlChange = useCallback((value: string) => {
    setUrl(value);
    if (error) setError('');
  }, [error]);

  return {
    url,
    error,
    handleUrlChange,
    handleSave,
  };
}
