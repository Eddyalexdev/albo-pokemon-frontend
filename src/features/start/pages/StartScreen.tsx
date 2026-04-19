import { useStart } from '../hooks/useStart';
import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';
import clsx from 'clsx';
import styles from './StartScreen.module.css';

export function StartScreen() {
  const { nickname, error, handleNicknameChange, handleContinue } = useStart();

  return (
    <div className="game-root">
      <div className={styles.startScreen}>
        <h1 className={styles.startTitle}>
          Pokémon Stadium
          <small>Lite Edition</small>
        </h1>
        <div className={clsx(styles.nickCard, 'glassCard')}>
          <h2>Agrega tu nickname para comenzar.</h2>

          {error && <div className="field-error">{error}</div>}
          <div className={styles.field}>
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
          <Button variant="primary" onClick={handleContinue}>Continuar</Button>
          <p className={styles.hint}>Juega contra otro entrenador en tiempo real</p>
        </div>
      </div>
    </div>
  );
}
