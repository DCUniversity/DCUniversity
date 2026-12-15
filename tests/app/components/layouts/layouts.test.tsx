import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CoverSlide } from '../../../../src/app/components/layouts/CoverSlide';
import { NormalSlide } from '../../../../src/app/components/layouts/NormalSlide';
import { SectionSlide } from '../../../../src/app/components/layouts/SectionSlide';
import { SlideFrame } from '../../../../src/app/components/layouts/SlideFrame';

describe('CoverSlide', () => {
  it('shows the title, subtitle, authors and footer', () => {
    render(
      <CoverSlide title="Tipos" subtitle="Os tipos básicos" authors="Autores" footer="Rodapé" />,
    );

    expect(screen.getByRole('heading').textContent).toBe('Tipos');
    expect(screen.getByText('Os tipos básicos')).toBeTruthy();
    expect(screen.getByText('Autores')).toBeTruthy();
    expect(screen.getByText('Rodapé')).toBeTruthy();
  });

  it('leaves out the subtitle when there is none', () => {
    const { container } = render(<CoverSlide title="Tipos" authors="Autores" footer="Rodapé" />);

    expect(screen.getByRole('heading').textContent).toBe('Tipos');
    expect(container.querySelector('.slide-subtitle')).toBeNull();
  });
});

describe('SectionSlide', () => {
  it('shows only the title and the footer', () => {
    render(<SectionSlide title="Seção" footer="Rodapé" />);

    expect(screen.getByRole('heading').textContent).toBe('Seção');
    expect(screen.getByText('Rodapé')).toBeTruthy();
  });
});

describe('NormalSlide', () => {
  it('shows the title, description and paragraphs in order', () => {
    const { container } = render(
      <NormalSlide
        title="Título"
        description="Descrição."
        paragraphs={['Primeiro.', 'Segundo.']}
        footer="Rodapé"
      />,
    );

    expect(screen.getByRole('heading').textContent).toBe('Título');
    expect(container.querySelector('.slide-description')?.textContent).toBe('Descrição.');
    const paragraphs = [...container.querySelectorAll('.slide-paragraph')].map(
      (element) => element.textContent,
    );
    expect(paragraphs).toEqual(['Primeiro.', 'Segundo.']);
  });

  it('works with a title only', () => {
    const { container } = render(<NormalSlide title="Título" paragraphs={[]} footer="Rodapé" />);

    expect(screen.getByRole('heading').textContent).toBe('Título');
    expect(container.querySelector('.slide-description')).toBeNull();
  });
});

describe('SlideFrame', () => {
  // The scaling itself is CSS (see design/slides.md); jsdom does no layout,
  // so it is checked in the browser tests of step 7.
  it('puts its content inside the stage that the CSS scales', () => {
    const { container } = render(
      <SlideFrame>
        <p>conteúdo</p>
      </SlideFrame>,
    );

    const stage = container.querySelector('.slide-frame > .slide-stage');
    expect(stage?.textContent).toBe('conteúdo');
  });
});
