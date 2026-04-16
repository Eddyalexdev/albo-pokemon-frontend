import { useEffect } from 'react';
import { useStart } from '../hooks/useStart';

export function StartScreen() {
  const { nickname, error, handleNicknameChange, handleContinue } = useStart();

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
              onChange={(e) => handleNicknameChange(e.target.value)}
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
