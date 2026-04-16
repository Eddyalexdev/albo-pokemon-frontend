import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { configStorage } from '@/infrastructure/storage/configStorage';

export function useStart() {
  const navigate = useNavigate();
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');

  const handleContinue = useCallback(() => {
    const trimmed = nickname.trim();
    if (!trimmed) {
      setError('Ingresá tu nickname');
      return;
    }
    if (trimmed.length < 3) {
      setError('El nickname debe tener al menos 3 caracteres');
      return;
    }
    configStorage.setNickname(trimmed);
    navigate('/lobby');
  }, [nickname, navigate]);

  const handleNicknameChange = useCallback((value: string) => {
    setNickname(value);
    if (error) setError('');
  }, [error]);

  return {
    nickname,
    error,
    handleNicknameChange,
    handleContinue,
  };
}
