import { useStart } from '../hooks/useStart';
import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';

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
          <h2>Agrega tu nickname para comenzar.</h2>

          {error && <div className="field-error">{error}</div>}
          <div className="field">
            <Input
              type="text"
              placeholder="Tu nickname"
              value={nickname}
              onChange={(e) => handleNicknameChange(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleContinue()}
              maxLength={20}
              autoFocus
            />
          </div>
          <Button onClick={handleContinue}>Continuar</Button>
          <p className="hint">Juega contra otro entrenador en tiempo real</p>
        </div>
      </div>
    </div>
  );
}
