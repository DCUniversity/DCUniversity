import { Settings } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { loadName, NAME_MAX, saveName } from '../../settings/name';
import { noStorage, type Store } from '../../storage';

// The settings button of the homepage top bar and its dropdown panel
// (docs/specs/site/interactions.md, Settings): the student's name, the "Modo debug" switch and
// "Zerar progresso", which asks first. A click outside the panel, or Esc, closes it.
export function SettingsMenu({
  storage,
  onResetProgress,
  debug,
  onDebugChange,
}: {
  storage: Store | null;
  onResetProgress: () => void;
  debug: boolean; // debug mode is on (it turns off the deck lock)
  onDebugChange: (on: boolean) => void;
}) {
  const store = storage ?? noStorage;
  const [open, setOpen] = useState(false);
  const [asking, setAsking] = useState(false);
  const [name, setName] = useState(() => loadName(store));
  const root = useRef<HTMLDivElement>(null);

  const close = () => {
    setOpen(false);
    setAsking(false);
  };

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div className="settings" ref={root}>
      <button
        type="button"
        className="settings-button"
        aria-label="Configurações"
        aria-expanded={open}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <Settings />
      </button>
      {open && (
        <div className="settings-panel">
          <label className="settings-label" htmlFor="settings-name">
            Seu nome
          </label>
          <input
            id="settings-name"
            className="settings-input"
            type="text"
            maxLength={NAME_MAX}
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              saveName(store, event.target.value);
            }}
          />
          <label className="settings-switch" htmlFor="settings-debug">
            <input
              id="settings-debug"
              type="checkbox"
              checked={debug}
              onChange={(event) => onDebugChange(event.target.checked)}
            />
            Modo debug
          </label>
          <div className="settings-reset">
            {asking ? (
              <>
                <p>Tem certeza? Isso apaga todo o progresso.</p>
                <div className="settings-actions">
                  <button
                    type="button"
                    className="settings-danger"
                    onClick={() => {
                      onResetProgress();
                      setAsking(false);
                    }}
                  >
                    Zerar
                  </button>
                  <button type="button" onClick={() => setAsking(false)}>
                    Cancelar
                  </button>
                </div>
              </>
            ) : (
              <button type="button" onClick={() => setAsking(true)}>
                Zerar progresso
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
