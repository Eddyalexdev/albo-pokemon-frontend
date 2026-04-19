import { useConfig } from '../hooks/useConfig';
import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';
import clsx from 'clsx';
import styles from './ConfigPage.module.css';

export function ConfigPage() {
  const { url, error, handleUrlChange, handleSave } = useConfig();

  return (
    <div className="game-root">
      <div className={styles.configScreen}>
        <div className={clsx(styles.configCard, 'glassCard')}>
          <h1>Configuración</h1>
          <h2>Pokémon Stadium Lite</h2>
          <p className={styles.configDesc}>
            Ingresá la URL del backend
          </p>
          {error && <div className="field-error">{error}</div>}
          <div className={styles.field}>
            <Input
              type="text"
              placeholder="http://localhost:8080"
              value={url}
              onChange={(e) => handleUrlChange(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              autoFocus
            />
          </div>
          <Button variant="primary" onClick={handleSave}>Guardar y continuar</Button>
        </div>
      </div>
    </div>
  );
}
