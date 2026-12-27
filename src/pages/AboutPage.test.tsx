import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { AboutPage } from './AboutPage';

describe('AboutPage', () => {
  it('renders heading, course link, github link and back link', () => {
    render(
      <MemoryRouter>
        <AboutPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /about/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /rs school react/iu })).toHaveAttribute(
      'href',
      'https://github.com/rolling-scopes-school/tasks/tree/master/react',
    );
    expect(screen.getByRole('link', { name: /^github$/iu })).toHaveAttribute(
      'href',
      'https://github.com/direktor3092',
    );
    expect(screen.getByRole('link', { name: /back to products/iu })).toHaveAttribute(
      'href',
      '/products',
    );
  });
});
