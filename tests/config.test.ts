import { describe, expect, it } from 'vitest';
import config from '../src/config.json';

// design: site/configuration.md says tests must fail when a value is missing.
describe('config.json', () => {
  it.each(['siteName', 'shortName', 'footer', 'homepageText', 'language'] as const)(
    'has a value for %s',
    (key) => {
      expect(typeof config[key]).toBe('string');
      expect(config[key].trim()).not.toBe('');
    },
  );
});
