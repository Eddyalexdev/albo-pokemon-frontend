import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { configStorage } from '@/infrastructure/storage/configStorage';

export function StartScreen() {
  const navigate = useNavigate();
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');

  const handleContinue = () => {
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
  };

  return (
    <div className="game-root">
      <div className="start-screen">
        <h1 className="start-title">
          Pokémon Stadium
          <small>Lite Edition</small>
        </h1>
        <div className="nick-card">
          <h2>¿Quién sos?</h2>
          {error && <div className="field-error">{error}</div>}
          <div className="field">
            <input
              type="text"
              placeholder="Tu nickname"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleContinue()}
              maxLength={20}
              autoFocus
            />
          </div>
          <button onClick={handleContinue}>Continuar</button>
          <p className="hint">Jugá contra otro entrenador en tiempo real</p>
        </div>
      </div>
    </div>
  );
}