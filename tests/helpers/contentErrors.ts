import { ContentError } from '../../src/compiler/errors/ContentError';

// Runs the function and returns the ContentError it throws. Fails if it throws anything else or nothing.
export function contentErrorFrom(run: () => unknown): ContentError {
  try {
    run();
  } catch (error) {
    if (error instanceof ContentError) return error;
    throw error;
  }
  throw new Error('The function was expected to throw a ContentError');
}
