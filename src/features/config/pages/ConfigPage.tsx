import { useEffect } from 'react';
import { useConfig } from '../hooks/useConfig';

export function ConfigPage() {
  const { url, error, handleUrlChange, handleSave } = useConfig();

  useEffect(() => {
    // auto-focus on mount handled by autoFocus attribute
  }, []);

  return (
    <div className="game-root">
      <div className="config-screen">
        <div className="config-card">
          <h1>Configuración</h1>
          <h2>Pokémon Stadium Lite</h2>
          <p className="config-desc">
            Ingresá la URL del backend, por ejemplo:<br />
            <code>http://192.168.X.X:8080</code>
          </p>
          {error && <div className="field-error">{error}</div>}
          <div className="field">
            <input
              type="text"
              placeholder="http://localhost:8080"
              value={url}
              onChange={(e) => handleUrlChange(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              autoFocus
            />
          </div>
          <button onClick={handleSave}>Guardar y continuar</button>
        </div>
      </div>
    </div>
  );
}
