import { useCallback, useLayoutEffect, useState } from 'react';
import type { Store } from '../storage';
import { applyTheme, chooseTheme, loadTheme, otherTheme, saveTheme, systemPrefersDark, type Theme } from './theme';

// The theme the site opens with: the saved choice, else the computer's setting, else light.
export function initialTheme(storage: Pick<Store, 'getItem'> | null): Theme {
  return chooseTheme(storage ? loadTheme(storage) : undefined, systemPrefersDark());
}

// The current theme and a function that flips it. The theme is put on the page, and a flip is saved.
export function useTheme(storage: Store | null): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(() => initialTheme(storage));

  useLayoutEffect(() => applyTheme(theme), [theme]);

  const toggle = useCallback(() => {
    const next = otherTheme(theme);
    setTheme(next);
    if (storage) saveTheme(storage, next);
  }, [theme, storage]);

  return [theme, toggle];
}
