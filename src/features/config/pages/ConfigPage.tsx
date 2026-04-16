import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { configStorage } from '@/infrastructure/storage/configStorage';

export function ConfigPage() {
  const navigate = useNavigate();
  const [url, setUrl] = useState(configStorage.getBaseUrl() ?? '');
  const [error, setError] = useState('');

  const handleSave = () => {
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
  };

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
              onChange={(e) => setUrl(e.target.value)}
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