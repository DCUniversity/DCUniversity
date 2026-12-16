import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Testing Library only cleans up by itself when Vitest runs with globals.
// Without this, a slide rendered by one test stays on screen for the next.
afterEach(() => {
  cleanup();
});
