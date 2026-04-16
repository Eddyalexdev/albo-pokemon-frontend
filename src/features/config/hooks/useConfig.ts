import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { configStorage } from '@/infrastructure/storage/configStorage';

export function useConfig() {
  const navigate = useNavigate();
  const [url, setUrl] = useState(configStorage.getBaseUrl() ?? '');
  const [error, setError] = useState('');

  const handleSave = useCallback(() => {
    const trimmed = url.trim();
    if (!trimmed) {
      setError('Ingresá una URL válida');
      return;
    }
    if (!trimmed.startsWith('http')) {
      setError('La URL debe comenzar con http:// o https://');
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
