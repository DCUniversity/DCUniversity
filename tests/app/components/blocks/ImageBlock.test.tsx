import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ImageBlock } from '../../../../src/app/components/blocks/ImageBlock';

describe('ImageBlock', () => {
  it('draws the image with its address and its description', () => {
    const { container } = render(<ImageBlock alt="Uma caixa" src="/assets/caixa-3f9a1c.svg" />);

    const image = container.querySelector('img.slide-image');
    expect(image?.getAttribute('src')).toBe('/assets/caixa-3f9a1c.svg');
    expect(image?.getAttribute('alt')).toBe('Uma caixa');
  });
});
